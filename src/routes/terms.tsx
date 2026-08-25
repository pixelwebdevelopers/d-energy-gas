import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/Section";

const SECTIONS = [
  {
    title: "Acceptance of Terms",
    content: [
      "By accessing and using the D-GAS Energy website (\"the Site\"), you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use the Site.",
      "Data Energy (Private) Limited reserves the right to modify these Terms & Conditions at any time. Continued use of the Site after changes are posted constitutes acceptance of the updated terms.",
    ],
  },
  {
    title: "Use of the Website",
    content: [
      "The content on this website is provided for general informational purposes about Data Energy (Private) Limited and its activities. You agree to use the Site only for lawful purposes and in a manner that does not infringe upon or restrict others' use of the Site.",
      "You may not:",
      "• Use the Site in any way that could damage, disable, or impair its functionality",
      "• Attempt to gain unauthorised access to any part of the Site, server, or systems connected to it",
      "• Use the Site to transmit any harmful, threatening, or unlawful material",
      "• Use automated tools (bots, scrapers) to access the Site without prior written permission",
    ],
  },
  {
    title: "Intellectual Property",
    content: [
      "All content on this website — including text, graphics, logos, images, design elements, and software — is the property of Data Energy (Private) Limited or its content suppliers and is protected by applicable intellectual property laws.",
      "You may not reproduce, distribute, modify, or create derivative works from any content on this Site without prior written consent from Data Energy (Private) Limited.",
      "The D-GAS Energy name, logo, and all related marks are trademarks of Data Energy (Private) Limited. Unauthorised use of these marks is strictly prohibited.",
    ],
  },
  {
    title: "Information Accuracy",
    content: [
      "Data Energy (Private) Limited endeavours to keep the information on this website accurate and up to date. However, we make no warranties or representations regarding the completeness, accuracy, or reliability of any content on the Site.",
      "Information about our projects, facilities, and capabilities reflects our current plans and objectives, which may be subject to change. Forward-looking statements are not guarantees of future outcomes.",
      "The Site may contain technical inaccuracies or typographical errors. We reserve the right to correct any errors and update information at any time without prior notice.",
    ],
  },
  {
    title: "Limitation of Liability",
    content: [
      "To the fullest extent permitted by applicable law, Data Energy (Private) Limited shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your access to, or use of, this website.",
      "This limitation applies to damages arising from errors or omissions in content, loss of data, or any other matter relating to the Site — even if Data Energy (Private) Limited has been advised of the possibility of such damages.",
    ],
  },
  {
    title: "Third-Party Links",
    content: [
      "The Site may contain links to third-party websites for your convenience. These links do not signify endorsement of, or association with, those websites.",
      "Data Energy (Private) Limited has no control over the content or practices of linked third-party sites and accepts no responsibility for them. Access to any linked website is at your own risk.",
    ],
  },
  {
    title: "Governing Law",
    content: [
      "These Terms & Conditions are governed by and construed in accordance with the laws of Pakistan. Any disputes arising from these terms or your use of the Site shall be subject to the exclusive jurisdiction of the courts of Pakistan.",
    ],
  },
  {
    title: "Contact Information",
    content: [
      "If you have questions about these Terms & Conditions, please contact us:",
      "Data Energy (Private) Limited",
      "Larkana, Sindh, Pakistan",
      "For contact details, please visit our Contact page.",
    ],
  },
];

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | D-GAS Energy" },
      {
        name: "description",
        content:
          "Terms & Conditions for using the Data Energy (Private) Limited website — usage rules, intellectual property and liability.",
      },
      { property: "og:title", content: "Terms & Conditions | D-GAS Energy" },
      {
        property: "og:description",
        content: "Terms governing the use of the D-GAS Energy website.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="These Terms & Conditions govern your use of the D-GAS Energy website operated by Data Energy (Private) Limited."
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
