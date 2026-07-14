export const SITE = {
  name: "Aurelian Capital",
  legalName: "Aurelian Capital Management LLP",
  tagline: "Building Wealth Through Disciplined Investment.",
  description:
    "Aurelian Capital is an institutional asset management firm delivering disciplined, research-driven investment strategies for discerning clients and long-term partners.",
  url: "https://www.aureliancapital.com",
  email: "inquiries@aureliancapital.com",
  phone: "+1 (212) 555-0147",
  phoneHref: "tel:+12125550147",
  address: {
    street: "450 Park Avenue, 28th Floor",
    city: "New York",
    state: "NY",
    zip: "10022",
    country: "United States",
  },
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 6:00 PM EST" },
    { day: "Saturday – Sunday", time: "Closed" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/aurelian-capital",
    twitter: "https://twitter.com/aureliancap",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/strategies", label: "Strategies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: 12.4, suffix: "B+", prefix: "$", label: "Assets Under Management", decimals: 1 },
  { value: 28, suffix: "+", prefix: "", label: "Years of Experience", decimals: 0 },
  { value: 85, suffix: "+", prefix: "", label: "Investment Professionals", decimals: 0 },
  { value: 98, suffix: "%", prefix: "", label: "Client Satisfaction", decimals: 0 },
] as const;

export const PHILOSOPHY = [
  {
    title: "Long-Term Investing",
    description:
      "We construct portfolios designed to compound capital over market cycles, prioritizing durable businesses and disciplined allocation over short-term noise.",
  },
  {
    title: "Risk Management",
    description:
      "Capital preservation is foundational. Every mandate is governed by clear risk budgets, stress testing, and continuous oversight across asset classes.",
  },
  {
    title: "Research Driven",
    description:
      "Independent fundamental research, quantitative rigor, and institutional due diligence inform every recommendation we bring to our clients.",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Team",
    description:
      "Seasoned portfolio managers and analysts with decades of institutional market experience.",
    icon: "users",
  },
  {
    title: "Transparent Process",
    description:
      "Clear reporting, open communication, and full visibility into how capital is allocated.",
    icon: "eye",
  },
  {
    title: "Data Driven Decisions",
    description:
      "Quantitative frameworks combined with fundamental insight to guide every investment decision.",
    icon: "barChart",
  },
  {
    title: "Tailored Portfolios",
    description:
      "Strategies calibrated to your objectives, risk tolerance, liquidity needs, and tax considerations.",
    icon: "sliders",
  },
  {
    title: "Global Research",
    description:
      "Coverage across developed and emerging markets, supported by on-the-ground expertise.",
    icon: "globe",
  },
  {
    title: "Long-Term Partnerships",
    description:
      "We measure success by the enduring relationships we build with clients and their families.",
    icon: "handshake",
  },
] as const;

export const STRATEGIES = [
  {
    slug: "equity-growth",
    title: "Equity Growth",
    shortDescription:
      "Concentrated and diversified equity portfolios focused on compounding growth over full market cycles.",
    description:
      "Our Equity Growth strategy seeks long-term capital appreciation through carefully selected public equities. We emphasize durable competitive advantages, quality management, and attractive risk-adjusted return potential across U.S. and international markets.",
    riskLevel: "Moderate–High",
    idealInvestor: "Growth-oriented investors with multi-year horizons",
    horizon: "5–10+ years",
    objective: "Long-term capital appreciation",
  },
  {
    slug: "balanced-portfolio",
    title: "Balanced Portfolio",
    shortDescription:
      "A strategically allocated mix of equities and fixed income designed for steady, risk-aware growth.",
    description:
      "The Balanced Portfolio strategy blends equity upside with fixed-income stability. Dynamic asset allocation and continuous rebalancing help navigate volatility while pursuing dependable long-term outcomes.",
    riskLevel: "Moderate",
    idealInvestor: "Investors seeking growth with measured volatility",
    horizon: "3–7 years",
    objective: "Balanced growth and capital preservation",
  },
  {
    slug: "income-strategy",
    title: "Income Strategy",
    shortDescription:
      "Income-focused allocations spanning investment-grade credit, dividends, and selective alternatives.",
    description:
      "Designed for clients prioritizing cash flow, our Income Strategy targets sustainable yield through high-quality fixed income, dividend equities, and selective income alternatives—without sacrificing credit discipline.",
    riskLevel: "Low–Moderate",
    idealInvestor: "Income-focused clients and retirees",
    horizon: "3–5+ years",
    objective: "Reliable income with downside awareness",
  },
  {
    slug: "value-investing",
    title: "Value Investing",
    shortDescription:
      "A disciplined approach to undervalued securities with a margin of safety and catalysts for re-rating.",
    description:
      "Rooted in classical valuation principles, this strategy identifies mispriced securities trading below intrinsic value. We demand a margin of safety and clear paths to value realization.",
    riskLevel: "Moderate",
    idealInvestor: "Patient capital seeking asymmetric upside",
    horizon: "4–8 years",
    objective: "Capital appreciation via valuation recovery",
  },
  {
    slug: "global-diversification",
    title: "Global Diversification",
    shortDescription:
      "Cross-border allocation across regions, currencies, and asset classes to broaden opportunity sets.",
    description:
      "Global Diversification expands opportunity beyond a single market. Multi-region equity, fixed income, and selective alternatives are constructed to improve portfolio resilience and capture global growth.",
    riskLevel: "Moderate",
    idealInvestor: "Clients seeking geographic and asset breadth",
    horizon: "5–10 years",
    objective: "Diversified global risk-adjusted returns",
  },
  {
    slug: "tax-efficient-investing",
    title: "Tax Efficient Investing",
    shortDescription:
      "After-tax outcome optimization through thoughtful placement, harvesting, and structure selection.",
    description:
      "We integrate tax awareness into portfolio construction—asset location, loss harvesting, and structure selection—so clients retain more of what markets deliver over time.",
    riskLevel: "Varies by mandate",
    idealInvestor: "Taxable high-net-worth investors",
    horizon: "Long-term",
    objective: "Maximize after-tax wealth accumulation",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Aurelian brought institutional discipline to our family office without losing sight of our personal objectives. Communication is clear, measured, and consistently excellent.",
    name: "Margaret Chen",
    role: "Principal, Family Office",
  },
  {
    quote:
      "Their research depth and risk framework give us genuine confidence. In turbulent markets, that composure and process matter more than any single year's return.",
    name: "David Okonkwo",
    role: "Chief Investment Officer, Endowment",
  },
  {
    quote:
      "We evaluated several firms. Aurelian's transparency, team quality, and long-term partnership ethos set them apart. They treat capital stewardship as a serious responsibility.",
    name: "Elena Vasquez",
    role: "Trustee, Private Foundation",
  },
] as const;

export const TIMELINE = [
  {
    year: "1996",
    title: "Firm Founded",
    description:
      "Aurelian Capital established in New York with a mandate to serve institutional and high-net-worth clients through disciplined research.",
  },
  {
    year: "2004",
    title: "Institutional Expansion",
    description:
      "Expanded capabilities to endowments, foundations, and pension mandates across equity and multi-asset strategies.",
  },
  {
    year: "2012",
    title: "Global Research Platform",
    description:
      "Launched dedicated international coverage and a integrated risk-management framework across all strategies.",
  },
  {
    year: "2019",
    title: "Tax-Aware Mandates",
    description:
      "Introduced specialized tax-efficient investing capabilities for taxable high-net-worth and family office clients.",
  },
  {
    year: "2024",
    title: "Continuing Stewardship",
    description:
      "Surpassed $12B in assets under management while remaining independently focused on client outcomes.",
  },
] as const;

export const RESEARCH_PROCESS = [
  {
    step: "01",
    title: "Universe Screening",
    description:
      "Quantitative and qualitative filters define investable opportunities aligned to strategy mandates.",
  },
  {
    step: "02",
    title: "Fundamental Analysis",
    description:
      "Deep due diligence on business quality, financials, competitive position, and management.",
  },
  {
    step: "03",
    title: "Risk Assessment",
    description:
      "Scenario analysis, liquidity review, and portfolio-level stress testing before capital is deployed.",
  },
  {
    step: "04",
    title: "Portfolio Construction",
    description:
      "Position sizing, diversification, and risk budgets calibrated to client objectives.",
  },
  {
    step: "05",
    title: "Ongoing Oversight",
    description:
      "Continuous monitoring, rebalancing, and transparent reporting throughout the investment lifecycle.",
  },
] as const;

export const LEADERSHIP = [
  {
    name: "Jonathan Hale",
    role: "Chief Executive Officer",
    bio: "Formerly a senior portfolio manager at a global macro firm. Oversees firm strategy and client stewardship with 25+ years of experience.",
    initials: "JH",
  },
  {
    name: "Priya Raman",
    role: "Chief Investment Officer",
    bio: "Leads multi-asset research and portfolio construction. Prior roles spanning equity research and institutional consulting.",
    initials: "PR",
  },
  {
    name: "Thomas Whitfield",
    role: "Head of Risk & Compliance",
    bio: "Built institutional risk frameworks across public markets. Ensures every mandate meets rigorous governance standards.",
    initials: "TW",
  },
  {
    name: "Sofia Alvarez",
    role: "Managing Director, Client Partnerships",
    bio: "Guides high-net-worth and institutional relationships with a focus on clarity, trust, and long-term alignment.",
    initials: "SA",
  },
] as const;

export const VALUES = [
  {
    title: "Integrity",
    description: "We act as fiduciaries first—honest counsel even when it challenges consensus.",
  },
  {
    title: "Discipline",
    description: "Process over impulse. Every decision is documented, reviewed, and accountable.",
  },
  {
    title: "Stewardship",
    description: "Capital entrusted to us is managed with gravity, care, and long-term responsibility.",
  },
  {
    title: "Clarity",
    description: "We communicate plainly—what we own, why we own it, and how risk is managed.",
  },
] as const;

export const ACHIEVEMENTS = [
  { label: "Independent ownership", detail: "Aligned exclusively with client interests" },
  { label: "Institutional clients", detail: "Endowments, foundations, and family offices" },
  { label: "Research depth", detail: "Dedicated sector and regional coverage teams" },
  { label: "Governance excellence", detail: "Independent risk oversight and compliance" },
] as const;

export const STRATEGY_FAQS = [
  {
    question: "How do you determine the right strategy for my situation?",
    answer:
      "We begin with a thorough discovery of your objectives, time horizon, liquidity needs, tax circumstances, and risk tolerance. From there, we recommend a mandate—or blend of strategies—that aligns with those parameters.",
  },
  {
    question: "What is your typical minimum investment?",
    answer:
      "Minimums vary by mandate and account structure. Please contact our client partnerships team to discuss suitability for your situation.",
  },
  {
    question: "How frequently do you report performance?",
    answer:
      "Clients receive comprehensive quarterly reporting, with interim updates as market conditions or portfolio changes warrant. Online access to holdings and activity is available for most accounts.",
  },
  {
    question: "Can strategies be customized?",
    answer:
      "Yes. While our core strategies provide proven frameworks, we tailor allocations, exclusions, tax considerations, and liquidity profiles to individual client requirements.",
  },
] as const;

export const CONTACT_FAQS = [
  {
    question: "How quickly will someone respond to my inquiry?",
    answer:
      "We aim to respond to all consultation requests within one business day. Complex institutional inquiries may take slightly longer as we assemble the appropriate specialists.",
  },
  {
    question: "Do you work with clients outside New York?",
    answer:
      "Yes. While our headquarters is in New York, we serve clients across the United States and internationally, supported by secure digital collaboration and periodic in-person meetings.",
  },
  {
    question: "Is an initial consultation complimentary?",
    answer:
      "Yes. An introductory consultation is complimentary and without obligation. It is an opportunity for both parties to assess fit and discuss your objectives.",
  },
] as const;

export const INTEREST_OPTIONS = [
  "Equity Growth",
  "Balanced Portfolio",
  "Income Strategy",
  "Value Investing",
  "Global Diversification",
  "Tax Efficient Investing",
  "General Inquiry",
] as const;
