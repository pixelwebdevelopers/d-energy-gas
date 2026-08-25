import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/Section";

const SECTIONS = [
  {
    title: "Information We Collect",
    content: [
      "When you visit our website, we may collect limited information to improve your experience and ensure the proper functioning of our site. This may include:",
      "• Contact information (name, email address, phone number) when you voluntarily submit it through our contact form",
      "• Technical data such as browser type, operating system, and IP address for site performance and security purposes",
      "• Usage data including pages visited and time spent on our website",
      "We do not collect sensitive personal information unless explicitly required for a business purpose and with your consent.",
    ],
  },
  {
    title: "How We Use Your Information",
    content: [
      "Information collected through our website is used for the following purposes:",
      "• To respond to your enquiries and communicate with you regarding your request",
      "• To improve the functionality and content of our website",
      "• To ensure the security and integrity of our website and systems",
      "• To comply with legal obligations and regulatory requirements applicable to Data Energy (Private) Limited",
      "We do not sell, rent, or share your personal information with third parties for marketing purposes.",
    ],
  },
  {
    title: "Data Protection",
    content: [
      "Data Energy (Private) Limited takes reasonable measures to protect the personal information you provide against unauthorised access, alteration, disclosure, or destruction.",
      "While we strive to use commercially acceptable means to protect your data, no method of electronic transmission or storage is completely secure. We cannot guarantee absolute security of your information.",
    ],
  },
  {
    title: "Cookies",
    content: [
      "Our website may use cookies — small text files stored on your device — to enhance your browsing experience. These cookies help us understand how visitors interact with our site.",
      "You can configure your browser to refuse cookies or to alert you when cookies are being sent. Please note that some parts of our website may not function properly without cookies.",
    ],
  },
  {
    title: "Third-Party Links",
    content: [
      "Our website may contain links to external sites that are not operated by us. We have no control over the content, privacy policies, or practices of any third-party websites and accept no responsibility for them.",
      "We encourage you to review the privacy policies of any external websites you visit.",
    ],
  },
  {
    title: "Your Rights",
    content: [
      "You have the right to:",
      "• Request access to the personal data we hold about you",
      "• Request correction of any inaccurate or incomplete information",
      "• Request deletion of your personal data, subject to any legal obligations requiring retention",
      "• Withdraw consent where processing is based on consent",
      "To exercise any of these rights, please contact us using the details provided on our Contact page.",
    ],
  },
  {
    title: "Changes to This Policy",
    content: [
      "Data Energy (Private) Limited reserves the right to update or modify this Privacy Policy at any time. Changes will be reflected on this page with an updated effective date.",
      "We encourage you to review this page periodically to stay informed about how we protect your information.",
    ],
  },
  {
    title: "Contact Us",
    content: [
      "If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:",
      "Data Energy (Private) Limited",
      "Larkana, Sindh, Pakistan",
      "For contact details, please visit our Contact page.",
    ],
  },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | D-GAS Energy" },
      {
        name: "description",
        content:
          "Privacy Policy for Data Energy (Private) Limited — how we collect, use and protect your personal information.",
      },
      { property: "og:title", content: "Privacy Policy | D-GAS Energy" },
      {
        property: "og:description",
        content: "How Data Energy (Private) Limited handles your personal information.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This Privacy Policy explains how Data Energy (Private) Limited collects, uses, and protects your personal information when you visit our website."
      />

      <section className="section">
        <div className="container-x max-w-4xl">
          <Reveal>
            <p className="text-sm font-medium text-muted-foreground">
              Effective Date: August 2026 &nbsp;|&nbsp; Last Updated: August 2026
            </p>
          </Reveal>

          <div className="mt-12 space-y-12">
            {SECTIONS.map((section, i) => (
              <Reveal key={section.title} delay={i * 40}>
                <SectionHeading as="h2" className="text-2xl sm:text-3xl">
                  {section.title}
                </SectionHeading>
                <div className="mt-5 space-y-4">
                  {section.content.map((paragraph, j) => (
                    <p key={j} className="text-base leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {i < SECTIONS.length - 1 && (
                  <div className="mt-12 h-px bg-border" />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
