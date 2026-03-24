import styles from "./page.module.css"
import Image from "next/image"

export default function Users() {
  return (
    <main className={styles.teamMembers}>
      <h2>Team Members</h2>
      <div className={styles.container}>
        <div className={styles.user}>
          <div className={styles.userDetail}>
            <Image src="/profile.png" width={60} height={60} alt={""}></Image>
            <div className={styles.userInfo}>
              <p className={styles.name}>Name Surname</p>
              <p className={styles.mail}>name_surname@gmail.com</p>
            </div>
          </div>
          <div className={styles.taskStatus}>
            <div className={styles.pending}>
              <p>2</p>
              <p>Pending</p>
            </div>
            <div className={styles.progress}>
              <p>1</p>
              <p>In Progress</p>
            </div>
            <div className={styles.completed}>
              <p>2</p>
              <p>Completed</p>
            </div>
          </div>
        </div>
        <div className={styles.user}>
          <div className={styles.userDetail}>
            <Image src="/profile.png" width={60} height={60} alt={""}></Image>
            <div className={styles.userInfo}>
              <p className={styles.name}>Name Surname</p>
              <p className={styles.mail}>name_surname@gmail.com</p>
            </div>
          </div>
          <div className={styles.taskStatus}>
            <div className={styles.pending}>
              <p>2</p>
              <p>Pending</p>
            </div>
            <div className={styles.progress}>
              <p>1</p>
              <p>In Progress</p>
            </div>
            <div className={styles.completed}>
              <p>2</p>
              <p>Completed</p>
            </div>
          </div>
        </div>
        <div className={styles.user}>
          <div className={styles.userDetail}>
            <Image src="/profile.png" width={60} height={60} alt={""}></Image>
            <div className={styles.userInfo}>
              <p className={styles.name}>Name Surname</p>
              <p className={styles.mail}>name_surname@gmail.com</p>
            </div>
          </div>
          <div className={styles.taskStatus}>
            <div className={styles.pending}>
              <p>2</p>
              <p>Pending</p>
            </div>
            <div className={styles.progress}>
              <p>1</p>
              <p>In Progress</p>
            </div>
            <div className={styles.completed}>
              <p>2</p>
              <p>Completed</p>
            </div>
          </div>
        </div>
        <div className={styles.user}>
          <div className={styles.userDetail}>
            <Image src="/profile.png" width={60} height={60} alt={""}></Image>
            <div className={styles.userInfo}>
              <p className={styles.name}>Name Surname</p>
              <p className={styles.mail}>name_surname@gmail.com</p>
            </div>
          </div>
          <div className={styles.taskStatus}>
            <div className={styles.pending}>
              <p>2</p>
              <p>Pending</p>
            </div>
            <div className={styles.progress}>
              <p>1</p>
              <p>In Progress</p>
            </div>
            <div className={styles.completed}>
              <p>2</p>
              <p>Completed</p>
            </div>
          </div>
        </div>
        <div className={styles.user}>
          <div className={styles.userDetail}>
            <Image src="/profile.png" width={60} height={60} alt={""}></Image>
            <div className={styles.userInfo}>
              <p className={styles.name}>Name Surname</p>
              <p className={styles.mail}>name_surname@gmail.com</p>
            </div>
          </div>
          <div className={styles.taskStatus}>
            <div className={styles.pending}>
              <p>2</p>
              <p>Pending</p>
            </div>
            <div className={styles.progress}>
              <p>1</p>
              <p>In Progress</p>
            </div>
            <div className={styles.completed}>
              <p>2</p>
              <p>Completed</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}