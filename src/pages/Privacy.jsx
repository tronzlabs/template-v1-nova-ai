import LegalShell from "./LegalShell";

const SECTIONS = [
  {
    id: "intro",
    heading: "Introduction",
    body: [
      "This Privacy Policy explains how Nova Studio (\"Nova\", \"we\", \"us\") collects, uses, and protects information when you use our services at nova.studio.",
      "By using Nova, you agree to the practices described here. We keep it short, plain and human.",
    ],
  },
  {
    id: "data-we-collect",
    heading: "Data we collect",
    body: [
      "Account data: your name, email, profile picture and billing details.",
      "Usage data: prompts you submit, outputs you generate, and basic telemetry to keep the service reliable.",
      "Device data: browser, operating system and IP address for security and debugging.",
    ],
  },
  {
    id: "how-we-use",
    heading: "How we use it",
    body: [
      "To provide, maintain, and improve Nova.",
      "To communicate with you about your account, features and security.",
      "To enforce our terms and prevent abuse.",
      "We never sell personal data, and we never train foundation models on your private generations.",
    ],
  },
  {
    id: "retention",
    heading: "Data retention",
    body: [
      "We keep your generations for as long as your account is active. You can delete any project or asset at any time.",
      "If you delete your account, we wipe personal data within 30 days, except where law requires us to retain some records.",
    ],
  },
  {
    id: "rights",
    heading: "Your rights",
    body: [
      "You can access, correct, export or delete your data from your account settings.",
      "EU, UK and California residents have additional rights under GDPR / CCPA — email privacy@nova.studio to exercise them.",
    ],
  },
  {
    id: "contact",
    heading: "Contact us",
    body: [
      "Have a question about privacy? Email privacy@nova.studio or reach out via our contact page.",
    ],
  },
];

export default function Privacy() {
  return (
    <LegalShell
      eyebrow="Privacy"
      title="Privacy Policy"
      updated="Last updated: April 18, 2026"
      sections={SECTIONS}
    />
  );
}
