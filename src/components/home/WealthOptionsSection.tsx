import styles from "@/app/page.module.css";
import { wealthOptions } from "@/data/homeData";

export function WealthOptionsSection() {
  return (
    <section className={styles.wealthSection}>
      <h2 className={styles.sectionTitle}>Multiple ways to grow your wealth</h2>
      <p className={styles.sectionSubtitle}>
        Diversified investment options selected and optimized by WealthUp.
      </p>

      <div className={styles.optionTabs}>
        {wealthOptions.map((option, index) => (
          <article
            key={option.id}
            className={`${styles.optionTab} ${index === 0 ? styles.optionTabActive : ""}`}
          >
            <span className={styles.optionTabIcon}>{option.icon}</span>
            <p>{option.title}</p>
          </article>
        ))}
      </div>

      <div className={styles.optionDetails}>
        {wealthOptions.map((option, index) => (
          <article
            key={option.id}
            className={`${styles.optionDetailCard} ${index === 0 ? styles.optionDetailCardActive : ""}`}
          >
            <h3>
              <span>{option.icon}</span>
              {option.title}
            </h3>
            <p>{option.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
