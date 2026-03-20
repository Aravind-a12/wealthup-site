export type Goal = {
  id: string;
  name: string;
  image?: string;
};

export type Supporter = {
  id: string;
  name: string;
  image: string;
};

export type WealthOption = {
  id: string;
  title: string;
  icon: string;
  description: string;
};

export type GrowthReason = {
  id: string;
  title: string;
  description: string;
};

export type HowItWorksStep = {
  id: string;
  icon: string;
  title: string;
  description: string;
  showMockup?: boolean;
  image?: string;
};

export const goals: Goal[] = [
  { id: "car", name: "Car", image: "/Group 101.png" },
  { id: "travel", name: "Travel", image: "/2d0555f8f75d6968abc102cd5a58fbdf04bad06d.png" },
  { id: "home", name: "Home", image: "/2d6342355f51acacf504f99ba101977772bddd29.png" },
  { id: "custom", name: "Custom" }
];

export const supporters: Supporter[] = [
  {
    id: "aicte",
    name: "AICTE",
    image: "/backed/2cc81ee7dfc49cb5343fdc5667ae36e033e38114.png"
  },
  {
    id: "dpiit-startup",
    name: "DPIIT Startup India",
    image: "/backed/ea2416f709a42815abc08b22c865c9a4e72da9de.png"
  },
  {
    id: "nvidia",
    name: "NVIDIA",
    image: "/backed/1f5a80ca7a9aa4ea603e2c03ad601b0ca271a13d.png"
  },
  {
    id: "razorpay",
    name: "Razorpay",
    image: "/backed/f36594bdb1fc16a9497b3e7560fb6f3a2a97cbae.png"
  },
  {
    id: "amit",
    name: "AMIT",
    image: "/backed/b53eebcf7cfb83f4d442da6ef63223a8ca0f354c.png"
  },
  {
    id: "wadhwani",
    name: "Wadhwani Foundation",
    image: "/backed/d2e409e6cdc2b5274804bf537a48c463aa3256c9.png"
  }
];

export const wealthOptions: WealthOption[] = [
  {
    id: "mutual-funds",
    title: "Mutual Funds",
    icon: "📈",
    description:
      "Professionally managed portfolios designed to grow your wealth over the long term. Diversified across sectors and asset classes to balance risk and returns."
  },
  {
    id: "bonds",
    title: "Bonds",
    icon: "🧾",
    description:
      "Stable income-generating investments for predictable and steady returns. Ideal for investors seeking lower volatility and consistent cash flow."
  },
  {
    id: "invoice",
    title: "Invoice Discounting",
    icon: "💼",
    description:
      "Access short-term investment opportunities backed by verified business invoices. Earn attractive returns while supporting real business transactions."
  }
];

export const growthReasons: GrowthReason[] = [
  {
    id: "handpicked",
    title: "Handpicked Investments",
    description:
      "Expert-curated options aligned with your goals, risk profile, and time horizon."
  },
  {
    id: "opportunities",
    title: "Capitalizing on Opportunities",
    description:
      "Dynamic allocation that captures market opportunities while managing downside risk."
  },
  {
    id: "tax",
    title: "Optimized for Tax Efficiency",
    description:
      "Smarter investment structures designed to improve post-tax long-term wealth creation."
  }
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: "define-goal",
    icon: "🎯",
    title: "Define Your Goal",
    description:
      "Start by defining what you want to achieve whether it's buying a car, travelling, or building long-term wealth. Tell us the goal amount and timeline, and we'll create a personalized investment plan to help you get there.",
    showMockup: true,
    image: "/0366cbb02d3bbf5526399a835db52e3cfee98849%20(1).png"
  },
  {
    id: "setup-account",
    icon: "🪪",
    title: "Setup Your Investment Account",
    description:
      "Complete a simple and secure account setup with quick KYC verification. This allows you to invest seamlessly through regulated platforms and start building your portfolio."
  }
];
