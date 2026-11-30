
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataFolder = path.join(__dirname, "data");
const dbFile = path.join(dataFolder, "db.json");

const demoAccounts = [
  {
    name: "Student 1",
    username: "student1",
    password: "Stud@123",
    role: "student"
  },
  {
    name: "Parent 1",
    username: "parent1",
    password: "Parent@123",
    role: "parent"
  },
  {
    name: "Teacher 1",
    username: "teacher1",
    password: "Teach@123",
    role: "teacher"
  }
];

async function seedDatabase() {
  try {
    if (!fs.existsSync(dataFolder)) {
      fs.mkdirSync(dataFolder, { recursive: true });
    }

    let db = {
      users: [],
      deadlines: [],
      payments: []
    };

    if (fs.existsSync(dbFile)) {
      db = JSON.parse(fs.readFileSync(dbFile, "utf8"));
    }

    db.users ??= [];
    db.deadlines ??= [];
    db.payments ??= [];

    for (const account of demoAccounts) {
      const existingUser = db.users.find(
        user => user.username === account.username
      );

      if (existingUser) {
        console.log(`Skipped existing account: ${account.username}`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(
        account.password,
        12
      );

      db.users.push({
        id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
        name: account.name,
        username: account.username,
        password: hashedPassword,
        role: account.role
      });

      console.log(`Created account: ${account.username}`);
    }

    fs.writeFileSync(
      dbFile,
      JSON.stringify(db, null, 2)
    );

    console.log("\nDemo account setup completed successfully!");
  } catch (error) {
    console.error("Database setup failed:", error.message);
    process.exitCode = 1;
  }
}

seedDatabase();
