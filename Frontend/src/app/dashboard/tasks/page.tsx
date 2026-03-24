'use client'
import styles from "./task.module.css"
import { RiAttachment2 } from "react-icons/ri";
import LinearProgress from "@mui/material/LinearProgress"
import { useRouter } from "next/navigation"



export default function TasksPage() {

  const router = useRouter()

  const completed = 2
  const total = 5
  const progress = (completed / total) * 100

  return (
    <main className={styles.board}>
        <div className={styles.header}>
          <h2>
            My Tasks
          </h2>
          <nav>
            <button className={`${styles.categoryBTN} ${styles.active}`}>All <span>18</span></button>
            <button className={styles.categoryBTN}>Pending <span>11</span></button>
            <button className={styles.categoryBTN}>In Progress <span>5</span></button>
            <button className={styles.categoryBTN}>Completed <span>2</span></button>
          </nav>
        </div>
        <div className={styles.taskCard} onClick={() => router.push(`/dashboard/tasks/1`)}>
          <div className={styles.status}>
            <p className={styles.pending}>Pending</p>
            <p className={styles.low}>Low</p>
          </div>
          <div>
            <h3>Design Homepage</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
          <div>
            <p>
              Task done: 2/5
            </p>
            <LinearProgress
              variant="determinate"
              value={progress}
            />
          </div>
          <div className={styles.date}>
            <div>
              <p>Start Date</p>
              <p>16th Mar 2026</p>
            </div>
            <div>
              <p>Due Date</p>
              <p>31st Mar 2026</p>
            </div>
          </div>
          <div className={styles.bottom}>
            <div className={styles.people}>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className={styles.attachment}>
              <RiAttachment2 />
              <p>2</p>
            </div>
          </div>
        </div>
    </main>
  )
}