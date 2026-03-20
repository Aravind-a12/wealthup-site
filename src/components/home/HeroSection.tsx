import Image from "next/image";
import styles from "@/app/page.module.css";
import { goals } from "@/data/homeData";

function GoalsGrid() {
  return (
    <div className={styles.goalsGrid}>
      {goals.map((goal) => (
        <article key={goal.id} className={styles.goalCard}>
          <span className={styles.goalIcon} aria-hidden>
            {goal.image ? (
              <Image
                src={goal.image}
                alt=""
                width={42}
                height={42}
                className={styles.goalIconImage}
              />
            ) : (
              <span className={styles.goalFallback}>🎯</span>
            )}
          </span>
          <p className={styles.goalName}>{goal.name}</p>
        </article>
      ))}
    </div>
  );
}

function Calculator() {
  return (
    <section className={styles.calculator}>
      <h2 className={styles.calculatorTitle}>Buy a car</h2>
      <div className={styles.calcGrid}>
        <div>
          <p className={styles.sliderLabel}>Car price</p>
          <p className={styles.sliderValue}>₹ 20L</p>
          <input className={styles.slider} type="range" min="1" max="100" defaultValue="35" />
          <p className={styles.sliderLabel}>Time to buy</p>
          <p className={styles.sliderValue}>5 years</p>
          <input className={styles.slider} type="range" min="1" max="10" defaultValue="5" />
          <button type="button" className={styles.cta}>
            Let&apos;s get your car
          </button>
        </div>
        <div className={styles.resultColumn}>
          <article className={styles.resultCard}>
            <p className={styles.resultLabel}>Lump Sum</p>
            <p className={styles.resultValue}>₹ 11.3L</p>
          </article>
          <article className={styles.resultCard}>
            <p className={styles.resultLabel}>Monthly SIP</p>
            <p className={styles.resultValue}>₹ 24k</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div>
        <div className={styles.badge}>
          <span className={styles.avatars} aria-hidden>
            <span className={styles.avatar} />
            <span className={styles.avatar} />
            <span className={styles.avatar} />
          </span>
          Trusted by over 2,000 users
        </div>
        <h1 className={styles.title}>
          Plan your life goals. <span className={styles.titleAccent}>We&apos;ll plan the investments.</span>
        </h1>
        <p className={styles.subtitle}>
          WealthUp helps you achieve goals through personalised goal based investing.
        </p>
        <GoalsGrid />
      </div>
      <div className={styles.rightSection}>
        <Calculator />
        <div className={styles.carVisualWrap}>
          <Image
            src="/Group 101.png"
            alt="Blue car"
            width={700}
            height={333}
            className={styles.carVisual}
            priority
          />
        </div>
      </div>
    </section>
  );
}
