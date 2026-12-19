import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Icon } from "./components/ui/icon";
import { BrutalistButton } from "./components/ui/BrutalistButton";
import { ExternalLink } from "./components/ui/ExternalLink";
import { MediaCard } from "./components/ui/MediaCard";
import SiteLayout from "./components/SiteLayout";
import {
  SpeakingMediaPage,
  DesignCaseStudiesPage,
  SlotMachine,
  CaseStudyCard,
} from "./components/DynamicComponents";
import LeadershipPage from "./components/LeadershipPage";
import DesignerInResidencePage from "./components/DesignerInResidencePage";
import CareerTimelinePage from "./components/CareerTimelinePage";
import MediaPage from "./components/MediaPage";
import VibesPage from "./components/VibesPage";
import HomeV2Page from "./components/HomeV2Page";
import HomeOrnament from "./components/HomeOrnament";
import HomePressBar from "./components/HomePressBar";
import V2HomePage from "./components/v2/V2HomePage";
import V2WorkPage from "./components/v2/V2WorkPage";
import V2IdeasPage from "./components/v2/V2IdeasPage";
import V2SpeakingPage from "./components/v2/V2SpeakingPage";
import V2AboutPage from "./components/v2/V2AboutPage";
import V2ContactPage from "./components/v2/V2ContactPage";
import { LazyImage } from "./components/LazyImage";
import SEO from "./components/SEO";
import { thoughtLeadershipData } from "./data/thoughtLeadership";


interface CaseStudyCardProps {
  title: string;
  tag: string;
  client: string;
  description: string;
  details: string;
  contributions: string[];
  logoSrc: string;
  logoAlt: string;
}

// Component moved to separate file for better maintainability

function HomePage() {
  const [showFullStory, setShowFullStory] = useState(false);
  const drumInterview = thoughtLeadershipData.find((item) => item.id === "the-drum-judge-of-the-day-2026");
  const [caseStudySoundEnabled, setCaseStudySoundEnabled] = useState(true);
  const uxFlywheel = thoughtLeadershipData.find((item) => item.id === "ux-flywheel-2020");

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    section?.focus({ preventScroll: true });
  };

  return (
    <div className="min-h-screen bg-background text-foreground page-transition">
      <SEO
        title="Brent Summers — The Human Side of AI Transformation"
        description="I help marketing and sales teams build AI into everyday work and keep people accountable for the decisions that matter."
        ogTitle="I lead the human side of AI transformation."
        ogDescription="I help marketing and sales teams build AI into everyday work and keep people accountable for the decisions that matter."
        ogImage="/og-images/home.png"
        canonicalUrl="/"
      />

      {/* Human-centered opening */}
      <section id="home" aria-labelledby="home-heading" className="relative overflow-hidden bg-primary text-primary-foreground border-b-4 border-foreground">
        <div aria-hidden="true" className="absolute -right-12 top-16 h-44 w-44 rotate-12 border-[12px] border-foreground/10 hidden md:block" />
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-12 md:pt-24 md:pb-16 relative">
          <p className="eyebrow mb-8 md:text-sm">Enterprise AI Transformation 🔹<br className="sm:hidden" /> GTM Strategy</p>
          <h1 id="home-heading" className="max-w-5xl text-[clamp(2.6rem,6.4vw,5.8rem)] font-black tracking-tighter leading-[1.05]">
            I lead the <span className="relative inline-block"><span aria-hidden="true" className="absolute inset-x-0 bottom-1 h-[0.28em] bg-background -rotate-1" /><span className="relative">human side</span></span><br className="hidden md:block" /> of AI transformation.
          </h1>
          <p className="mt-8 max-w-3xl text-xl md:text-2xl font-medium leading-relaxed">
            I help marketing and sales teams build AI into everyday work and keep people accountable for the decisions that matter.
          </p>
          <div aria-label="Explore my work and ideas" className="mt-10 grid sm:grid-cols-3 gap-4 max-w-4xl">
            <BrutalistButton variant="accent" size="lg" onClick={() => scrollToSection("case-studies")} className="w-full !bg-foreground !text-background !border-foreground hover:!bg-accent hover:!text-accent-foreground text-base !h-auto !min-h-14 !px-4 shadow-neo-sm">
              Selected Work <Icon name="arrow-down" size={18} aria-hidden="true" />
            </BrutalistButton>
            <BrutalistButton variant="secondary" size="lg" onClick={() => scrollToSection("writing")} className="w-full !bg-background !text-foreground !border-foreground hover:!bg-foreground hover:!text-background text-base !h-auto !min-h-14 !px-4 shadow-neo-sm">
              Thought Leadership <Icon name="arrow-down" size={18} aria-hidden="true" />
            </BrutalistButton>
            <BrutalistButton variant="secondary" size="lg" asChild className="w-full !bg-background !text-foreground !border-foreground hover:!bg-foreground hover:!text-background text-base !h-auto !min-h-14 !px-4 shadow-neo-sm">
              <Link to="/media">Press &amp; Media <Icon name="chevron-right" size={18} aria-hidden="true" /></Link>
            </BrutalistButton>
          </div>
          <div className="mt-10 border-t-2 border-foreground/30 pt-5 flex flex-wrap items-center justify-between gap-4 text-sm">
            <p className="font-bold">Human-centered design is infused into everything I do.</p>
            <Link to="/vibes" className="inline-flex items-center gap-2 min-h-[44px] underline underline-offset-4 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">Explore Vibes <Icon name="chevron-right" size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* As Seen In Press Bar */}
      <HomePressBar />

      {/* Work Section */}
      <div>
        <section id="work" aria-labelledby="proof-heading" className="py-14 md:py-20 bg-background">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
              <div>
                <p className="eyebrow mb-3">The work, in public</p>
                <h2 id="proof-heading" className="text-3xl md:text-5xl font-black tracking-tight">Three ways to see it in action.</h2>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">A rollout. A framework. A point of view.<br />Public stories you can explore and share.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <article className="border-4 border-foreground bg-card flex flex-col shadow-neo-sm">
                <div className="bg-foreground text-background p-6 min-h-40 flex flex-col justify-between">
                  <p className="eyebrow text-primary">01 / Enterprise AI</p>
                  <p className="text-6xl font-black tracking-tighter mt-4">8.6× <span className="text-xl">ROI</span></p>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-black tracking-tight">The WRITER rollout</h3>
                  <p className="mt-4 mb-6 text-muted-foreground leading-relaxed">Led the platform discovery, roll out, and scale up of WRITER at Qualcomm Technologies.</p>
                  <ExternalLink href="https://writer.com/blog/qualcomm-customer-story/" variant="default" className="mt-auto self-start border-b-2 border-accent pb-1 min-h-[44px] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-4">Read Case Study</ExternalLink>
                </div>
              </article>
              <article className="border-4 border-foreground bg-card flex flex-col shadow-neo-sm">
                <div className="bg-primary text-primary-foreground p-6 min-h-40 flex flex-col justify-between">
                  <p className="eyebrow">02 / Human-centered design</p>
                  <div aria-hidden="true" className="flex items-center gap-3 mt-4 text-xl font-black"><span className="border-4 border-foreground rounded-full h-16 w-16 flex items-center justify-center">UX</span><span className="text-4xl">↔</span><span>Growth</span></div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-black tracking-tight">{uxFlywheel?.title}</h3>
                  <p className="mt-4 mb-6 text-muted-foreground leading-relaxed">This is a user-centered alternative to the marketing funnel that I developed for Blink UX.</p>
                  <ExternalLink href={uxFlywheel?.videoUrl} variant="default" className="mt-auto self-start border-b-2 border-accent pb-1 min-h-[44px] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-4">Watch Presentation</ExternalLink>
                </div>
              </article>
              <article className="border-4 border-foreground bg-card flex flex-col shadow-neo-sm">
                <div className="bg-foreground text-background p-6 min-h-40 flex flex-col justify-between">
                  <p className="eyebrow text-primary">03 / In conversation</p>
                  <p className="text-4xl font-black tracking-tight mt-4">{drumInterview?.publication}</p>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-black tracking-tight">{drumInterview?.title}</h3>
                  <p className="mt-4 mb-6 text-muted-foreground leading-relaxed">My interview with The Drum on AI and productive friction.</p>
                  <ExternalLink href={drumInterview?.url} variant="default" className="mt-auto self-start border-b-2 border-accent pb-1 min-h-[44px] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-4">Read Interview</ExternalLink>
                </div>
              </article>
            </div>
          </div>
        </section>

        <HomeOrnament variant={0} />

        {/* Case Studies Section */}
        <section id="case-studies" tabIndex={-1} aria-label="Selected work case studies" className="py-12 md:py-20 scroll-mt-6 focus:outline-none">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="mb-8 grid gap-6 border-b-2 border-foreground pb-8 md:grid-cols-[1fr_1.2fr] md:items-end">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-none tracking-[-0.05em] text-foreground">CASE STUDIES<span aria-hidden="true" className="text-accent">.</span></h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                These are a few successful technology projects and my client collaborators. Click in for more details
                about my contributions. If you're more interested in some eye candy then check out these{" "}
                <Link to="/design-case-studies" className="!inline !min-h-0 !min-w-0 font-bold text-foreground hover:text-accent underline underline-offset-4">
                  design case studies
                </Link>
                .
              </p>
            </div>

            {/* Lead case study: current enterprise AI work */}
            <article aria-labelledby="lead-case-heading" className="mb-14 grid border-4 border-foreground bg-card shadow-neo-md md:mb-16 lg:grid-cols-[1.25fr_1fr]">
              <div className="flex flex-col bg-foreground p-6 text-background sm:p-10">
                <p className="eyebrow text-primary">Current work / Enterprise AI</p>
                <h3 id="lead-case-heading" className="mt-5 text-3xl font-black leading-none tracking-[-0.04em] sm:text-5xl">QUALCOMM TECHNOLOGIES</h3>
                <p className="mt-5 self-start border border-background/60 px-2 py-1 text-[11px] font-bold tracking-wide">WRITER</p>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Led the platform discovery, roll out, and scale up of WRITER at Qualcomm Technologies.</p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-background/80">I pushed hard to pilot WRITER in 2023, proved the value in weeks, and helped secure its approval as Qualcomm’s first enterprise GenAI platform.</p>
                <div className="mt-8 flex lg:mt-auto lg:pt-10">
                  <ExternalLink href="https://writer.com/blog/qualcomm-customer-story/" variant="default" className="min-h-[44px] border-2 border-background bg-accent px-5 py-3 text-sm font-bold text-accent-foreground no-underline hover:bg-background hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">Read Case Study</ExternalLink>
                </div>
              </div>
              <dl className="grid grid-cols-2 border-t-4 border-foreground bg-primary text-primary-foreground lg:border-l-4 lg:border-t-0">
                {[
                  { value: "8.6×", label: "ROI" },
                  { value: "350+", label: "Active users" },
                  { value: "85%", label: "Weekly engagement" },
                  { value: "2,400", label: "Hours saved per month" },
                ].map(({ value, label }, index) => (
                  <div key={label} className={`flex flex-col-reverse justify-end gap-2 p-5 sm:p-8 ${index % 2 === 0 ? "border-r-2 border-foreground" : ""} ${index < 2 ? "border-b-2 border-foreground" : ""}`}>
                    <dt className="text-sm font-bold leading-snug">{label}</dt>
                    <dd className="text-4xl font-black leading-none tracking-tighter sm:text-6xl lg:text-5xl xl:text-6xl">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h3 className="eyebrow">Earlier client work</h3>
              <button type="button" aria-label="Case study sound" aria-pressed={caseStudySoundEnabled} onClick={() => setCaseStudySoundEnabled(enabled => !enabled)} className="gap-2 border-2 border-foreground px-3 py-2 text-xs font-bold text-foreground transition-colors hover:bg-primary">
                {caseStudySoundEnabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
                Sound {caseStudySoundEnabled ? "On" : "Off"}
              </button>
            </div>
            {/* Performance-optimized case study cards */}
            <div className="grid items-stretch gap-5 md:grid-cols-2">
              <CaseStudyCard
                title="SUMO LOGIC"
                tag="Craft CMS"
                client="Suku Krishnaraj, Chief Marketing Officer"
                description="During a stint as Engineering Director at Blink, I led the pitch that won this website redesign project. The brand work was done by Tolleson."
                details="This project included foundational user research and a few rounds of evaluative testing as we determined the best messaging and information architecture for three very technical types of users: Security Officers, DevOps Managers, and Cloud Architects. While my primary role was technical lead, I also advised the project team (mostly product designers) on web design best practices. Near the end of the project, Sumo Logic requested a change — localization into Japanese."
                contributions={[
                  "Project estimation",
                  "Product requirements",
                  "Platform recommendations",
                  "Implementation management",
                  "QA testing",
                  "Web strategy",
                ]}
                logoSrc="/lovable-uploads/d1bb2915-782f-4b5a-b60b-08b9094dcdc1.png"
                logoAlt="Sumo Logic logo"
                soundEnabled={caseStudySoundEnabled}
                cardIndex={0}
              />

              <CaseStudyCard
                title="ELASTIC"
                tag="WordPress"
                client="Elyse Phillips, VP Marketing"
                description="I led project that established the Elasticsearch brand and launched the commercial product."
                details="In collaboration with the founding team, Digital Telepathy designed two websites. elasticsearch.com was launched to support the new commercial product and elasticsearch.org was updated to reflect the growing capabilities of the open-source project. Another agency (UpTrending) handled the heavy-lifting of the build, but I managed content entry and quality assurance testing. As an early-stage startup, Elasticsearch moved quickly to add new features. The company made strategic acquisitions including Logstash, Kibana, and Beats. They integrated these products and introduced the ELK stack. Then added Marvel, an observability platform."
                contributions={[
                  "Brand establishment for Elasticsearch",
                  "Commercial product launch strategy",
                  "Website design collaboration (elasticsearch.com)",
                  "Website update management (elasticsearch.org)",
                  "Content entry management",
                  "Quality assurance testing",
                  "Product integration strategy for acquisitions",
                ]}
                logoSrc="/lovable-uploads/26b28675-053b-424c-ad22-a082f58d3937.png"
                logoAlt="Elastic logo"
                soundEnabled={caseStudySoundEnabled}
                cardIndex={1}
              />

              <CaseStudyCard
                title="AMAZON"
                tag="LEGO (Proprietary)"
                client="Andrew Meyers, Sr. Product Manager"
                description="I was part of a small team that overhauled sell.amazon.com to streamline several ingress points to becoming a seller on Amazon."
                details="This project was informed by foundational user research and iterative evaluative testing during the design. The site is built on a proprietary drag-and-drop CMS called 'LEGO.' While I cannot disclose the specific metrics, I am happy to report that the conversion rate we achieved was triple the benchmark."
                contributions={[
                  "Competitive analysis",
                  "Content strategy & copywriting",
                  "Product requirements",
                  "Backlog management",
                  "Scrum master",
                  "Content entry via CMS",
                  "Quality assurance testing",
                ]}
                logoSrc="/lovable-uploads/fcdc8d21-8816-48fb-ac54-3140bf151296.png"
                logoAlt="Amazon logo"
                soundEnabled={caseStudySoundEnabled}
                cardIndex={2}
              />

              <CaseStudyCard
                title="PIVOTAL"
                tag="Proprietary"
                client="Michelle Kerr, VP of Marketing"
                description="I led this project which expanded on the core brand assets (logos, color, and type) to create a comprehensive visual design system."
                details="Pivotal was born from a grab bag of EMC and VMware acquisitions including Cetas, Cloud Foundry, GemFire, GreenPlum, SpringSource, and Pivotal Labs. The company was spun out of EMC/VMware with a $105 million investment from GE. The project included a corporate website, a huge collection of icons and illustrations, plus guidelines for creating custom marketecture diagrams that are essential to technical sales."
                contributions={[
                  "Visual design system expansion",
                  "Corporate website design",
                  "Icon and illustration collection",
                  "Marketecture diagram guidelines",
                  "Brand asset coordination",
                  "Technical sales enablement materials",
                ]}
                logoSrc="/lovable-uploads/f09455ec-ba6d-44e8-bf98-5b6023cd43fd.png"
                logoAlt="Pivotal logo"
                soundEnabled={caseStudySoundEnabled}
                cardIndex={3}
              />

              <CaseStudyCard
                title="HP"
                tag="iOS & Android"
                client="Shawn Piper, Senior Experience Design Manager"
                description="This project overhauled the mobile app that controls modern HP printers and conceived how HP's new subscription business model would be communicated."
                details="A six-person team at Blink worked with more than 20 stakeholders at HP to research and design an app experience to serve three primary personas: Individual at home/work, Small business owners, and IT administrators. As a follow-up to the app redesign, Blink conceived how HP's new subscription business model would be communicated on its storefront website."
                contributions={[
                  "Value proposition clarity",
                  "Setup instructions design",
                  "Product commands interface",
                  "Content strategy for subscription model",
                  "Copywriting for concept website",
                  "eCommerce store consolidation strategy",
                ]}
                logoSrc="/lovable-uploads/5c60a0c9-273d-43a9-a4e6-226e8538a08c.png"
                logoAlt="HP logo"
                soundEnabled={caseStudySoundEnabled}
                cardIndex={4}
              />

              <CaseStudyCard
                title="NEW RELIC"
                tag="Prismic"
                client="Raf Alenda, Vice President - Online & Brand Marketing"
                description="New Relic was a long-standing client of Digital Telepathy. I got involved with several key initiatives during their growth phase, focusing on product launches, content strategy pivots, and campaign optimization."
                details="I helped with several key initiatives during their growth phase, focusing on product launches, content strategy pivots, and campaign optimization."
                contributions={[
                  "Product launch: Synthetics",
                  "Pivot to enterprise content strategy - Solutions by Industry",
                  "Pivot to enterprise content strategy - Solutions by Use Case",
                  "Landing page optimization for 'Data Nerd' campaign",
                  "Nurture program built on in-product events (using Intercom)",
                  "FutureStack 2014, 2015",
                ]}
                logoSrc="/lovable-uploads/6cbd7f55-af1e-4682-aaf1-58ae638c0c99.png"
                logoAlt="New Relic logo"
                soundEnabled={caseStudySoundEnabled}
                cardIndex={5}
              />
            </div>

            {/* Testimonials */}
            <div className="mt-16 border-t-2 border-foreground pt-10 md:mt-20">
              <div className="mb-8 max-w-3xl">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground mb-4">KIND WORDS FROM GREAT HUMANS</h3>
                <p className="text-xl text-muted-foreground">
                  <em>"Let strangers tell your story. It sounds better that way."</em> — ChatGPT
                </p>
              </div>
              <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                <div className="flex flex-col border-t border-foreground/20 pt-6">
                  <blockquote className="flex-1 border-l-2 border-primary pl-5 text-base leading-relaxed text-muted-foreground mb-5">
                    "Brent brings a great mix of strategy and execution to our company's account. Like most fast-moving
                    start-ups, we juggle needing great content along with 'big picture' thinking. Brent consistently
                    manages the day-to-day while continuing to bring new, fresh ideas to our marketing strategy."
                  </blockquote>
                  <div className="pl-5">
                    <p className="font-bold text-foreground">Elyse Phillips</p>
                    <p className="text-sm text-muted-foreground">VP of Marketing, Elastic</p>
                  </div>
                </div>

                <div className="flex flex-col border-t border-foreground/20 pt-6">
                  <blockquote className="flex-1 border-l-2 border-primary pl-5 text-base leading-relaxed text-muted-foreground mb-5">
                    "Brent Summers is one of the smartest people I have ever had the pleasure to collaborate with. His
                    attention to detail and care for the end user comes through in everything he does. Brent and his
                    team helped us create a beautiful Web experience that eclipsed the previous site in every facet.
                    From design to conversion, it was a revelation."
                  </blockquote>
                  <div className="pl-5">
                    <p className="font-bold text-foreground">Michael Weir</p>
                    <p className="text-sm text-muted-foreground">Sr. Director of Marketing, Pivotal</p>
                  </div>
                </div>

                <div className="flex flex-col border-t border-foreground/20 pt-6">
                  <blockquote className="flex-1 border-l-2 border-primary pl-5 text-base leading-relaxed text-muted-foreground mb-5">
                    "Brent is hands down the best manager I've had. He takes the time to understand you as a person so
                    he can advocate for your growth in a way that aligns with company goals. He shares his expertise
                    while being open to new ways of doing things. He's detail and process-orientated but leaves room for
                    creativity. He's an excellent mentor, collaborator, and leader. My confidence as a marketer has
                    grown 10x since he stepped in to lead the team."
                  </blockquote>
                  <div className="pl-5">
                    <p className="font-bold text-foreground">Taylor Odgers</p>
                    <p className="text-sm text-muted-foreground">Marketing Lead, Metalab</p>
                  </div>
                </div>

                <div className="flex flex-col border-t border-foreground/20 pt-6">
                  <blockquote className="flex-1 border-l-2 border-primary pl-5 text-base leading-relaxed text-muted-foreground mb-5">
                    "I had the immense good fortune to report to Brent on the marketing team at Blink UX. Though we have
                    both moved on to other organizations, I am lucky to continue to call on him for counsel and
                    mentorship. Brent is strategic, ambitious, and smart. He brings a degree of rigor and grit to his
                    work that I am constantly trying to emulate. In addition to the high quality of the work he produces
                    directly, he is a champion of true collaboration and professional growth. When I reported to Brent,
                    I felt empowered to do my most bold and creative work, confident that he had my back in ways big and
                    small. Any team would be lucky to have him."
                  </blockquote>
                  <div className="pl-5">
                    <p className="font-bold text-foreground">Sara Keats</p>
                    <p className="text-sm text-muted-foreground">Marketing Manager, Blink</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" aria-labelledby="about-heading" className="border-y-2 border-foreground/20 bg-muted/20 py-12 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="mb-8 grid gap-6 border-b-2 border-foreground pb-8 md:grid-cols-[1fr_1.2fr] md:items-end">
              <h2 id="about-heading" className="text-4xl font-black leading-none tracking-[-0.05em] text-foreground sm:text-5xl lg:text-6xl">ABOUT ME</h2>
              <div className="border-l-4 border-primary pl-5">
                <p className="max-w-md text-xl font-bold leading-snug tracking-tight text-foreground sm:text-2xl">
                  Where Marketing Strategy Meets AI Innovation
                </p>
              </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[0.7fr_1.6fr] lg:gap-10">
              <div className="border-2 border-foreground bg-primary p-5 text-primary-foreground sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                  <Icon name="lightning" size={20} className="text-primary-foreground" aria-hidden="true" />
                  <h3 className="text-lg font-black tracking-tight">Core Skills</h3>
                </div>
                <div className="grid gap-0">
                  {["Strategic Marketing Leadership", "Human-Centered Design", "AI & Technology Strategy"].map(
                    (skill, index) => (
                      <span
                        key={index}
                        className="border-t border-foreground/30 py-4 text-base font-bold leading-snug"
                      >
                        {skill}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="min-w-0 border-2 border-foreground bg-card p-5 sm:p-8">
                <div className="mb-6 flex items-center gap-3 border-b-2 border-foreground/20 pb-5">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-accent" />
                  <h3 className="text-2xl font-black tracking-tight">My Story</h3>
                </div>
                <div className="max-w-[58ch] space-y-8 text-base leading-relaxed sm:text-lg">
                  <div>
                    <p>
                      I drive measurable business impact through AI adoption and innovative go-to-market strategies.
                      Currently leading AI Platforms & GTM Innovation at Qualcomm Technologies, I've pioneered
                      enterprise-wide generative AI adoption achieving 8.6x ROI and built ABM programs influencing
                      billions in pipeline.
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-4 border-t border-foreground/20 pt-6 text-xl font-bold leading-snug tracking-tight text-foreground">
                      How a fan-first mindset shaped my career
                    </h4>
                    <p>
                      My career shifted into high gear when I joined NASCAR in 2004. I started as a call center agent
                      and was quickly promoted to trainer. Within two years, I moved into the IT organization as a
                      Business Analyst where I defined the requirements for projects that improved the fan experience.
                      Two of my significant projects include the implementation of print-at-home ticketing (2007) and
                      new websites for 13 race tracks (2010). These early experiences sparked my passion for user
                      experience, technology, and marketing — shaping my career ever since.
                    </p>
                  </div>

                  {!showFullStory && (
                    <div className="border-t border-foreground/20 pt-6">
                      <button
                        type="button"
                        aria-expanded={showFullStory}
                        onClick={() => setShowFullStory(true)}
                        className="w-full border-2 border-foreground bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-neo-sm transition-colors hover:bg-foreground hover:text-background motion-safe:transition-transform motion-safe:hover:translate-x-0.5 motion-safe:hover:translate-y-0.5 sm:w-auto"
                      >
                        Read More
                      </button>
                    </div>
                  )}

                  {showFullStory && (
                    <>
                      <div>
                        <h4 className="mb-4 border-t border-foreground/20 pt-6 text-xl font-bold leading-snug tracking-tight text-foreground">
                          The proving ground that sharpened my leadership
                        </h4>
                        <p className="mb-4">
                          Next, I moved agency-side where I learned to pitch big ideas, lead large quality-obsessed
                          teams, and expand into new markets.
                        </p>
                        <ul className="space-y-5 list-disc pl-5 text-base marker:text-accent">
                          <li>
                            <strong>At Digitaria,</strong> I was the Executive Producer on the Qualcomm account where I
                            had 5 direct reports plus a dynamic project team that sometimes scaled to 40 contributing
                            resources. My team delivered several high-stakes projects that made Qualcomm an early
                            adopter of cloud-computing and responsive design.
                          </li>
                          <li>
                            <strong>At Digital Telepathy,</strong> I pivoted away from providing client services to
                            marketing leadership. Our GTM strategy included the incubation — and eventual sale — of
                            digital products (Slide Deck, Hello Bar, and Filament), and inbound marketing driven
                            primarily by our blog which was recognized by{" "}
                            <ExternalLink
                              href="https://designers.hubspot.com/blog/11-of-the-most-influential-ux-blogs-you-need-to-follow"
                              variant="primary"
                              className="!inline !min-h-0 !min-w-0 text-foreground hover:text-accent underline underline-offset-4"
                            >
                              HubSpot
                            </ExternalLink>{" "}
                            for its influence on the industry.
                          </li>
                          <li>
                            <strong>At Blink,</strong> I opened and scaled a studio in San Diego — winning our first few
                            clients and growing the team from 3 employees to 12. After stabilizing the new office, I
                            overhauled our Engineering practice to reach profitability and led a rebrand project
                            following the acquisition of Tectonic. Our account-based GTM strategy leveraged our
                            beautiful studio to build relationships with local leaders from HP, Qualcomm, ServiceNow,
                            and more by{" "}
                            <ExternalLink
                              href="https://www.youtube.com/watch?v=UEKVb_ZNGk8&list=PL9g8_WUUTpAnAAybzhb8Tx0gD5ZfoiFaI"
                              variant="primary"
                              className="!inline !min-h-0 !min-w-0 text-foreground hover:text-accent underline underline-offset-4"
                            >
                              hosting meetups
                            </ExternalLink>
                            , workshops, and the occasional party.
                          </li>
                          <li>
                            <strong>At Metalab,</strong> I led the in-house team of three responsible for marketing
                            strategy and sales enablement. In collaboration with freelancers another agency, we designed
                            and executed a content strategy that delivered 3 marquee case studies and 20+ sales
                            enablement decks — ultimately leading to $3.8M in influenced revenue, a 5.5x ROI.
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="mb-4 border-t border-foreground/20 pt-6 text-xl font-bold leading-snug tracking-tight text-foreground">
                          The opportunity to drive outsized impact in an enterprise
                        </h4>
                        <p className="mb-4">
                          I joined Qualcomm Technologies to build an ABM program. In pursuit of that goal, I became an
                          early champion for Generative AI. Now, I am the Global Lead for AI Platforms & GTM Innovation.
                          Some of my key achievements include:
                        </p>
                        <ul className="space-y-3 list-disc pl-5 text-base marker:text-accent">
                          <li>
                            Established and scaled an award-winning ABM program that influences billions in annual
                            pipeline across several business units.
                          </li>
                          <li>
                            Built and successfully transitioned commercial channel marketing to dedicated teams,
                            onboarding more than a dozen partners worldwide.
                          </li>
                          <li>
                            Pioneered enterprise-wide Generative AI adoption across marketing functions, achieving 8.6x
                            ROI based purely on time savings.
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="mb-4 border-t border-foreground/20 pt-6 text-xl font-bold leading-snug tracking-tight text-foreground">My unique blend of leadership</h4>
                        <p className="mb-4">
                          My leadership approach bridges the gap between visionary strategy and tactical execution.
                        </p>
                        <ul className="mb-4 space-y-3 list-disc pl-5 text-base marker:text-accent">
                          <li>
                            <strong>I start with empathy.</strong> Understanding users, customers, and teammates is fuel
                            for innovation.
                          </li>
                          <li>
                            <strong>I make transformation tangible.</strong> Big bets only matter when they land in the
                            real world.
                          </li>
                          <li>
                            <strong>I let data guide me.</strong> Gut instincts spark ideas, but evidence earns
                            decisions (and investment).
                          </li>
                          <li>
                            <strong>I break silos.</strong> Collaboration isn't optional; it's a force-multiplier.
                          </li>
                          <li>
                            <strong>I play the long game.</strong> Balancing today's wins with tomorrow's advantage.
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="mb-4 border-t border-foreground/20 pt-6 text-xl font-bold leading-snug tracking-tight text-foreground">Beyond the day job</h4>
                        <p>
                          In October 2025, I accepted UC San Diego's invitation to become{" "}
                          <Link
                            to="/designer-in-residence"
                            className="!inline !min-h-0 !min-w-0 font-semibold text-foreground hover:text-accent underline underline-offset-4"
                          >
                            Designer-in-Residence
                          </Link>
                          . As a member of this industry affiliate program, I will mentor students, co-lead design
                          programs, and connect academic research back to enterprise challenges.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <HomeOrnament variant={1} />

        {/* Writing Section */}
        <section id="writing" tabIndex={-1} aria-label="Thought leadership" className="border-y-2 border-foreground/20 bg-background py-16 scroll-mt-6 focus:outline-none sm:py-20">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-10 grid gap-6 border-b-2 border-foreground pb-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
              <h2 className="text-4xl font-black leading-[0.95] tracking-tight text-foreground sm:text-5xl lg:text-6xl">THOUGHT LEADERSHIP<span aria-hidden="true" className="text-accent">.</span></h2>
              <p className="text-lg leading-relaxed text-foreground/80">
                I believe that{" "}
                <Link to="/speaking" className="!inline !min-h-0 !min-w-0 text-primary-text hover:text-accent underline font-semibold">
                  thought leadership is an act of generosity
                </Link>
                . Here is a collection of frameworks, playbooks, and other pieces of wisdom that I've shared thanks to
                the awesome power of the Internet.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <a
                href="https://www.cionews.com/post/qualcomm-enterprise-ai-strategy-oversight-brent-summers"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col items-stretch border-2 border-foreground bg-card p-5 transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus-ring focus-visible:ring-offset-4 motion-safe:transition-transform shadow-neo-hover-sm motion-safe:hover:-translate-y-1 sm:p-6"
              >
                <span className="inline-flex self-start bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold mb-5">
                  AI Strategy
                </span>
                <h3 className="text-xl font-black leading-snug tracking-tight mb-4">
                  Why Qualcomm's Playbook For AI Starts With Intention—And Ends With A Human
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  From brand voice guardrails to security-first agent design, my approach offers a blueprint for
                  automating AI tasks with intention in marketing organizations.
                </p>
                <span className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-foreground/20 pt-4 text-sm font-bold text-foreground group-hover:text-primary-text">Read More <span aria-hidden="true">↗</span></span>
              </a>

              <a
                href="https://contentstrategy.substack.com/p/my-favorite-content-strategy-frameworks"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col items-stretch border-2 border-foreground bg-card p-5 transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus-ring focus-visible:ring-offset-4 motion-safe:transition-transform shadow-neo-hover-sm motion-safe:hover:-translate-y-1 sm:p-6"
              >
                <span className="inline-flex self-start bg-accent text-accent-foreground px-3 py-1 text-sm font-semibold mb-5">
                  Content Strategy
                </span>
                <h3 className="text-xl font-black leading-snug tracking-tight mb-4">My Favorite Content Strategy Frameworks for Website Projects</h3>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  Clarify goals, make editorial decisions, and set priorities with these simple frameworks.
                </p>
                <span className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-foreground/20 pt-4 text-sm font-bold text-foreground group-hover:text-primary-text">Read More <span aria-hidden="true">↗</span></span>
              </a>

              <a
                href="https://blinkux.com/ideas/evidence-driven-design-supports-innovation"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col md:col-span-2 lg:col-span-1 items-stretch border-2 border-foreground bg-card p-5 transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus-ring focus-visible:ring-offset-4 motion-safe:transition-transform shadow-neo-hover-sm motion-safe:hover:-translate-y-1 sm:p-6"
              >
                <span className="inline-flex self-start bg-secondary text-secondary-foreground px-3 py-1 text-sm font-semibold mb-5">
                  Innovation
                </span>
                <h3 className="text-xl font-black leading-snug tracking-tight mb-4">How Evidence-driven Design Supports Innovation</h3>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  I led marketing at Blink UX for three years. This is a story that explains the design philosophy used
                  to create product for NASA, Amazon, Microsoft , and other notable clients.
                </p>
                <span className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-foreground/20 pt-4 text-sm font-bold text-foreground group-hover:text-primary-text">Read More <span aria-hidden="true">↗</span></span>
              </a>
            </div>

            {/* Slot Machine Carousel */}
            <div className="mt-12">
              {/* Performance-optimized slot machine */}
              <SlotMachine />
            </div>
          </div>
        </section>

        <HomeOrnament variant={2} />

      </div>
    </div>
  );
}

// Scroll restoration component
function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/archive" element={<SpeakingMediaPage />} />
            <Route path="/insights" element={<Navigate to="/archive" replace />} />
            <Route path="/speaking" element={<Navigate to="/archive" replace />} />
            <Route path="/speaking-media" element={<Navigate to="/archive" replace />} />
            <Route path="/design-case-studies" element={<DesignCaseStudiesPage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/designer-in-residence" element={<DesignerInResidencePage />} />
            <Route path="/career" element={<CareerTimelinePage />} />
            <Route path="/vibes" element={<VibesPage />} />
            <Route path="/home-v2" element={<HomeV2Page />} />
            <Route path="/v2" element={<V2HomePage />} />
            <Route path="/v2/work" element={<V2WorkPage />} />
            <Route path="/v2/ideas" element={<V2IdeasPage />} />
            <Route path="/v2/speaking" element={<V2SpeakingPage />} />
            <Route path="/v2/about" element={<V2AboutPage />} />
            <Route path="/v2/contact" element={<V2ContactPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
