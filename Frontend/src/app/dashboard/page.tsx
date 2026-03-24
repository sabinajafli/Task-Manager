import styles from "./page.module.css"
import PieChart from "@/components/ui/PieChart"
import BarChart from "@/components/ui/BarChart"


export default function Dashboard() {
    const chartData = [
    { label: "Completed", value: 2 },
    { label: "Pending", value: 11 },
    { label: "In  Progress", value: 5 }
  ]

    const barData = [
    { label: "Low", value: 5 },
    { label: "Medium", value: 6  },
    { label: "High", value: 7 },
  ]
  return (
    <main className={styles.dashboard}>
      <div className={styles.container}>
        <h2>Good Morning, Joe Doe!</h2>
        <p className={styles.date}>Friday 13th March 2026</p>
        <div className={styles.total}>
          <div className={styles.taskInfo}>
            <span className={styles.square}></span>
            <p className={styles.taskText}><b>18</b> Total Tasks</p>
          </div>
          <div className={styles.taskInfo}>
            <span className={styles.square}></span>
            <p className={styles.taskText}><b>11</b> Pending Tasks</p>
          </div>
          <div className={styles.taskInfo}>
            <span className={styles.square}></span>
            <p className={styles.taskText}><b>5</b> In Progress</p>
          </div>
          <div className={styles.taskInfo}>
            <span className={styles.square}></span>
            <p className={styles.taskText}><b>2</b> Completed Tasks</p>
          </div>
        </div>
      </div>
      <div className={styles.chart}>
        <div className={styles.pie}>
          <h3 className={styles.chartTitle}>Task Distribution</h3>
          <div className={styles.pieChart}>
            <PieChart chartData={chartData} />
          </div>
        </div>
        <div className={styles.bar}>
          <h3>Task Priority Levels</h3>
          <BarChart chartData={barData} />
        </div>
      </div>
      <div className={styles.recentTask}>
        <h3>Recent Tasks</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Created On</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Develop Product review System</td>
              <td><p className={styles.pending}>Pending</p></td>
              <td><p className={styles.low}>Low</p></td>
              <td>8th Mar 2026</td>
            </tr>
            <tr>
              <td>Build Feedback Form Module</td>
              <td><p className={styles.completed}>Completed</p></td>
              <td><p className={styles.medium}>Medium</p></td>
              <td>12th Mar 2026</td>
            </tr>
            <tr>
              <td>Design Homepage Banner</td>
              <td><p className={styles.progress}>In Progress</p></td>
              <td><p className={styles.high}>High</p></td>
              <td>15th Mar 2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  )
}