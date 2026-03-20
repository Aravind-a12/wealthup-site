import styles from "@/app/page.module.css";
import { howItWorksSteps } from "@/data/homeData";
import Image from "next/image";

export function HowItWorksSection() {
  return (
    <section className={styles.howSection}>
      <article className={styles.planBanner}>
        <div className={styles.planBannerText}>
          <h3>Your Goals Deserve a Plan</h3>
          <p>Start your personalized investment roadmap in minutes.</p>
        </div>
        <button type="button" className={styles.planBannerButton}>
          Create your investment plan <span aria-hidden>→</span>
        </button>
      </article>

      <div className={styles.howHeading}>
        <h2>How it Works?</h2>
        <p>India&apos;s most intelligent investment platform</p>
      </div>

      <div className={styles.howCards}>
        {howItWorksSteps.map((step) => (
          <article key={step.id} className={styles.howCard}>
            <div className={styles.howCardContent}>
              <span className={styles.howIcon}>{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {step.showMockup ? (
                <div className={styles.progressTrack} aria-hidden>
                  <span className={styles.progressFill} />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              ) : null}
            </div>
            {step.showMockup ? (
              <div className={styles.phoneMockup} aria-hidden>
                {step.image ? (
                  <Image
                    src={step.image}
                    alt=""
                    width={320}
                    height={430}
                    className={styles.phoneImage}
                    priority
                  />
                ) : (
                  <div className={styles.phoneInner}>375x812</div>
                )}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
