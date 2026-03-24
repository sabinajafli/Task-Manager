"use client"

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js"

import { Bar } from "react-chartjs-2"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
)

type ChartItem = {
  label: string
  value: number
}

type BarChartProps = {
  chartData: ChartItem[]
}

export default function BarChart({ chartData }: BarChartProps) {

  const data = {
    labels: chartData.map(item => item.label),

    datasets: [
      {
        label: "", // legend göstermeyeceğiz, tooltip çalışacak
        data: chartData.map(item => item.value),

        // Her bar için farklı renk
        backgroundColor: chartData.map((_, i) =>
          [ "#ff6384",
          "#ffcd56",
          "#4bc0c0"][i % 5]
        ),

        borderRadius: 6, // modern bar görünümü
        barPercentage: 0.6, // bar genişliği
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false, // legend’i kapattık
      },
      tooltip: {
        enabled: true, // tooltip açık
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }

  return <Bar data={data} options={options} />
}