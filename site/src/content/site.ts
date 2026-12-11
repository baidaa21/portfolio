/**
 * ALL SITE CONTENT LIVES HERE.
 * Anything marked PLACEHOLDER is sample text/data so the layout can be reviewed.
 * Replace it with real info. Later the admin panel will feed this same shape.
 */

export type Cover = {
  layout: "web" | "phone" | "dashboard" | "brand" | "social" | "flow";
  bg: string; // background of the cover
  ink: string; // main text colour on the cover
  accent: string; // one accent colour
  metric?: string; // big number shown on dashboard/social covers, e.g. "4.8x"
  metricLabel?: string; // e.g. "ROAS"
  nodes?: string[]; // labels for the "flow" layout (5 items)
};

export type Media = {
  src: string; // image or video path in /public
  caption?: string;
  video?: boolean;
  poster?: string; // video poster image
  scroll?: boolean; // tall full-page screenshot that scrolls on hover
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  kind: "real" | "exploration";
  type: string; // e.g. "Meta Ads"
  client: string;
  year: string;
  services: string[];
  timeline: string;
  tools: string[];
  liveUrl?: string;
  summary: string;
  body: string[];
  results?: { value: string; label: string }[];
  cover: Cover;
  image?: string; // real cover image in /public/work/... (overrides generated cover)
  gallery?: Media[]; // 2-column gallery, first item full width
  posts?: Media[]; // square social posts, 3 per row
  reels?: Media[]; // vertical videos
  featured?: boolean;
  theme?: "dark" | "light"; // panel colour on the work list, chosen to contrast with the cover
};

export const site = {
  url: "https://ubairjaved.com", // PLACEHOLDER: real domain
  fullName: "Ubair Javed",
  name: { outline: "UBAIR", solid: "JAVED" },
  role: "Social Media & Digital Marketing Strategist",
  intro:
    "I don't just manage social media. I build digital strategies that turn attention into opportunity and brands into experiences.",
  available: true,
  availableText: "Open to new collaborations",
  location: "Pakistan", // PLACEHOLDER: city
  timezone: "Asia/Karachi",
  email: "support@ubairjaved.com",
  whatsapp: "", // e.g. "923001234567"
  portrait: "/ubair-javed.png", // transparent cutout in /public
  yearsExperience: 5, // since 2021
  googleVerification: "", // Google Search Console "HTML tag" code, e.g. "abc123..." (only the content value)

  seo: {
    title: "Ubair Javed – Digital Marketing & Social Media Strategist",
    description:
      "Ubair Javed specializes in digital marketing, social media strategy, Meta & TikTok Ads, e-commerce, and AI automation.",
    keywords: [
      "Ubair Javed",
      "social media strategist",
      "digital marketing strategist",
      "Meta ads expert",
      "TikTok ads",
      "Shopify marketing",
      "Facebook monetization",
      "social media manager Pakistan",
      "AI automation marketing",
      "Meta ads lead generation",
      "Facebook page growth",
      "Instagram organic growth",
      "freelance digital marketer",
    ],
  },

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ubairjavedd/" },
    { label: "Instagram", href: "https://www.instagram.com/ubairjavedd/" },
    { label: "Facebook", href: "https://www.facebook.com/ubairjavedd" },
  ],

  marquee: [
    "Social Media Strategy",
    "Meta Ads",
    "TikTok Ads",
    "Shopify Growth",
    "Facebook Monetization",
    "Brand Strategy",
    "Content Planning",
    "AI Automation",
  ],

  about: {
    statement:
      "Creativity without strategy is just noise, and strategy without execution is just an idea. I combine storytelling, data, performance marketing and AI to build strategies that create real business impact.",
    focusTitle: "My focus",
    focus: [
      "Building recognizable and impactful brands.",
      "Turning digital audiences into business opportunities.",
      "Creating content that connects, engages and inspires.",
      "Using AI to simplify and accelerate digital growth.",
      "Developing strategies built for long-term success.",
    ],
    stats: [
      { value: "46M+", label: "Views on one Facebook page in 20 days" },
      { value: "6.2M", label: "Organic Instagram views for one brand" },
      { value: "5+", label: "Years in social media marketing" },
    ] as { value: string; label: string }[],
  },

  services: [
    {
      title: "Social Media Strategy",
      text: "End-to-end management and strategy: positioning, content pillars, posting rhythm and community, so your pages grow with purpose.",
      deliverables: ["Strategy", "Page management", "Community"],
      cover: { layout: "social", bg: "#f6eeef", ink: "#080808", accent: "#800015", metric: "128K", metricLabel: "Followers" },
    },
    {
      title: "Meta & TikTok Ads",
      text: "Performance campaigns built on testing and data, with creatives and audiences that bring sales and leads, not just clicks.",
      deliverables: ["Campaign setup", "Creative testing", "Retargeting"],
      cover: { layout: "dashboard", bg: "#080808", ink: "#f4ecec", accent: "#d0102e", metric: "4.6x", metricLabel: "Return on ad spend" },
    },
    {
      title: "Shopify & E-commerce",
      text: "Marketing for online stores: product launches, funnels and offers that turn browsers into repeat buyers.",
      deliverables: ["Store growth", "Funnels", "Launches"],
      cover: { layout: "web", bg: "#190306", ink: "#f4ecec", accent: "#d0102e" },
    },
    {
      title: "Facebook Monetization",
      text: "Getting pages eligible and earning: content strategy, consistency and the right formats for in-stream and reels revenue.",
      deliverables: ["Eligibility", "Content system", "Revenue growth"],
      cover: { layout: "social", bg: "#800015", ink: "#ffffff", accent: "#190306", metric: "$3.2K", metricLabel: "Monthly payout" },
    },
    {
      title: "Brand & Creative Strategy",
      text: "Brand voice, visual direction and creative concepts that make a business recognizable everywhere it shows up.",
      deliverables: ["Brand voice", "Visual direction", "Campaign ideas"],
      cover: { layout: "brand", bg: "#190306", ink: "#f4ecec", accent: "#d0102e" },
    },
    {
      title: "Content & Audience Growth",
      text: "Content calendars and formats planned around what your audience actually watches, saves and shares.",
      deliverables: ["Content calendar", "Reels plans", "Growth tactics"],
      cover: { layout: "phone", bg: "#f6eeef", ink: "#080808", accent: "#800015" },
    },
    {
      title: "AI Automation",
      text: "Smart workflows for lead capture, replies, reporting and content, so your team spends time on growth instead of busywork.",
      deliverables: ["Lead workflows", "Auto replies", "Reporting"],
      cover: { layout: "flow", bg: "#080808", ink: "#f4ecec", accent: "#d0102e" },
    },
  ] as { title: string; text: string; deliverables: string[]; cover: Cover }[],

  experience: [
    { company: "Huxen Tech", role: "Social Media Manager", from: "Sep 2026", to: "Now", image: "/work/speedify-ai-automation/showcase.webp", cover: { layout: "flow", bg: "#080808", ink: "#f4ecec", accent: "#d0102e" } },
    { company: "Crazy Dou", role: "Social Media Manager", from: "Apr 2026", to: "Sep 2026", image: "/work/social-media-creatives/showcase.webp", cover: { layout: "social", bg: "#f6eeef", ink: "#080808", accent: "#800015" } },
    { company: "Digistrategix", role: "Sales & Marketing Specialist", from: "Jun 2025", to: "Sep 2026", image: "/work/facebook-page-growth/showcase.webp", cover: { layout: "dashboard", bg: "#080808", ink: "#f4ecec", accent: "#d0102e" } },
    { company: "The Cyberties", role: "Social Media Marketing Specialist", from: "2021", to: "2025", image: "/work/shopify-store-builds/showcase.webp", cover: { layout: "web", bg: "#190306", ink: "#f4ecec", accent: "#d0102e" } },
  ] as { company: string; role: string; from: string; to: string; image?: string; cover: Cover }[],

  // Brands from the work below, shown as a wordmark wall on the home page.
  brands: [
    "Detailing Aura",
    "Aura Auto Studio",
    "Huxen Tech",
    "Odora",
    "Lexforge",
    "Popchina",
    "Vaporba",
    "Lumina Blooms",
    "Sunward",
    "Vermith",
    "Orizenglow",
    "Melo Home",
    "Curio",
    "Zhuoya",
    "Bigdeal",
    "Crazy Dou",
    "Henry Insight",
    "Novalink Auto",
    "Xinli Machinery",
  ],

  cta: {
    title: "Ready to grow your brand?",
    text: "Business owner, founder or professional, I'm always open to meaningful conversations, creative collaborations and exciting opportunities.",
  },
};

/* Real work. Performance marketing (paid ads) case studies will be added when that data arrives. */
const W = "/work";
export const projects: Project[] = [
  {
    slug: "detailing-aura-organic-growth",
    theme: "dark",
    title: "Detailing Aura",
    subtitle: "Organic Social Growth",
    kind: "real",
    type: "Organic Marketing",
    client: "Detailing Aura & Aura Auto Studio",
    year: "2025–26",
    services: ["Social Media Strategy", "Content Planning", "Reels"],
    timeline: "Jun 2025 – Jul 2026",
    tools: ["Meta Business Suite", "Instagram", "TikTok", "CapCut"],
    summary:
      "Grew a car detailing brand on Instagram and TikTok almost entirely through organic content: 6.2M views, 99.7% of them from organic reach.",
    body: [
      "Car detailing is a visual business, so the strategy was simple: show the transformation. Content was built around before-and-after reels, car culture trends and collaborations with local car creators.",
      "Instead of paying for reach, every reel was planned around a hook in the first second. One collab reel alone reached 5.3M views and 406K likes, and the page started receiving a steady flow of customer messages.",
      "On TikTok, a single PPF (paint protection film) test video for Aura Auto Studio crossed 440K views and brought 315 new followers in a week.",
    ],
    results: [
      { value: "6.2M", label: "Instagram views" },
      { value: "928.7K", label: "Accounts reached" },
      { value: "598.4K", label: "Content interactions" },
      { value: "651", label: "Customer conversations" },
    ],
    cover: { layout: "social", bg: "#f6eeef", ink: "#080808", accent: "#800015", metric: "6.2M", metricLabel: "Organic views" },
    image: `${W}/detailing-aura-organic-growth/showcase.webp`,
    gallery: [
      { src: `${W}/detailing-aura-organic-growth/instagram-overview.webp`, caption: "Instagram views, Jun 2025 – Jul 2026: 6,192,800 organic vs 15,546 from ads." },
      { src: `${W}/detailing-aura-organic-growth/top-reels.webp`, caption: "Top reels: 5.3M, 644K, 448K, 218K and 182K views." },
      { src: `${W}/detailing-aura-organic-growth/messaging-contacts.webp`, caption: "433 people messaged the business, 393 of them from organic content." },
      { src: `${W}/detailing-aura-organic-growth/tiktok-ppf-video.webp`, caption: "Aura Auto Studio on TikTok: 440K views and 315 new followers from one video." },
    ],
    featured: true,
  },
  {
    slug: "facebook-page-growth",
    theme: "light",
    title: "46M Views",
    subtitle: "Facebook Page Growth",
    kind: "real",
    type: "Facebook Growth",
    client: "Facebook Creator Page",
    year: "2026",
    services: ["Facebook Monetization", "Content Strategy"],
    timeline: "20 Days",
    tools: ["Meta Creator Dashboard", "Meta Business Suite"],
    summary:
      "Took a Facebook page to 46.4M views in 20 days, up 3,153%, by finding the content formats its audience could not stop watching.",
    body: [
      "Facebook rewards watch time. Multi-photo posts, photos and reels were tested side by side, and what held attention was posted consistently.",
      "84% of the views came from people who did not follow the page yet, so the algorithm was pushing the content to new audiences. That reach is what makes a page eligible to earn.",
      "The same playbook keeps working: another page grew to 594K views and 2,282 new follows in 28 days.",
    ],
    results: [
      { value: "46.4M", label: "Views in 20 days" },
      { value: "+3,153%", label: "Growth in views" },
      { value: "2.49M", label: "1-minute views" },
      { value: "3,878 days", label: "Total watch time" },
    ],
    cover: { layout: "dashboard", bg: "#190306", ink: "#f4ecec", accent: "#e0475f", metric: "46.4M", metricLabel: "Views in 20 days" },
    image: `${W}/facebook-page-growth/showcase.webp`,
    gallery: [
      { src: `${W}/facebook-page-growth/creator-dashboard.webp`, caption: "Creator dashboard, 10 Feb – 1 Mar: 46.4M views, 7M 3-second views, 2.49M 1-minute views." },
      { src: `${W}/facebook-page-growth/insights-28-days.webp`, caption: "Another page, last 28 days: 594K views (+10,170%) and 2,282 net follows." },
      { src: `${W}/facebook-page-growth/insights-14-days.webp`, caption: "Last 14 days: 220K views and 178 messaging conversations started." },
    ],
    featured: true,
  },
  {
    slug: "xinli-machinery-meta-ads",
    theme: "dark",
    title: "Xinli Machinery",
    subtitle: "Meta Ads + Organic Leads",
    kind: "real",
    type: "Meta Ads",
    client: "Xinli Machinery",
    year: "2026",
    services: ["Meta Ads", "Lead Generation", "Content Strategy"],
    timeline: "Aug 2026 – ongoing",
    tools: ["Meta Ads Manager", "Meta Business Suite", "Messenger"],
    summary:
      "Low-budget Meta messaging campaigns for a heavy machinery brand, run alongside organic posts: 327 buyer inquiries at ¥2.89 each from ¥946 in total spend.",
    body: [
      "Heavy machinery is a high-ticket, slow decision. The goal was not likes, it was conversations with real buyers, so the campaigns were set up with messaging as the objective and small daily budgets.",
      "The main campaign alone started 324 conversations at ¥2.79 each and reached 208K people. Across all ad sets: 327 conversations, 214.6K people reached and 324K impressions for ¥946.40.",
      "Organic content ran alongside the ads. In November the page earned 59K organic views (+655%), and total page views grew 1,589% to 270K, with 239 messaging conversations started and 153 new followers.",
    ],
    results: [
      { value: "327", label: "Buyer inquiries from ads" },
      { value: "¥2.89", label: "Cost per inquiry" },
      { value: "214.6K", label: "People reached" },
      { value: "+1,589%", label: "Growth in page views" },
    ],
    cover: { layout: "dashboard", bg: "#f6eeef", ink: "#080808", accent: "#800015", metric: "327", metricLabel: "Buyer inquiries" },
    image: `${W}/xinli-machinery-meta-ads/showcase.webp`,
    gallery: [
      { src: `${W}/xinli-machinery-meta-ads/ads-manager.webp`, caption: "Ads Manager: 327 messaging conversations at ¥2.89 each, 214,555 people reached, ¥946.40 spent in total." },
      { src: `${W}/xinli-machinery-meta-ads/organic-vs-ads.webp`, caption: "2 – 29 Nov: 269.5K views, 58,989 from organic (+655%) and 210,527 from ads (+2.5K%)." },
      { src: `${W}/xinli-machinery-meta-ads/page-insights.webp`, caption: "Last 28 days: 270K views (+1,589%), 239 messaging conversations started (+986%) and 153 net follows." },
      { src: `${W}/xinli-machinery-meta-ads/growth-charts.webp`, caption: "193.5K viewers, 1.2K link clicks and 1K page visits in the same 28 days." },
    ],
  },
  {
    slug: "speedify-ai-automation",
    theme: "light",
    title: "Speedify",
    subtitle: "AI Reels Automation",
    kind: "real",
    type: "AI Automation",
    client: "Huxen Tech",
    year: "2026",
    services: ["AI Automation", "Workflow Design"],
    timeline: "Ongoing",
    tools: ["Meta Graph API", "Google Sheets", "TikTok"],
    summary:
      "A SaaS tool that turns a simple spreadsheet into a Facebook Reels publishing machine: import videos, schedule them and track results without manual uploads.",
    body: [
      "Managing many pages means hours of downloading, uploading and scheduling. Speedify connects Facebook pages, reads a content sheet and publishes each video as a Reel at its scheduled time.",
      "It checks for duplicates before posting, shows every item's status in a content queue, and reports views, likes, engagement and followers per page on one analytics screen.",
    ],
    results: [
      { value: "16 / 18", label: "Reels auto-published, first run" },
      { value: "0", label: "Manual uploads" },
      { value: "1 sheet", label: "To run multiple pages" },
    ],
    cover: { layout: "flow", bg: "#190306", ink: "#f4ecec", accent: "#e0475f", nodes: ["Google Sheet", "AI Queue", "Duplicate Check", "FB Reels", "Analytics"] },
    image: `${W}/speedify-ai-automation/showcase.webp`,
    gallery: [
      { src: `${W}/speedify-ai-automation/dashboard.webp`, caption: "Overview: connected pages, imported videos and today's scheduled reels." },
      { src: `${W}/speedify-ai-automation/content-queue.webp`, caption: "Content queue: every row from the sheet and where it is in the pipeline." },
      { src: `${W}/speedify-ai-automation/analytics.webp`, caption: "Analytics per page: published, views, likes, comments, engagement and followers." },
    ],
    featured: true,
  },
  {
    slug: "shopify-store-builds",
    theme: "dark",
    title: "Shopify Stores",
    subtitle: "Design & Build",
    kind: "real",
    type: "Shopify",
    client: "5 Brands",
    year: "2021–26",
    services: ["Shopify Development", "E-commerce Marketing"],
    timeline: "Multiple projects",
    tools: ["Shopify", "Liquid", "Figma"],
    summary:
      "Five Shopify stores designed and built for very different markets: luxury perfume, legal gifts, Chinese culture, construction supplies and electronics.",
    body: [
      "Every store starts with the buyer and what they need to see before they trust the brand. Odora sells a feeling, so it is soft and editorial. Lexforge sells prestige, so it is dark and classic. The construction store sells reliability, so it is clear, bold and quick to order from.",
      "Each build includes collection structure, product pages, trust sections and a layout made for marketing campaigns to land on.",
    ],
    results: [
      { value: "5", label: "Stores launched" },
      { value: "5", label: "Different industries" },
    ],
    cover: { layout: "web", bg: "#f6eeef", ink: "#080808", accent: "#800015" },
    image: `${W}/shopify-store-builds/showcase.webp`,
    gallery: [
      { src: `${W}/shopify-store-builds/odora-full.webp`, caption: "Odora: luxury fragrance store. Hover to scroll the full page.", scroll: true },
      { src: `${W}/shopify-store-builds/lexforge-full.webp`, caption: "Lexforge: gifts for legal professionals.", scroll: true },
      { src: `${W}/shopify-store-builds/popchina-full.webp`, caption: "Popchina: Chinese culture and gifts.", scroll: true },
      { src: `${W}/shopify-store-builds/construction-store-full.webp`, caption: "Construction Store: building materials, ordered online.", scroll: true },
      { src: `${W}/shopify-store-builds/bigdeal-full.webp`, caption: "Bigdeal: electronics and fashion marketplace.", scroll: true },
    ],
    featured: true,
  },
  {
    slug: "novalink-auto-page-growth",
    theme: "light",
    title: "Novalink Auto",
    subtitle: "Facebook Page Growth",
    kind: "real",
    type: "Facebook Growth",
    client: "Novalink Auto",
    year: "2026",
    services: ["Content Strategy", "Page Management", "Traffic"],
    timeline: "6 weeks (12 Aug – 23 Sep)",
    tools: ["Meta Business Suite"],
    summary:
      "Took an auto brand's Facebook page to 337.9K views and 7.5K link clicks in six weeks, turning attention into real visits.",
    body: [
      "For an auto business, views only matter when they turn into visits. The page was built up with steady posting so people kept seeing it, and kept clicking through.",
      "Over six weeks views grew 2,321%, engagement grew 4,910% and 7,500 people clicked through from the page, while 982 new people followed it.",
    ],
    results: [
      { value: "337.9K", label: "Views in 6 weeks" },
      { value: "7.5K", label: "Link clicks" },
      { value: "+4,910%", label: "Growth in engagement" },
      { value: "982", label: "New followers" },
    ],
    cover: { layout: "dashboard", bg: "#190306", ink: "#f4ecec", accent: "#e0475f", metric: "337.9K", metricLabel: "Views in 6 weeks" },
    image: `${W}/novalink-auto-page-growth/showcase.webp`,
    gallery: [
      { src: `${W}/novalink-auto-page-growth/insights-6-weeks.webp`, caption: "12 Aug – 23 Sep: 337,940 views (+2,321%) and 15,780 engagements (+4,910%)." },
      { src: `${W}/novalink-auto-page-growth/growth-charts.webp`, caption: "199.8K viewers, 7.5K link clicks, 5.1K page visits and 982 new follows." },
    ],
  },
  {
    slug: "henry-insight-facebook-growth",
    theme: "dark",
    title: "Henry Insight",
    subtitle: "Finance Creator Growth",
    kind: "real",
    type: "Organic Marketing",
    client: "Henry Business Insight (Australia)",
    year: "2026",
    services: ["Content Strategy", "Reels", "Page Growth"],
    timeline: "28 days (3 – 30 Nov)",
    tools: ["Meta Business Suite", "Facebook Reels"],
    summary:
      "Grew a Chinese-language business and finance page in Australia to 596.6K views in 28 days, up 10,192%, with 2,298 new followers.",
    body: [
      "Henry talks about money: property, gold, stocks and interest rates. The job was to turn expert commentary into short Reels that people who did not follow him yet would stop and watch.",
      "Each Reel focused on one timely topic, like a rate rise or a new AI business opportunity. One Reel on AI opportunities reached 502K views on its own.",
      "In 28 days the page reached 443.5K people, earned 19,216 engagements and gained 2,298 new followers, all from organic content.",
    ],
    results: [
      { value: "596.6K", label: "Views in 28 days" },
      { value: "+10,192%", label: "Growth in views" },
      { value: "2,298", label: "New followers" },
      { value: "502K", label: "Views on one Reel" },
    ],
    cover: { layout: "dashboard", bg: "#f6eeef", ink: "#080808", accent: "#800015", metric: "596.6K", metricLabel: "Views in 28 days" },
    image: `${W}/henry-insight-facebook-growth/showcase.webp`,
    gallery: [
      { src: `${W}/henry-insight-facebook-growth/insights-28-days.webp`, caption: "Last 28 days (3 – 30 Nov): 596,619 views (+10,192%), 19,216 engagements and 2,298 net follows." },
      { src: `${W}/henry-insight-facebook-growth/growth-charts.webp`, caption: "443.5K viewers, 5.1K page visits and 2.3K follows, all peaking with the top Reel." },
      { src: `${W}/henry-insight-facebook-growth/top-reels.webp`, caption: "Top Reels of the month: 502K, 74.8K and 30.8K views." },
    ],
  },
  {
    slug: "ai-product-videos",
    theme: "light",
    title: "AI Product Videos",
    subtitle: "Reels & Promos",
    kind: "real",
    type: "Video Content",
    client: "4 Brands",
    year: "2026",
    services: ["AI Video", "Creative Direction", "Editing"],
    timeline: "Ongoing",
    tools: ["AI Video Tools", "CapCut", "After Effects"],
    summary:
      "Short product videos and promos made with AI and careful editing: a luxury bag, crystal bracelets, a sofa brand's Black Friday campaign and an app launch film.",
    body: [
      "AI makes video fast. Taste makes it good. Each piece starts with a simple story (unboxing, lifestyle, transformation) and is cut tight for reels, with the brand's colours and type carried through every frame.",
    ],
    cover: { layout: "phone", bg: "#190306", ink: "#f4ecec", accent: "#e0475f" },
    results: [
      { value: "4", label: "Brand films" },
      { value: "9:16", label: "Made for Reels & TikTok" },
    ],
    image: `${W}/ai-product-videos/showcase.webp`,
    reels: [
      { src: `${W}/ai-product-videos/bm-luxury-bag.mp4`, poster: `${W}/ai-product-videos/bm-luxury-bag.jpg`, caption: "BM: luxury bag", video: true },
      { src: `${W}/ai-product-videos/orizenglow-bracelet.mp4`, poster: `${W}/ai-product-videos/orizenglow-bracelet.jpg`, caption: "Orizenglow: crystal bracelet", video: true },
      { src: `${W}/ai-product-videos/melo-black-friday.mp4`, poster: `${W}/ai-product-videos/melo-black-friday.jpg`, caption: "Melo Home: Black Friday", video: true },
    ],
    gallery: [
      { src: `${W}/ai-product-videos/curio-product-film.mp4`, poster: `${W}/ai-product-videos/curio-product-film.jpg`, caption: "Curio: app launch film", video: true },
    ],
  },
  {
    slug: "social-media-creatives",
    theme: "dark",
    title: "Brand Creatives",
    subtitle: "Social Media Design",
    kind: "real",
    type: "Content Creation",
    client: "7 Brands",
    year: "2026",
    services: ["Creative Strategy", "Content Design"],
    timeline: "Ongoing",
    tools: ["Photoshop", "AI Image Tools", "Canva"],
    summary:
      "Scroll-stopping social posts for brands in jewellery, flowers, heavy machinery, retail and vapes, each in its own visual language.",
    body: [
      "A post has about one second to stop the thumb. Each creative is built around one clear idea, one strong visual and a short line of copy, then adapted to the brand's tone: warm and cultural for Vermith, playful for Lumina Blooms, technical for Sunward, bold for Vaporba.",
    ],
    cover: { layout: "brand", bg: "#080808", ink: "#f4ecec", accent: "#d0102e" },
    results: [
      { value: "7", label: "Brands designed for" },
      { value: "5", label: "Industries" },
    ],
    image: `${W}/social-media-creatives/showcase.webp`,
    posts: [
      { src: `${W}/social-media-creatives/vaporba-1.webp`, caption: "Vaporba" },
      { src: `${W}/social-media-creatives/lumina-blooms.webp`, caption: "Lumina Blooms" },
      { src: `${W}/social-media-creatives/sunward.webp`, caption: "Sunward" },
      { src: `${W}/social-media-creatives/vermith.webp`, caption: "Vermith" },
      { src: `${W}/social-media-creatives/zhuoya.webp`, caption: "Zhuoya" },
      { src: `${W}/social-media-creatives/orizenglow.webp`, caption: "Orizenglow" },
      { src: `${W}/social-media-creatives/vaporba-2.webp`, caption: "Vaporba" },
    ],
  },
];

export const kindLabel = { real: "Client Work", exploration: "Personal Project" } as const;
