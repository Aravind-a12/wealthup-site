import styles from "./page.module.css";
import { BackedBySection } from "@/components/home/BackedBySection";
import { Header } from "@/components/home/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { WealthOptionsSection } from "@/components/home/WealthOptionsSection";
import { WhyWealthGrowsSection } from "@/components/home/WhyWealthGrowsSection";

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Header />
        <div className={styles.mainSections}>
          <HeroSection />
          <BackedBySection />
          <WealthOptionsSection />
          <WhyWealthGrowsSection />
          <HowItWorksSection />
        </div>
      </div>
    </main>
  );
}
