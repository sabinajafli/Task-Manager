import styles from "./page.module.css"

export default function CreateTask() {
  return (
    <main className={styles.task}>
      <div className={styles.container}>
      <h2 className={styles.taskTopic}>Create Task</h2>
        <form action="">
          <div className={styles.taskDetails}>
            <label htmlFor="">Task Title</label>
            <input type="text" placeholder="Create task UI"></input>
          </div>
          <div className={styles.taskDetails}>
            <label htmlFor="">Description</label>
            <textarea placeholder="Describe task"></textarea>
          </div>
          <div className={styles.taskInfo}>
            <div className={styles.priority}>
              <label htmlFor="">Priority</label>
              <select id="">
                <option> Low </option>
                <option> Medium </option>
                <option> High </option>
              </select>
            </div>
            <div className={styles.date}>
              <label htmlFor="">Due Date</label>
              <input type="date"></input>
            </div>
            <div className={styles.members}>
              <label htmlFor="">Assign To</label>
              <button className={styles.memeberBtn}>Add Members</button>
            </div>
          </div>
          <div className={styles.taskDetails}>
            <label htmlFor="">TODO Checklist</label>
            <div className={styles.todo}>
              <input type="text" placeholder="Enter task" />
              <button>+ Add</button>
            </div>
          </div>
          <div className={styles.taskDetails}>
            <label htmlFor="">Add Attachments</label>
            <div className={styles.attament}>
              <input type="file"/>
              <button>+ Add</button>
            </div>
          </div>
          <button className={styles.createTask}>Create Task </button>
        </form>
        </div>
    </main>
  )
}