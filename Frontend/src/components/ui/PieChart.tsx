"use client"

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js"

import { Pie } from "react-chartjs-2"

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

type ChartItem = {
  label: string
  value: number
}

type PieChartProps = {
  chartData: ChartItem[]
}

export default function PieChart({ chartData }: PieChartProps) {

  const data = {
    labels: chartData.map(item => item.label),

    datasets: [
      {
        label: "Tasks",
        data: chartData.map(item => item.value),

        backgroundColor: [
          "#8f5cd3",
          "#53ade0",
          "#77c083",
        ],

        borderWidth: 1
      }
    ]
  }

  return <Pie data={data} />
}