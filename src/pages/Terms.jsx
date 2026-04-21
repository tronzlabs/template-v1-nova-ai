import LegalShell from "./LegalShell";

const SECTIONS = [
  {
    id: "acceptance",
    heading: "Acceptance of terms",
    body: [
      "By using Nova, you agree to these Terms of Service. If you do not agree, please do not use the service.",
    ],
  },
  {
    id: "account",
    heading: "Your account",
    body: [
      "You must be at least 13 years old (or the age of digital consent in your country) to use Nova.",
      "You are responsible for keeping your credentials secure and for any activity that happens under your account.",
    ],
  },
  {
    id: "usage",
    heading: "Acceptable use",
    body: [
      "Don't use Nova to generate illegal, infringing, or harmful content.",
      "Don't attempt to reverse-engineer, scrape, or disrupt the service.",
      "We may limit or suspend accounts that violate these rules.",
    ],
  },
  {
    id: "content",
    heading: "Your content",
    body: [
      "You retain ownership of the prompts you submit and the outputs you generate on a paid plan.",
      "On the Free plan, outputs are licensed for personal, non-commercial use and may include a Nova watermark.",
      "You grant Nova a limited license to host, display, and transmit your content solely to provide the service.",
    ],
  },
  {
    id: "billing",
    heading: "Billing & cancellation",
    body: [
      "Paid plans renew automatically. You can cancel anytime from your billing settings and retain access until the end of your period.",
      "Refund requests are evaluated on a case-by-case basis within 14 days of purchase.",
    ],
  },
  {
    id: "disclaimer",
    heading: "Disclaimers & liability",
    body: [
      "Nova is provided \"as-is\" without warranty. To the maximum extent permitted by law, our liability is limited to the fees you paid in the past 12 months.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    body: [
      "We may update these Terms from time to time. Material changes will be announced in-product or via email at least 30 days before they take effect.",
    ],
  },
];

export default function Terms() {
  return (
    <LegalShell
      eyebrow="Terms"
      title="Terms of Service"
      updated="Last updated: April 18, 2026"
      sections={SECTIONS}
    />
  );
}
