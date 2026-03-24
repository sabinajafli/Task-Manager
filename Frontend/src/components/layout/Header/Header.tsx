import { IoNotificationsOutline } from "react-icons/io5";
import Image from "next/image";
import styles from "./Header.module.css"

export default function Header() {
  return (
    <header className={styles.header}>
        <button>
            <IoNotificationsOutline className={styles.notification} />
        </button>
        <button>
            <Image
                src="/profile.webp"
                width={40}
                height={40}
                alt="TaskFlow logo"
                className={styles.profile}
            />
        </button>
    </header>
  )
}
