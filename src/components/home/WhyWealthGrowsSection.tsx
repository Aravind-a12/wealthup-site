import styles from "@/app/page.module.css";
import { growthReasons } from "@/data/homeData";

export function WhyWealthGrowsSection() {
  return (
    <section className={styles.whySection}>
      <h2 className={styles.sectionTitle}>Why Your Wealth Grows Faster With WealthUp</h2>
      <p className={styles.sectionSubtitle}>
        A smarter investment approach combining expert-curated opportunities, dynamic portfolio
        adjustments, and tax-efficient strategies.
      </p>

      <div className={styles.reasonGrid}>
        {growthReasons.map((reason) => (
          <article key={reason.id} className={styles.reasonCard}>
            <p className={styles.reasonPill}>{reason.title}</p>
            <p className={styles.reasonText}>{reason.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
