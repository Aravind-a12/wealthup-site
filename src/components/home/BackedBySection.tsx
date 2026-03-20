import Image from "next/image";
import styles from "@/app/page.module.css";
import { supporters } from "@/data/homeData";

export function BackedBySection() {
  return (
    <section className={styles.supporters}>
      <p className={styles.supportersTitle}>Backed By</p>
      <ul className={styles.supportersList}>
        {supporters.map((supporter) => (
          <li key={supporter.id}>
            <Image
              src={supporter.image}
              alt={supporter.name}
              width={210}
              height={70}
              className={styles.supporterLogo}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
