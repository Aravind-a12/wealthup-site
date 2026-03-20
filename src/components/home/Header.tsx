import styles from "@/app/page.module.css";

export function Header() {
  return (
    <header className={styles.navbar}>
      <span className={styles.brand}>Wealthup</span>
      <button type="button" className={styles.loginButton}>
        Login
      </button>
    </header>
  );
}
