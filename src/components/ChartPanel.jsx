
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

// Register all required Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
  Filler
);

export function TrendChart({ dark = false }) {
  const axis = dark ? "#aab3c8" : "#69758b";
  const grid = dark ? "#30394d" : "#e7eaf2";

  const data = {
    labels: ["Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Average marks",
        data: [74, 79, 83, 81, 86],
        borderColor: "#7569ef",
        backgroundColor: "rgba(117,105,239,.14)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#7569ef"
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        type: "category",
        ticks: { color: axis },
        grid: { display: false }
      },
      y: {
        type: "linear",
        min: 0,
        max: 100,
        ticks: { color: axis },
        grid: { color: grid }
      }
    }
  };

  return <Line data={data} options={options} />;
}

export function SubjectChart({ dark = false }) {
  const axis = dark ? "#aab3c8" : "#69758b";
  const grid = dark ? "#30394d" : "#e7eaf2";

  const data = {
    labels: ["Maths", "Computer Sci.", "Physics", "English", "Electronics"],
    datasets: [
      {
        label: "Marks",
        data: [94, 91, 85, 81, 81],
        backgroundColor: [
          "#7569ef",
          "#31b994",
          "#f0ad50",
          "#e47d91",
          "#4d9ed8"
        ],
        borderRadius: 8,
        maxBarThickness: 48
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        type: "category",
        ticks: { color: axis },
        grid: { display: false }
      },
      y: {
        type: "linear",
        beginAtZero: true,
        max: 100,
        ticks: { color: axis },
        grid: { color: grid }
      }
    }
  };

  return <Bar data={data} options={options} />;
}
