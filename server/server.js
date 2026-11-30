
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Razorpay from "razorpay";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error("Please configure JWT_SECRET in server/.env");
  process.exit(1);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataFolder = path.join(__dirname, "data");
const dbFile = path.join(dataFolder, "db.json");

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
}));
app.use(express.json());

if (!fs.existsSync(dataFolder)) {
  fs.mkdirSync(dataFolder, { recursive: true });
}

if (!fs.existsSync(dbFile)) {
  fs.writeFileSync(
    dbFile,
    JSON.stringify({
      users: [],
      deadlines: [],
      payments: [],
      paymentOrders: []
    }, null, 2)
  );
}

function readDB() {
  const db = JSON.parse(fs.readFileSync(dbFile, "utf8"));
  db.users ||= [];
  db.deadlines ||= [];
  db.payments ||= [];
  db.paymentOrders ||= [];
  return db;
}

function writeDB(data) {
  fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));
}

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Login required" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

function getRazorpay() {
  if (!process.env.RAZORPAY_KEY_ID ||
      !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error("Razorpay keys are not configured in server/.env");
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ message: "Student Report System API is running" });
});

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, username, password, role } = req.body;

    if (!name?.trim() || !username?.trim() || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!["student", "parent", "teacher"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters"
      });
    }

    const db = readDB();
    const cleanUsername = username.trim().toLowerCase();

    if (db.users.some(u => u.username === cleanUsername)) {
      return res.status(409).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      username: cleanUsername,
      password: hashedPassword,
      role
    };

    db.users.push(newUser);
    writeDB(db);

    res.status(201).json({ message: "Account created successfully" });
  } catch (error) {
    console.error("Registration error:", error.message);
    res.status(500).json({ message: "Registration failed" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const db = readDB();

    const cleanUsername = username?.trim().toLowerCase();
    const user = db.users.find(
      u => u.username === cleanUsername && u.role === role
    );

    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({
        message: "Invalid username, password or role"
      });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    const { password: hiddenPassword, ...safeUser } = user;

    res.json({ message: "Login successful", token, user: safeUser });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Login failed" });
  }
});

// Current logged-in user
app.get("/api/auth/me", authenticate, (req, res) => {
  const db = readDB();
  const user = db.users.find(u => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { password, ...safeUser } = user;
  res.json({ user: safeUser });
});

// Create Razorpay test order
app.post("/api/payments/create-order", authenticate, async (req, res) => {
  try {
    // Test fee amount: ₹2,500
    // In a real system, calculate this from the student's fee record.
    const amount = 2500;
    const currency = "INR";

    const razorpay = getRazorpay();

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency,
      receipt: `fee_${req.user.id}_${Date.now()}`
    });

    const db = readDB();

    db.paymentOrders.push({
      orderId: order.id,
      userId: req.user.id,
      amount: order.amount,
      currency: order.currency,
      status: "created",
      createdAt: new Date().toISOString()
    });

    writeDB(db);

    res.status(201).json({
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error("Create order error:", error.message);
    res.status(500).json({
      message: "Unable to create payment order"
    });
  }
});

// Verify Razorpay payment
app.post("/api/payments/verify", authenticate, (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (!razorpay_order_id ||
        !razorpay_payment_id ||
        !razorpay_signature) {
      return res.status(400).json({
        message: "Payment verification details are missing"
      });
    }

    const db = readDB();

    const savedOrder = db.paymentOrders.find(
      order =>
        order.orderId === razorpay_order_id &&
        order.userId === req.user.id
    );

    if (!savedOrder) {
      return res.status(404).json({
        message: "Payment order not found"
      });
    }

    if (db.payments.some(
      payment => payment.paymentId === razorpay_payment_id
    )) {
      return res.status(409).json({
        message: "This payment has already been recorded"
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const received = Buffer.from(razorpay_signature, "hex");
    const expected = Buffer.from(expectedSignature, "hex");

    if (
      received.length !== expected.length ||
      !crypto.timingSafeEqual(received, expected)
    ) {
      return res.status(400).json({
        message: "Invalid payment signature"
      });
    }

    const paymentRecord = {
      id: Date.now().toString(),
      userId: req.user.id,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      amount: savedOrder.amount / 100,
      currency: savedOrder.currency,
      status: "success",
      method: "Razorpay",
      createdAt: new Date().toISOString()
    };

    db.payments.push(paymentRecord);
    savedOrder.status = "paid";
    writeDB(db);

    res.json({
      message: "Payment verified successfully",
      payment: paymentRecord
    });
  } catch (error) {
    console.error("Payment verification error:", error.message);
    res.status(500).json({
      message: "Payment verification failed"
    });
  }
});

// Logged-in user's payment history
app.get("/api/payments/history", authenticate, (req, res) => {
  const db = readDB();

  const payments = db.payments.filter(
    payment => payment.userId === req.user.id
  );

  res.json({ payments });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
