'use client'

import { useParams } from 'next/navigation'
import { HiOutlineExternalLink } from "react-icons/hi";
import styles from "./page.module.css"
import Link from 'next/link';


export default function TaskDetailPage() {
  const params = useParams()
  const id = params.id   

  return (
    <main className={styles.container}>
      <div className={styles.taskCard}> 
        <div className={styles.header}>
          <h2>Design Homepage</h2>
          <p>Pending</p>
        </div>
        <div className={styles.description}>
          <h5>Description</h5>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
          Laboriosam nostrum beatae vel dolor quos, aspernatur nulla rem quo esse vitae quaerat in. 
          Ratione accusamus et voluptas a ab quasi iure.
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
          Praesentium cupiditate itaque sit. 
          Obcaecati quam, sed voluptate enim minima deserunt modi soluta. 
          Veniam nobis illo aperiam nam accusantium consequuntur odit! 
          Eius, neque optio accusantium labore odio quidem totam nihil commodi hic!</p>
        </div>
        <div className={styles.taskInfo}>
          <div className={styles.priority}>
            <h5>Priority</h5>
            <p>Low</p>
          </div>
          <div className={styles.date}>
            <h5>Due Date</h5>
            <p>31st Mar 2025</p>
          </div>
          <div className={styles.people}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <form action="">
          <h5>Todo Checklist</h5>
          <div>
            <input type="checkbox" />
            <label htmlFor="">Create wirefrime</label>
          </div>
          <div>
            <input type="checkbox" />
            <label htmlFor="">Design header with navigation</label>
          </div>
          <div>
            <input type="checkbox" />
            <label htmlFor="">Build hero section with call-to-action</label>
          </div>
          <div>
            <input type="checkbox" />
            <label htmlFor="">Add responsive card layout for service</label>
          </div>
          <div>
            <input type="checkbox" />
            <label htmlFor="">Implement footer with contact detail</label>
          </div>
        </form>
        <div>
          <h5>Attachments</h5>
          <div className={styles.attachment}>
            <div className={styles.linkDetail}>
              <span>01</span>
              <Link href="https://react.dev/" className={styles.link} target='_blank'>https://react.dev/</Link>
            </div>
            <HiOutlineExternalLink />
          </div>
        </div>
      </div>
    </main>
  )
}