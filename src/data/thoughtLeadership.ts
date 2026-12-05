/**
 * Thought Leadership Archive Data
 *
 * INSTRUCTIONS FOR UPDATING:
 * 1. Fill in all date fields marked with "TODO: ADD DATE"
 * 2. Dates should be in YYYY-MM-DD format (e.g., "2025-01-15")
 * 3. If exact date unknown, use first of month (YYYY-MM-01)
 * 4. To add new content, copy an existing item and modify
 * 5. The feed will auto-sort by date (newest first)
 */

import sportBeachImage from '../assets/Cannes_2026_-_Sport_Beach_-_Brent_Summers.png.asset.json';
import humansOfAIImage from '../assets/Humans_of_AI.png.asset.json';
import adobePodcastImage from '../assets/Adobe_Podcast_2026_-_Brent_Summers.png.asset.json';
import adobeSkillExchangeImage from '../assets/Adobe_Skill_Exchange_2025.png.asset.json';
import linkedInForSalesImage from '../assets/LinkedIn_for_Sales_Brent_Summers_v2.png.asset.json';
import ipsosCannesImage from '../assets/Ipsos_at_Cannes_2026.png.asset.json';
import theDrumJudgeImage from '../assets/The_Drum_Judge_of_the_Day_2026_-_Brent_Summers.avif.asset.json';
import digitalDesignDayImage from '../assets/digital_design_day.jpeg.asset.json';

export type ContentType = "presentation" | "podcast" | "panel" | "interview" | "article" | "writing";

export const ARCHIVE_TOPICS = ["Enterprise AI", "User Experience", "Go-to-Market", "Inclusion"] as const;
export type ArchiveTopic = (typeof ARCHIVE_TOPICS)[number];
export type ArchiveTopicFilter = ArchiveTopic | "all";

export interface ThoughtLeadershipItem {
  id: string; // Unique identifier (lowercase, hyphenated)
  type: ContentType;
  title: string;
  date: string; // YYYY-MM-DD format for sorting

  // Common fields
  venue?: string | string[]; // For presentations/panels: "ANA Conference" or ["SDXD", "Convey UX"]
  publication?: string; // For articles: "CIO News", "SmartSuite"

  // Optional fields
  description?: string; // Short description if needed
  quote?: string; // For articles - pull quote from the piece
  url?: string; // External link (article, video, audio)
  videoUrl?: string; // For presentations with video
  imageUrl?: string; // Optional image for card
  ctaLabel?: string; // Optional override for the call-to-action button text
  hideComingSoon?: boolean; // Suppress "Coming Soon" tag for future-dated items

  // Metadata
  archiveTopic?: ArchiveTopic; // Primary topic; omitted only while awaiting editorial classification
  topics?: string[]; // Detailed tags retained for search and existing topic links
  featured?: boolean; // Set true for 2-3 most important items
  ghostWritten?: boolean; // Set true for ghost-written content
}

export const thoughtLeadershipData: ThoughtLeadershipItem[] = [
  // ==========================================
  // PRESENTATIONS
  // ==========================================
  {
    id: "digital-design-day-qualcomm-2026",
    archiveTopic: "User Experience",
    type: "presentation",
    title: "Digital Design Day presented by Qualcomm and UCSD Design Lab",
    date: "2026-09-18",
    venue: "Qualcomm (San Diego)",
    description: "Host",
    url: "https://sddesignweek.org/programs/digital-design-day-at-qualcomm/",
    imageUrl: digitalDesignDayImage.url,
    ctaLabel: "View Program",
    topics: ["Design", "UX", "Design Week"],
  },
  {
    id: "adobe-skill-exchange-2026",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "Ingredients, Instructions, Equipment: Defining Gen AI Use Cases That Are Ready To Build",
    date: "2026-08-13",
    venue: "Adobe (Virtual)",
    url: "https://experienceleague.adobe.com/en/on-demand-events/gen-ai-use-cases-ready-to-build",
    imageUrl: adobeSkillExchangeImage.url,
    ctaLabel: "Watch Video",
    topics: ["AI", "Enterprise"],
  },
  {
    id: "b2b-forum-boston-2026",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "From Experiments to Infrastructure: How Qualcomm Technologies Built an AI-Powered Marketing Org",
    date: "2026-11-01",
    venue: "B2B Forum (Boston)",
    imageUrl: "/lovable-uploads/b2b-forum-2026.jpg",
    topics: ["Marketing"],
  },
  {
    id: "out-equal",
    archiveTopic: "Inclusion",
    type: "presentation",
    title: "Interrupting Microaggressions with Workplace Intervention",
    date: "2022-11-01", // TODO: Provide more specific date if available
    venue: "Out & Equal (Las Vegas)",
    imageUrl: "/lovable-uploads/outequal.jpeg",
    topics: ["LGBT"],
  },
  {
    id: "convey-ux-podcast-2020",
    archiveTopic: "User Experience",
    type: "podcast",
    title: "Balancing Quantitative and Qualitative Perspectives in UX Strategy",
    date: "2020-03-03",
    venue: "Convey UX (Seattle)",
    videoUrl: "https://slideslive.com/38925088/balancing-quantitative-and-qualitative-perspectives-in-ux-strategy",
    imageUrl: "/lovable-uploads/ux-insights-podcast.webp",
    topics: ["UX", "Strategy"],
  },
  {
    id: "ana-abm-2025",
    archiveTopic: "Go-to-Market",
    type: "presentation",
    title: "Future-Proofing Your ABM Strategy",
    date: "2025-12-10",
    venue: "ANA (Virtual)",
    imageUrl: "/lovable-uploads/future-proof-abm.jpg",
    topics: ["ABM", "AI"],
  },
  {
    id: "ana-2025",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "Next-Generation Marketing: How AI is Used at Qualcomm Technologies",
    date: "2025-09-11",
    venue: "ANA (Los Angeles)",
    imageUrl: "/lovable-uploads/ana-la.jpeg",
    topics: ["AI", "Marketing"],
  },
  {
    id: "ai-champions-playbook-2025",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "The AI Champion's Playbook",
    date: "2025-11-04",
    venue: "AI Leaders Forum (SF)",
    videoUrl: "https://www.youtube.com/watch?v=Y8RHToB_Rtc",
    imageUrl: "/lovable-uploads/ailf-sf.png",
    topics: ["AI", "Leadership"],
  },
  {
    id: "sdxd-enterprise-ai-2025",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "On Enterprise Generative AI Adoption",
    date: "2025-05-21",
    venue: "SDXD (San Diego)",
    imageUrl: "/lovable-uploads/sdxd-lightning.avif",
    topics: ["AI", "Enterprise"],
  },
  {
    id: "webit-2025",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "Beyond buzzwords: Real AI, real marketing, real results",
    date: "2025-06-26",
    venue: "Webit (Sofia)",
    videoUrl: "https://www.youtube.com/watch?v=eEbuoK5DS30",
    imageUrl: "/lovable-uploads/webit-2025.jpg",
    topics: ["AI", "Marketing"],
  },
  {
    id: "happier-humans-2025",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "Happier Humans, Better Business",
    date: "2025-06-01",
    venue: ["AI Leaders Forum (NYC)", "San Diego Design Week"],
    videoUrl: "https://youtu.be/ApLKfzjaN3Y",
    imageUrl: "/lovable-uploads/happier-humans.png",
    topics: ["AI", "UX", "Business"],
    featured: true, // Mark as featured if you want it prominently displayed
  },
  {
    id: "five-tips-ai-marketing-2025",
    archiveTopic: "Enterprise AI",
    type: "presentation",
    title: "Five Tips to Avoid Generative AI Buyer's Remorse",
    date: "2025-04-23",
    venue: "AI x Marketing Summit (SF)",
    videoUrl: "https://youtu.be/d3A-gHkwiBE?si=ecXBZYUpq_StpVs2&t=1",
    imageUrl: "/lovable-uploads/buyers-remorse.png",
    topics: ["AI", "Marketing"],
  },
  {
    id: "use-science-copy-2020",
    archiveTopic: "User Experience",
    type: "presentation",
    title: "Use Science to Write Better Copy",
    date: "2020-01-01", // TODO: Provide more specific date if available
    venue: "Product-Led Growth Conference (Virtual)",
    videoUrl: "https://www.youtube.com/watch?v=GRdx9R2B7iQ&t=1s",
    imageUrl: "/lovable-uploads/use-science.png",
    topics: ["UX", "Content"],
  },
  {
    id: "ux-flywheel-2020",
    archiveTopic: "User Experience",
    type: "presentation",
    title: "The UX Flywheel",
    date: "2020-01-01", // TODO: Provide more specific date if available
    venue: [
      "Convey UX (Seattle)",
      "MarcomCentral User Conference (San Diego)",
      "Masters of Marketing (Virtual)",
      "San Diego Digital Designers",
    ],
    videoUrl: "https://youtu.be/UYApYNEnaMM?si=v3IsSc6R50rZeVlp",
    imageUrl: "/lovable-uploads/ux-flywheel-content.png",
    topics: ["UX", "Strategy"],
  },
  {
    id: "frameworks-free-tools-2020",
    archiveTopic: "User Experience",
    type: "presentation",
    title: "Frameworks and Free Tools to Improve Your UX Writing",
    date: "2020-01-01", // TODO: Provide more specific date if available
    venue: "Bolder Design (Virtual)",
    imageUrl: "/lovable-uploads/frameworks.webp",
    topics: ["UX", "Content"],
  },

  // ==========================================
  // PODCASTS
  // ==========================================
  // ==========================================
  // PANELS
  // ==========================================
  {
    id: "design-at-large-spring-2026",
    archiveTopic: "Enterprise AI",
    type: "panel",
    title: "Designing AI: Shaping Human-Centered Futures",
    date: "2026-04-26",
    venue: "UC San Diego",
    description: "Moderator",
    url: "https://designlab.ucsd.edu/education/design-at-large/index.html",
    imageUrl: "/lovable-uploads/design-at-large-spring-2026.jpeg",
    hideComingSoon: true,
    topics: ["AI", "Design"],
  },
  {
    id: "ai-create-2025",
    archiveTopic: "Enterprise AI",
    type: "panel",
    title: "How AI is Shaping Creative Futures",
    date: "2025-09-07",
    venue: "AI Create (San Diego)",
    imageUrl: "/lovable-uploads/ai-create.jpeg",
    topics: ["AI", "Design"],
    featured: true,
  },
  {
    id: "ipsos-cannes-2026",
    archiveTopic: "Enterprise AI",
    type: "panel",
    title: "Moving Beyond the AI Hype",
    date: "2026-06-01",
    venue: "Ipsos (Cannes)",
    videoUrl: "https://www.youtube.com/watch?v=9dduozYCTSw",
    imageUrl: ipsosCannesImage.url,
    hideComingSoon: true,
    topics: ["AI"],
  },
  {
    id: "6sense-breakthrough-2025",
    archiveTopic: "Go-to-Market",
    type: "panel",
    title: "Tangy Twists and Pipeline Wins: Expert Insights with a Sour Kick",
    date: "2025-11-12",
    venue: "Breakthrough (Las Vegas)",
    topics: ["Marketing"],
    videoUrl: "https://fast.wistia.net/embed/iframe/t8xiz5vncz?autoPlay=1",
    imageUrl: "/lovable-uploads/breakthrough-tangy-twists.png",
  },
  {
    id: "power-of-brand-2025",
    archiveTopic: "User Experience",
    type: "panel",
    title: "The Power of Brand",
    date: "2025-09-19",
    venue: "Qualcomm (San Diego)",
    description: "Moderator",
    imageUrl: "/lovable-uploads/power-brand.jpeg",
    topics: ["Design", "Branding"],
  },
  {
    id: "uci-design-ethics-2022",
    archiveTopic: "User Experience",
    type: "panel",
    title: "UC Irvine presents Exploring Design & Ethics",
    date: "2022-01-01", // TODO: Provide more specific date if available
    venue: "Good Cause (Virtual)",
    description: "Moderator",
    topics: ["Design", "Ethics"],
  },
  {
    id: "dfa-design-ambassadors",
    archiveTopic: "User Experience",
    type: "panel",
    title: "Design Ambassadors Summit",
    date: "2023-11-11",
    venue: "Urban Discovery Academy (San Diego)",
    imageUrl: "/lovable-uploads/design-summit.jpeg",
    topics: ["Design", "Enterprise"],
    featured: true,
  },
  {
    id: "data-privacy-ai-2020",
    archiveTopic: "User Experience",
    type: "panel",
    title: "Exploring Data Privacy & Artificial Intelligence in UX",
    date: "2020-01-01", // TODO: Provide more specific date if available
    venue: "SDXD (San Diego)",
    description: "Moderator",
    imageUrl: "/lovable-uploads/data-privacy.avif",
    topics: ["UX", "AI", "Privacy"],
  },
  {
    id: "strategic-interviews-2019",
    archiveTopic: "User Experience",
    type: "panel",
    title: "Strategic Interviews: The Hiring Manager's Perspective",
    date: "2019-01-01", // TODO: Provide more specific date if available
    venue: "SDXD (San Diego)",
    imageUrl: "/lovable-uploads/strategic-interviews.avif",
    topics: ["UX", "Hiring"],
  },
  {
    id: "how-to-get-hired-2015",
    archiveTopic: "User Experience",
    type: "panel",
    title: "How to Get Hired for a UX Design Role",
    date: "2015-01-01", // TODO: Provide more specific date if available
    venue: "UC San Diego",
    description: "Moderator",
    imageUrl: "/lovable-uploads/uxsd.png",
    topics: ["UX", "Career"],
  },

  // ==========================================
  // ARTICLES / MEDIA FEATURES
  // ==========================================
  {
    id: "the-drum-judge-of-the-day-2026",
    archiveTopic: "Go-to-Market",
    type: "interview",
    title: "AI shouldn’t erase productive friction",
    date: "2026-10-16",
    publication: "The Drum",
    url: "https://www.thedrum.com/news/judge-of-the-day-brent-summers-says-ai-shouldn-t-erase-productive-friction",
    imageUrl: theDrumJudgeImage.url,
    topics: ["AI", "Marketing"],
  },
  {
    id: "sport-beach-sam-chotiner-2026",
    archiveTopic: "Enterprise AI",
    type: "interview",
    title: "Brent Summers interviewed by Sam Chotiner",
    date: "2026-06-26",
    publication: "Sport Beach (Cannes)",
    url: "https://www.youtube.com/watch?v=fIlAhPaO9EI",
    imageUrl: sportBeachImage.url,
    ctaLabel: "Watch Video",
    topics: ["AI", "Marketing"],
  },
  {
    id: "humans-of-ai-brent-summers-2026",
    archiveTopic: "Enterprise AI",
    type: "podcast",
    title: "From magic to muscle: Qualcomm's Brent Summers on driving enterprise AI transformation",
    date: "2026-07-01",
    publication: "Humans of AI",
    quote: "AI has more value when it's designed into a workflow as opposed to simply bolted on top.",
    url: "https://www.youtube.com/watch?v=Dvan146syOM",
    imageUrl: humansOfAIImage.url,
    ctaLabel: "Watch Video",
    topics: ["AI", "Leadership"],
  },
  {
    id: "adobe-thinking-with-ai-ep5-2026",
    archiveTopic: "Enterprise AI",
    type: "podcast",
    title: "From Idea to Adoption: Where AI Gets Real",
    date: "2026-04-26",
    publication: "Adobe",
    url: "https://experienceleague.adobe.com/en/perspectives/thinking-with-ai-the-podcast?video=4",
    imageUrl: adobePodcastImage.url,
    ctaLabel: "Watch Episode",
    topics: ["AI", "Adoption"],
  },
  {
    id: "cio-ai-literacy-2026",
    archiveTopic: "Enterprise AI",
    type: "article",
    title: "Building AI literacy in the workplace",
    date: "2026-05-01",
    publication: "CIO (Sponsored)",
    quote: "AI literacy is about creating an awareness and understanding of AI: its capabilities, what it can do for us, and our responsibilities when using it.",
    url: "https://modernworkplace.cio.com/empowered-workforce/building-ai-literacy-in-the-workplace/",
    topics: ["AI", "Leadership"],
  },
  {
    id: "linkedin-sales-revenue-org-2026",
    archiveTopic: "Go-to-Market",
    type: "article",
    title: "What's going to separate a revenue organization that wins in the next few years from the ones that don't?",
    date: "2026-07-17",
    publication: "LinkedIn for Sales (Cannes)",
    url: "https://www.linkedin.com/posts/whats-going-to-separate-a-revenue-organization-ugcPost-7483898308395094016-3gUC/",
    imageUrl: linkedInForSalesImage.url,
    topics: ["AI", "GTM"],
  },
  {
    id: "userled-ai-abm-2026",
    archiveTopic: "Go-to-Market",
    type: "interview",
    title: "Data, Judgment and Direction — What Drives AI and ABM Success at Enterprise Scale",
    date: "2026-04-01",
    publication: "UserLed (Virtual)",
    url: "https://www.youtube.com/watch?v=1rbEfzecgAg",
    imageUrl: "/lovable-uploads/userled-ai-abm-2026.png",
    ctaLabel: "Watch Video",
    topics: ["AI", "ABM"],
  },
  {
    id: "adobe-ai-sample-prompts-2026",
    archiveTopic: "Enterprise AI",
    type: "writing",
    title: "AI-powered marketing: Sample prompts you can use today",
    date: "2026-04-26",
    publication: "Adobe",
    quote: "AI can be your tireless assistant, analyst, or production team. It handles tedious, repetitive, and data-heavy tasks so you can focus on storytelling, relationship building, positioning, and innovative thinking.",
    url: "https://experienceleague.adobe.com/en/perspectives/ai-powered-marketing-sample-prompts-you-can-use-today",
    topics: ["AI", "Marketing"],
  },
  {
    id: "adobe-ai-powered-marketing-2026",
    archiveTopic: "Enterprise AI",
    type: "writing",
    title: "AI-powered marketing: Practical strategies you can use today",
    date: "2026-04-26",
    publication: "Adobe",
    quote: "AI is powering a once-in-a-generation transformation for how work gets done. It can handle the heavy lifting of data processing, pattern recognition, and repetitive tasks.",
    url: "https://experienceleague.adobe.com/en/perspectives/ai-powered-marketing-practical-strategies-you-can-use-today",
    topics: ["AI", "Marketing"],
  },
  {
    id: "forbes-writer-ai-leaders-forum",
    archiveTopic: "Enterprise AI",
    type: "article",
    title: "What Writer’s AI Leaders Forum Revealed About Enterprise AI",
    date: "2025-11-08",
    publication: "Forbes",
    quote:
      "After Summers conducted his initial Writer pilot, 100% of the users wanted to adopt the platform full-time. Today, 85% engage with Writer weekly, with 60% using it multiple times per week.",
    url: "https://www.forbes.com/sites/stevenwolfepereira/2025/11/08/what-writers-ai-leaders-forum-revealed-about-enterprise-ai/",
    topics: ["AI", "Leadership"],
    featured: true, // Mark as featured if you want it prominently displayed
  },
  {
    id: "cionews-qualcomm-ai-playbook",
    archiveTopic: "Enterprise AI",
    type: "article",
    title: "Why Qualcomm's Playbook For Scaling AI Starts With Intention -- And Ends With A Human",
    date: "2025-10-23",
    publication: "CIO News",
    quote:
      "We expect a human to verify the facts, citations, decisions—and the underlying strategy. Is it ethical? Does it adhere to our Responsible AI Principles and policies? That's the bar.",
    url: "https://www.cionews.com/post/qualcomm-enterprise-ai-strategy-oversight-brent-summers",
    topics: ["AI", "Leadership"],
    featured: true, // Mark as featured if you want it prominently displayed
  },
  {
    id: "smartsuite-edge-ai-sustainability",
    archiveTopic: "Enterprise AI",
    type: "article",
    title: "Why the next wave of AI opportunities isn't in the cloud, it's on the edge",
    date: "2025-05-20",
    publication: "SmartSuite",
    quote:
      "As someone committed to sustainability, I believe in the transformative potential of AI—but must also acknowledge the challenges it poses to a sustainable future.",
    url: "https://www.smartsuite.com/news/qualcomm-technologies-leads-edge-ai-sustainability-brent-summers",
    topics: ["AI", "Sustainability"],
    featured: false, // Mark as featured if you want it prominently displayed
  },
  {
    id: "cmswire-customer-centric",
    archiveTopic: "User Experience",
    type: "article",
    title: "Customer-Centric Companies Sweat the Details",
    date: "2016-03-17",
    publication: "CMS Wire",
    quote:
      "Customer's perceptions will change along the way as they become more familiar with your company's products and services. Every single touchpoint is a chance to delight or disappoint.",
    url: "https://www.cmswire.com/customer-experience/customer-centric-companies-sweat-the-details/",
    topics: ["UX", "Customer Experience"],
    featured: false, // Mark as featured if you want it prominently displayed
  },
  {
    id: "aidatapress-cloud-to-device",
    archiveTopic: "Enterprise AI",
    type: "article",
    title: "From Cloud to Device, Why AI Business Models Are Coming Down to Earth",
    date: "2025-10-23",
    publication: "AI Data Press",
    quote:
      "Whenever latency matters, the edge is usually the better choice. If the data is sensitive or you don't want it traveling through the cloud, the edge is the right place for it. That is where you can ensure not just security but true privacy.",
    url: "https://www.aidatapress.com/news/cloud-on-device-ai-edge-brent-summers-qualcomm-technologies",
    topics: ["AI", "Privacy", "Technology"],
    featured: false, // Mark as featured if you want it prominently displayed
  },
  {
    id: "uxmag-proto-personas",
    archiveTopic: "User Experience",
    type: "writing",
    title: "Revisiting Proto-Personas for Executive Alignment",
    date: "2014-07-10",
    publication: "UX Magazine",
    quote:
      "We use proto-personas as a way of gaining alignment among our project sponsors and striking the right balance of focus between organizational and user needs.",
    url: "https://uxmag.com/articles/revisiting-proto-personas-for-executive-alignment",
    topics: ["UX", "Strategy"],
    featured: false, // Mark as featured if you want it prominently displayed
  },
  {
    id: "olark-predictions",
    archiveTopic: "Go-to-Market",
    type: "writing",
    title: "3 Predictions for 2016: Technology Meets Customer Experience",
    date: "2016-01-05",
    publication: "Speak: A blog by Olark",
    quote:
      "By creating content  people actually want to engage with, brands increase their likelihood of reaching  more potential consumers on mainstream sites.",
    url: "https://blog.olark.com/3-predictions-for-2016-technology-meets-customer-experience",
    topics: ["Technology", "Marketing"],
    featured: false,
  },

  // ==========================================
  // WRITING (Bylined articles)
  // ==========================================
  {
    id: "onq-reduce-it-costs-2025",
    archiveTopic: "Enterprise AI",
    type: "writing",
    title: "Reduce IT costs and extend device lifespan with Snapdragon and Windows 11",
    date: "2025-04-10",
    publication: "ONQ Blog",
    url: "https://www.qualcomm.com/news/onq/2025/04/reduce-it-costs-and-extend-device-lifespan-with-snapdragon-and-windows-11",
    topics: ["Technology", "Enterprise"],
    featured: false,
    quote: "Snapdragon's power management and performance provide a seamless and reliable user experience, making it an excellent choice for most business users.",
  },
  {
    id: "onq-unleash-team-potential-2025",
    archiveTopic: "Enterprise AI",
    type: "writing",
    title: "Unleash your team's potential with enterprise AI software powered by Snapdragon processors",
    date: "2025-01-21",
    publication: "ONQ Blog",
    url: "https://www.qualcomm.com/news/onq/2025/01/unleash-your-teams-potential-with-enterprise-ai-software-powered-by-snapdragon-processors",
    topics: ["AI", "Enterprise"],
    featured: false,
    quote: "IDC predicts that 57 million AI PC units will be shipped this year alone, and by 2028, AI PCs will represent 92% of all PC shipments worldwide.",
  },
  {
    id: "onq-snapdragon-x-series-2025",
    archiveTopic: "Enterprise AI",
    type: "writing",
    title: "Snapdragon X Series: A new era for enterprise efficiency",
    date: "2025-01-02",
    publication: "ONQ Blog",
    url: "https://www.qualcomm.com/news/onq/2025/01/snapdragon-x-series-a-new-era-for-enterprise-efficiency",
    topics: ["Technology", "Enterprise"],
    featured: false,
    quote: "More than 30 Copilot+PCs powered by Snapdragon processors are available globally from top manufacturer including Dell, HP, Lenovo, and Surface.",
  },
  {
    id: "onq-green-difference-2023",
    archiveTopic: "Enterprise AI",
    type: "writing",
    title: "For PCs, one little part can make a green difference",
    date: "2023-05-18",
    publication: "ONQ Blog",
    url: "https://www.qualcomm.com/news/onq/2023/05/for-pcs-one-little-part-can-make-a-green-difference",
    topics: ["Sustainability", "Technology"],
    featured: false,
    ghostWritten: true,
    quote: "Did you know approximately 15% of the total carbon footprint of personal computers is generated during use-phase due to electricity consumption?",
  },
  {
    id: "usertesting-ux-investment-2015",
    archiveTopic: "User Experience",
    type: "writing",
    title: "Is User Experience worth the investment? [INFOGRAPHIC]",
    date: "2015-08-04",
    publication: "User Testing",
    url: "https://www.usertesting.com/blog/ux-investment-infographic",
    imageUrl: "/lovable-uploads/roi-ux-investment.jpg",
    topics: ["UX", "Business"],
    featured: false,
  },
  {
    id: "blink-evidence-driven-design-2018",
    archiveTopic: "User Experience",
    type: "writing",
    title: "How Evidence-driven Design Supports Innovation",
    date: "2018-01-02",
    publication: "Blink Blog",
    url: "https://blinkux.com/ideas/evidence-driven-design-supports-innovation",
    topics: ["UX", "Design"],
    featured: false,
    quote: "At Blink, we believe every interaction can be made meaningful if designed with a deep understanding of human behavior. The evidence we uncover through research drives our design process.",
  },
];

// Helper function to sort by date (newest first)
export const getSortedThoughtLeadership = () => {
  return [...thoughtLeadershipData].sort((a, b) => {
    // Items with TODO dates go to the end
    if (a.date.includes("TODO")) return 1;
    if (b.date.includes("TODO")) return -1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
};

// Helper function to filter by type
export const getThoughtLeadershipByType = (type: ContentType | "all") => {
  const sorted = getSortedThoughtLeadership();
  if (type === "all") return sorted;
  return sorted.filter((item) => item.type === type);
};

// Filter the archive by its single curated primary topic. Unclassified items remain in All.
export const filterThoughtLeadershipByArchiveTopic = (
  items: ThoughtLeadershipItem[],
  topic: ArchiveTopicFilter,
) => topic === "all" ? items : items.filter((item) => item.archiveTopic === topic);

export const getThoughtLeadershipByArchiveTopic = (topic: ArchiveTopicFilter) =>
  filterThoughtLeadershipByArchiveTopic(getSortedThoughtLeadership(), topic);

// Helper function to get featured items
export const getFeaturedThoughtLeadership = () => {
  return getSortedThoughtLeadership().filter((item) => item.featured);
};

// Helper function to get items by IDs
export const getThoughtLeadershipByIds = (ids: string[]) => {
  return ids.map((id) => thoughtLeadershipData.find((item) => item.id === id)).filter(Boolean) as ThoughtLeadershipItem[];
};

// Helper function to filter by topic
export const getThoughtLeadershipByTopic = (topic: string) => {
  const sorted = getSortedThoughtLeadership();
  const archiveTopic = ARCHIVE_TOPICS.find((t) => t.toLowerCase() === topic.toLowerCase());
  if (archiveTopic) return filterThoughtLeadershipByArchiveTopic(sorted, archiveTopic);
  return sorted.filter((item) => item.topics?.some((t) => t.toLowerCase() === topic.toLowerCase()));
};

// Helper function to group by year
export const getThoughtLeadershipByYear = () => {
  const sorted = getSortedThoughtLeadership();
  const grouped: Record<string, ThoughtLeadershipItem[]> = {};

  sorted.forEach((item) => {
    if (item.date.includes("TODO")) {
      if (!grouped["Pending"]) grouped["Pending"] = [];
      grouped["Pending"].push(item);
    } else {
      const year = item.date.substring(0, 4);
      if (!grouped[year]) grouped[year] = [];
      grouped[year].push(item);
    }
  });

  return grouped;
};
