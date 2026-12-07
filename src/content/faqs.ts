import type { FAQ } from "@/types/content";

export const faqGroups: { title: string; id: string; items: FAQ[] }[] = [
  {
    title: "Working with Adwordix", id: "general",
    items: [
      { q: "What does Adwordix do?", a: "Adwordix is an AI-powered SEO and digital growth agency. We help businesses grow visibility and revenue across Google, AI Overviews, ChatGPT, Gemini and other search experiences through SEO, AI SEO, GEO, AEO, technical SEO, content, link building, paid media and web development." },
      { q: "Which countries do you work with?", a: "We work with businesses in the United States, United Kingdom, United Arab Emirates, Canada, Australia and India, and we support multi-country and multilingual sites." },
      { q: "How do you price your services?", a: "Pricing depends on scope, competition and markets. After a free audit and discovery call, we send a proposal with a fixed monthly fee and clear deliverables. There are no hidden costs." },
      { q: "Do you require long-term contracts?", a: "SEO compounds over time, so we recommend at least six months to see meaningful results. Contract terms are agreed in your proposal." },
      { q: "What's included in the free SEO audit?", a: "A review of your technical health, on-page optimisation, content gaps, backlink profile and AI search visibility for a sample of priority queries, plus the top opportunities we'd prioritise first." },
    ],
  },
  {
    title: "SEO, AI Search & Results", id: "seo",
    items: [
      { q: "How long until we see SEO results?", a: "Quick wins from technical and on-page fixes can appear within weeks. Competitive terms typically take four to nine months. Your roadmap includes realistic milestones." },
      { q: "Do you guarantee rankings?", a: "No reputable agency can guarantee rankings, because search engines control their algorithms. We commit to transparent strategy, consistent execution and honest reporting." },
      { q: "What's the difference between SEO, GEO and AEO?", a: "SEO improves visibility in traditional search results. GEO (Generative Engine Optimization) increases mentions and citations in AI-generated answers. AEO (Answer Engine Optimization) targets direct-answer features like featured snippets and voice results. Modern search strategy combines all three." },
      { q: "How do you measure AI search visibility?", a: "We track a defined set of prompts across AI assistants over time, recording mentions, recommendations and citations for your brand and competitors." },
      { q: "How do you report on performance?", a: "Monthly reports cover traffic, rankings, conversions, AI visibility and work completed, followed by a strategy call and next month's plan." },
    ],
  },
  {
    title: "White Label Partnerships", id: "white-label",
    items: [
      { q: "How does white-label SEO work?", a: "You sell SEO to your clients under your brand. We deliver the work behind the scenes and provide reports in your branding. Your clients only ever deal with you." },
      { q: "Do you sign NDAs?", a: "Yes. We sign a mutual NDA before any client information is shared." },
      { q: "Will you ever contact our clients?", a: "No, unless you ask us to join a call as part of your team." },
      { q: "Can you scale with our agency?", a: "Yes. Fulfilment capacity is flexible month to month as your client roster grows or changes." },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
