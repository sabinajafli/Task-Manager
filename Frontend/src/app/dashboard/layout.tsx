import Sidebar from "../../components/layout/Sidebar/Sidebar"
import Header from "../../components/layout/Header/Header"
import styles from "./layout.module.css"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className={styles.container}>
      <Header />
      <main className={styles.mainContent}>
        <Sidebar />
        <main className={styles.content}>
          {children}
        </main>
      </main>
    </main>
  )
}