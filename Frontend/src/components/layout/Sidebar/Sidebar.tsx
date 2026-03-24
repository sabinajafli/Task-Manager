import Link from "next/link"
import styles from "./Sidebar.module.css"
import { MdOutlineDashboard } from "react-icons/md";
import { RiTaskLine } from "react-icons/ri";
import { FiUsers } from "react-icons/fi";
import { MdLogout } from "react-icons/md";
import { CgAddR } from "react-icons/cg";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>

      <h1 className={styles.logo}><span>Flow</span>Task</h1>

      <nav className={styles.nav}>
        <button className={styles.navBtn}><MdOutlineDashboard className={styles.icon} /><Link href="/dashboard/">Dashboard</Link></button>
        <button className={styles.navBtn}><RiTaskLine className={styles.icon} /><Link href="/dashboard/tasks">Manage Tasks</Link></button>
        <button className={styles.navBtn}><CgAddR className={styles.icon} /><Link href="/dashboard/create-task">Create Task</Link></button>
        <button className={styles.navBtn}><FiUsers className={styles.icon} /><Link href="/dashboard/users">Team Members</Link></button>
        <button className={styles.logout}><MdLogout className={styles.icon} />Logout</button>
      </nav>

    </aside>
  )
}