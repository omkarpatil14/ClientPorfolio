export const SITE = {
  name: "Godfather Investments",
  legalName: "Godfather MultiVentures Private Limited",
  groupName: "Arsh Group",
  tagline: "Structured Real Estate Investment With Disciplined Execution.",
  description:
    "Godfather Investments is a SEBI-registered Category II Alternative Investment Fund, managed by Godfather MultiVentures Private Limited—investing in structured real estate opportunities with reputed developers across India, as part of the Arsh Group of Companies.",
  url: "https://www.godfatherinvestments.com",
  email: "info@godfatherinvestments.com",
  phone: "+91 80 0000 0000",
  phoneHref: "tel:+918000000000",
  address: {
    street: "48, Arsh Group of Companies, 5th Main Road, Jayamahal Extension",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560006",
    country: "India",
  },
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 6:00 PM IST" },
    { day: "Saturday – Sunday", time: "By appointment" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/godfather-investments",
    twitter: "https://twitter.com/godfatherinvest",
  },
} as const;

export const FUND = {
  investmentManager: "Godfather MultiVentures Private Limited",
  fundStructure: "Trust, constituted under the Indian Trusts Act, 1882",
  registration:
    "Category II Alternative Investment Fund, registered under the SEBI (Alternative Investment Funds) Regulations, 2012",
  sebiRegistrationNo: "IN/AIF2/26-27/2238",
  registeredOffice: {
    line1: "48, Arsh Group of Companies, 5th Main Road",
    line2: "Jayamahal Extension, Bengaluru, Karnataka – 560006",
    street: "48, Arsh Group of Companies, 5th Main Road, Jayamahal Extension",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560006",
    country: "India",
  },
  founder: {
    name: "Mr. Mohammed Ameenuddin",
    role: "Founder & Chairman, Arsh Group of Companies",
  },
  investmentStrategy:
    "Invest in structured real estate opportunities with reputed developers, targeting projects with strong demand fundamentals, regulatory visibility, and clearly defined exit strategies.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/verticals", label: "Business Verticals" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: 9, suffix: "+", prefix: "", label: "Business Verticals", decimals: 0 },
  { value: 11, suffix: "+", prefix: "", label: "Group Companies", decimals: 0 },
  { value: 2, suffix: "", prefix: "", label: "Key Markets — India & Dubai", decimals: 0 },
  { value: 4, suffix: "", prefix: "", label: "Philanthropy Pillars", decimals: 0 },
] as const;

export const PHILOSOPHY = [
  {
    title: "Structured Real Estate",
    description:
      "Invest in structured real estate opportunities with reputed developers—targeting projects with strong demand fundamentals and clearly defined exit strategies.",
  },
  {
    title: "Regulatory Visibility",
    description:
      "Every opportunity is assessed for regulatory clarity and compliance, operating as a Category II AIF registered under SEBI (Alternative Investment Funds) Regulations, 2012.",
  },
  {
    title: "Long-Term Value",
    description:
      "We create lasting value for investors and stakeholders through disciplined capital allocation, transparent governance, and partnerships built on trust.",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Diversified Portfolio",
    description:
      "A multi-sector presence across real estate, trading, hospitality, waste management, consumer goods, and more.",
    icon: "barChart",
  },
  {
    title: "Ethical Approach",
    description:
      "Transparent processes and principled partnerships guide every transaction and client relationship.",
    icon: "eye",
  },
  {
    title: "Global Footprint",
    description:
      "Strong roots in India with an expanding presence in Dubai—bridging local insight with international opportunity.",
    icon: "globe",
  },
  {
    title: "Innovation Focus",
    description:
      "Technology-driven solutions—from smart infrastructure to automated waste sorting—keep businesses future-ready.",
    icon: "sliders",
  },
  {
    title: "Experienced Leadership",
    description:
      "Guided by Mr. Mohammed Ameenuddin’s vision of innovation, stewardship, and purpose-driven enterprise.",
    icon: "users",
  },
  {
    title: "Community Commitment",
    description:
      "Through the Arsh Human Needs Foundation, business success fuels education, healthcare, and entrepreneurship.",
    icon: "handshake",
  },
] as const;

export const VERTICALS = [
  {
    slug: "real-estate-development",
    title: "Real Estate Development",
    shortDescription:
      "Premium residential, commercial, and mixed-use developments through Arsh Townships in Bangalore and heritage-focused projects in Ayodhya.",
    description:
      "Arsh Group's Real Estate Development division is a pillar of its growth story, with Arsh Townships, Bangalore leading the charge in redefining urban living. Established with a vision to create premium residential and commercial spaces, Arsh Townships has delivered projects that set benchmarks for quality, design, and sustainability. In Bangalore, the company has successfully executed residential townships, luxury housing, and mixed-use developments. One of the company's standout philosophies is to balance sustainability with innovation—incorporating green building practices, energy-efficient designs, and smart infrastructure. Alongside its Bangalore ventures, the Group also drives heritage-focused development through Arsh Townships in Ayodhya, blending cultural preservation with modern urban infrastructure. With a strong presence in India and an expansion footprint in Dubai, the company continues to deliver projects embodying customer trust, sustainable growth, and long-term value creation.",
    presence: "Bangalore · Ayodhya · Dubai",
    entity: "Arsh Townships India Pvt. Ltd.",
    focus: "Townships, luxury housing & mixed-use",
    highlight: "Green building & smart infrastructure",
  },
  {
    slug: "real-estate-brokerage",
    title: "Real Estate Brokerage",
    shortDescription:
      "End-to-end property brokerage in Dubai—premium residential, commercial, and investment properties with personalized, ethical service.",
    description:
      "The Arsh Group of Companies provides end-to-end property brokerage services in Dubai, one of the world's most dynamic real estate hubs. This vertical specializes in connecting clients with premium residential, commercial, and investment properties, offering insights backed by deep market knowledge. What distinguishes the brokerage arm is its personalized service and ethical approach. Every client—whether an individual investor, multinational corporation, or family seeking a dream home—receives tailored solutions. The division operates with transparency, prioritizing long-term trust over short-term gains. By leveraging a strong network of developers, legal advisors, and financial institutions, Arsh Group ensures every transaction is smooth, compliant, and beneficial. The brokerage team also provides investment advisory services, helping clients evaluate market trends and identify high-growth opportunities.",
    presence: "Dubai, UAE",
    entity: "Arsh Group Brokerage",
    focus: "Residential, commercial & investment",
    highlight: "Advisory-led, transparent brokerage",
  },
  {
    slug: "waste-management",
    title: "Waste Management",
    shortDescription:
      "Eco-friendly waste handling through Godfather Waste Management—recycling, reuse, and technology-driven urban solutions.",
    description:
      "The creation of Godfather Waste Management Pvt. Ltd. reflects Mr. Mohammed Ameenuddin's commitment to environmental stewardship. This vertical focuses on innovative, eco-friendly waste handling solutions, emphasizing recycling, reuse, and minimizing landfill dependency. Operating in urban and semi-urban areas, the company has introduced technology-driven solutions such as automated sorting systems, waste-to-energy concepts, and smart collection networks. Godfather Waste Management partners with municipalities, corporates, and residential communities to deliver tailored services. Its philosophy is simple: waste is not an end, but a resource waiting to be transformed. Through training programs and public campaigns, the company promotes behavioral change towards sustainability while contributing to job creation and community awareness.",
    presence: "Urban & semi-urban India",
    entity: "Godfather Waste Management Pvt. Ltd.",
    focus: "Recycling, waste-to-energy & smart collection",
    highlight: "Waste as a transformative resource",
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    shortDescription:
      "Luxury hospitality through Hotel Arsh Pavilion International—comfort, cultural richness, and sustainable service excellence.",
    description:
      "Arsh Group's hospitality venture, Hotel Arsh Pavilion International Pvt. Ltd., redefines luxury and service excellence. Designed to cater to both leisure and business travelers, the hotel represents a perfect blend of modern comfort, cultural richness, and global standards. With a focus on personalized experiences, the hospitality division delivers high-quality accommodation, fine dining, event spaces, and concierge services. Beyond offering world-class services, the division emphasizes sustainability—energy-efficient systems, responsible sourcing, and eco-conscious operations. As Arsh Group expands its hospitality presence, it aims to position itself as a preferred brand for travelers who value trust, elegance, and social responsibility.",
    presence: "India",
    entity: "Hotel Arsh Pavilion International Pvt. Ltd.",
    focus: "Luxury stays, dining & events",
    highlight: "Sustainable hospitality excellence",
  },
  {
    slug: "consumer-products",
    title: "Consumer Products",
    shortDescription:
      "Bringing globally renowned brands to India—food, beverages, lifestyle products, and daily essentials with a customer-first approach.",
    description:
      "Through Arsh Consumer Products Pvt. Ltd., the Group brings globally renowned brands to the Indian market. This vertical is driven by the mission to deliver high-quality, reliable, and innovative consumer goods to a growing audience. The company acts as a bridge between international producers and Indian consumers, focusing on categories such as food, beverages, lifestyle products, and daily essentials. Its expertise in supply chain management ensures timely delivery and widespread availability. Market research and feedback loops guide product choices, ensuring offerings resonate with evolving Indian lifestyles. By combining global quality standards with local insights, Arsh Consumer Products has become a trusted name that delivers value, variety, and convenience.",
    presence: "India",
    entity: "Arsh Consumer Products Pvt. Ltd.",
    focus: "Food, beverages, lifestyle & essentials",
    highlight: "Global brands, local insight",
  },
  {
    slug: "fragrances",
    title: "Fragrances & Essential Oils",
    shortDescription:
      "Premium attars, essential oils, and fragrances blending Indian perfumery heritage with modern extraction technology.",
    description:
      "Arsh Royal Fragrances International Pvt. Ltd. is a tribute to the rich heritage of Indian perfumery, enhanced with modern innovation. The division specializes in premium attars, essential oils, and fragrances, blending traditional craftsmanship with cutting-edge extraction technologies. Its product range reflects a philosophy of authenticity and luxury. Attars crafted under this vertical are exported globally, promoting Indian artistry while meeting international standards. Each fragrance is designed to tell a story, evoke emotions, and connect with cultural roots. Through sustainable sourcing and eco-conscious production, the company ensures its practices respect the environment—positioning Arsh Group as a pioneer in merging tradition with global luxury trends.",
    presence: "India · Global exports",
    entity: "Arsh Royal Fragrances International Pvt. Ltd.",
    focus: "Attars, essential oils & fragrances",
    highlight: "Heritage craftsmanship, global luxury",
  },
  {
    slug: "mining-energy",
    title: "Mining & Energy Resources",
    shortDescription:
      "Responsible mineral exploration, trading, and energy resource management with a strong safety and compliance focus.",
    description:
      "Arsh Minerals & Energy Resources Pvt. Ltd. focuses on responsible mining and sustainable energy solutions. Operating with a strong commitment to safety, compliance, and environmental responsibility, this vertical engages in mineral exploration, trading, and energy resource management. Its approach is two-fold: meeting the growing demand for resources while ensuring minimal ecological disruption. The division invests in green mining practices, community development in mining regions, and renewable technologies where possible. By establishing transparent supply chains and adhering to international regulations, the company builds trust with stakeholders worldwide—setting benchmarks for ethical resource management.",
    presence: "India · Global supply chains",
    entity: "Arsh Minerals & Energy Resources Pvt. Ltd.",
    focus: "Exploration, trading & energy resources",
    highlight: "Ethical & green mining practices",
  },
  {
    slug: "investments",
    title: "Investments",
    shortDescription:
      "SEBI-registered Category II AIF managed by Godfather MultiVentures—structured real estate investments with reputed developers.",
    description:
      "Godfather MultiVentures Private Limited serves as the Investment Manager for Godfather Investments, a Category II Alternative Investment Fund registered under the SEBI (Alternative Investment Funds) Regulations, 2012 (Registration No. IN/AIF2/26-27/2238). The fund is structured as a Trust constituted under the Indian Trusts Act, 1882. The investment strategy focuses on structured real estate opportunities with reputed developers, targeting projects with strong demand fundamentals, regulatory visibility, and clearly defined exit strategies. Through Godfather Realty Pvt. Ltd. and related entities, the Arsh Group also plays a vital role in funding and mentoring innovation-driven enterprises—ensuring every investment contributes positively to economic growth and social development.",
    presence: "Bengaluru · India",
    entity: "Godfather MultiVentures Private Limited",
    focus: "Structured real estate AIF investments",
    highlight: "SEBI Category II AIF · IN/AIF2/26-27/2238",
  },
  {
    slug: "trading",
    title: "Trading",
    shortDescription:
      "International import and export solutions through Arsh Bangalore General Trading LLC—reliable supply chains across global markets.",
    description:
      "Arsh Bangalore General Trading LLC connects markets through reliable, high-quality international trade solutions. The company imports and exports a wide range of products, ensuring businesses have access to trusted supply chains and global markets. Known for its efficiency and ethical practices, the trading vertical specializes in bridging cultural and market gaps. Whether in consumer goods, industrial supplies, or specialized products, the company ensures quality, reliability, and compliance at every stage. Through this division, Arsh Group strengthens its global footprint while enabling seamless trade partnerships that benefit clients worldwide.",
    presence: "Dubai · Global markets",
    entity: "Arsh Bangalore General Trading LLC",
    focus: "Import, export & supply chain solutions",
    highlight: "Ethical cross-border trade",
  },
] as const;

/** @deprecated Use VERTICALS — kept for gradual migration clarity */
export const STRATEGIES = VERTICALS;

export const COMPANIES = [
  "Arsh Townships India Pvt. Ltd.",
  "Arsh Consumer Products Pvt. Ltd.",
  "Arsh Scrap Mart International Pvt. Ltd.",
  "Arsh Minerals & Energy Resources Pvt. Ltd.",
  "Arsh Royal Fragrances International Pvt. Ltd.",
  "Arsh Holiday Destinations Pvt. Ltd.",
  "Hotel Arsh Pavilion International Pvt. Ltd.",
  "Godfather Waste Management Pvt. Ltd.",
  "Godfather MultiVentures Private Limited",
  "Godfather Investment LLC, Dubai",
  "Arsh Bangalore General Trading LLC, Dubai",
] as const;

export const PHILANTHROPY = [
  {
    title: "Education",
    description:
      "Sponsoring schooling and skill development programs for underprivileged youth.",
  },
  {
    title: "Healthcare",
    description:
      "Supporting community health drives, clinics, and emergency medical care.",
  },
  {
    title: "Environment",
    description:
      "Promoting green practices, tree plantation, and renewable energy adoption.",
  },
  {
    title: "Entrepreneurship",
    description:
      "Funding and mentoring emerging entrepreneurs to build inclusive growth.",
  },
] as const;

export const AWARDS = [
  {
    title: "Dubai Kempegowda Business Award 2024",
    detail: "For excellence in global entrepreneurship.",
  },
  {
    title: "Sustainability Leadership",
    detail: "Recognized for sustainability leadership in waste management.",
  },
  {
    title: "Community Philanthropy Honors",
    detail: "Honored by community organizations for philanthropy and social upliftment.",
  },
  {
    title: "Real Estate Innovation",
    detail: "Multiple accolades for real estate innovation in India & UAE.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Arsh Townships delivers communities built for lasting value—thoughtful planning, eco-conscious design, and a clear commitment to residents and investors alike.",
    name: "Residential Partners",
    role: "Bangalore & Ayodhya Developments",
  },
  {
    quote:
      "In Dubai’s competitive market, personalized service and transparent brokerage make Godfather Investments a trusted advisor—not just a transaction partner.",
    name: "Property Clients",
    role: "Dubai Real Estate Advisory",
  },
  {
    quote:
      "Godfather Waste Management shows that waste can be a resource—innovative, scalable solutions that serve cities and create community impact.",
    name: "Municipal & Corporate Partners",
    role: "Waste Management Collaborations",
  },
] as const;

export const TIMELINE = [
  {
    year: "Vision",
    title: "Arsh Group Foundations",
    description:
      "Arsh Group established with a commitment to innovation, sustainability, and lasting value across diverse business sectors.",
  },
  {
    year: "Growth",
    title: "Multi-Vertical Expansion",
    description:
      "Expanded into real estate, trading, hospitality, consumer products, fragrances, mining, and professional services.",
  },
  {
    year: "Impact",
    title: "Environmental Stewardship",
    description:
      "Launched Godfather Waste Management to advance recycling, reuse, and sustainable urban waste solutions.",
  },
  {
    year: "Global",
    title: "Dubai Presence",
    description:
      "Strengthened international footprint through Godfather Investment LLC and Arsh Bangalore General Trading LLC in Dubai.",
  },
  {
    year: "2026",
    title: "SEBI Category II AIF Registration",
    description:
      "Godfather Investments registered as a Category II Alternative Investment Fund under SEBI (Registration No. IN/AIF2/26-27/2238), managed by Godfather MultiVentures Private Limited.",
  },
] as const;

export const RESEARCH_PROCESS = [
  {
    step: "01",
    title: "Opportunity Screening",
    description:
      "Identify structured real estate opportunities with reputed developers and strong demand fundamentals.",
  },
  {
    step: "02",
    title: "Regulatory Assessment",
    description:
      "Evaluate regulatory visibility, compliance requirements, and project approvals before capital commitment.",
  },
  {
    step: "03",
    title: "Due Diligence",
    description:
      "Conduct thorough analysis of developer track record, project economics, and market positioning.",
  },
  {
    step: "04",
    title: "Structured Investment",
    description:
      "Deploy capital through clearly defined investment structures aligned with fund mandate and investor interests.",
  },
  {
    step: "05",
    title: "Exit Execution",
    description:
      "Monitor progress and execute clearly defined exit strategies to deliver targeted returns.",
  },
] as const;

export const LEADERSHIP = [
  {
    name: "Mr. Mohammed Ameenuddin",
    role: "Founder & Chairman, Arsh Group of Companies",
    bio: "The driving force behind Arsh Group and Godfather Investments. As Founder & Chairman, his vision spans diversified enterprise and structured real estate investment through the SEBI-registered Category II AIF. He believes wealth must serve a greater purpose—uplifting people and creating lasting change through the Arsh Human Needs Foundation.",
    initials: "MA",
  },
] as const;

export const VALUES = [
  {
    title: "Integrity",
    description:
      "Ethical conduct and transparency in every transaction—trust over short-term gains.",
  },
  {
    title: "Innovation",
    description:
      "Forward-looking solutions across real estate, waste management, trade, and beyond.",
  },
  {
    title: "Sustainability",
    description:
      "Eco-conscious practices that protect communities and natural resources for the future.",
  },
  {
    title: "Responsibility",
    description:
      "Business never separate from social duty—education, healthcare, and inclusive growth.",
  },
] as const;

export const ACHIEVEMENTS = [
  { label: "Global entrepreneurship", detail: "Dubai Kempegowda Business Award 2024" },
  { label: "Sustainability leadership", detail: "Recognized in waste management" },
  { label: "Philanthropic impact", detail: "Arsh Human Needs Foundation initiatives" },
  { label: "Real estate excellence", detail: "Accolades across India & UAE" },
] as const;

export const STRATEGY_FAQS = [
  {
    question: "What is Godfather Investments?",
    answer:
      "Godfather Investments is a Category II Alternative Investment Fund registered under the SEBI (Alternative Investment Funds) Regulations, 2012. It is managed by Godfather MultiVentures Private Limited and structured as a Trust under the Indian Trusts Act, 1882.",
  },
  {
    question: "What is the SEBI registration number?",
    answer:
      "The fund is registered with SEBI under Registration No. IN/AIF2/26-27/2238 as a Category II Alternative Investment Fund.",
  },
  {
    question: "What is the investment strategy?",
    answer:
      "The fund invests in structured real estate opportunities with reputed developers, targeting projects with strong demand fundamentals, regulatory visibility, and clearly defined exit strategies.",
  },
  {
    question: "What sectors does Arsh Group operate in beyond the fund?",
    answer:
      "Arsh Group spans real estate development and brokerage, trading, hospitality, waste management, consumer products, fragrances, mining, and related business services across India and Dubai.",
  },
  {
    question: "How can I inquire about the fund or other verticals?",
    answer:
      "Use our contact form and select the relevant business interest. Our team will connect you with the appropriate division—whether the AIF, real estate, trading, or another vertical.",
  },
] as const;

export const CONTACT_FAQS = [
  {
    question: "How quickly will someone respond to my inquiry?",
    answer:
      "We aim to respond to all inquiries within one business day. Requests involving specific operating companies may take slightly longer as we route them to the right team.",
  },
  {
    question: "Do you serve clients outside India?",
    answer:
      "While our registered office is in Bengaluru, Arsh Group companies operate across India and Dubai through trading, real estate brokerage, and other verticals. Fund inquiries are handled from our Bengaluru office.",
  },
  {
    question: "Is an initial consultation complimentary?",
    answer:
      "Yes. An introductory conversation is complimentary and without obligation—an opportunity to understand your needs and explore how our companies can help.",
  },
] as const;

export const INTEREST_OPTIONS = [
  "Godfather Investments (AIF)",
  "Real Estate Development",
  "Real Estate Brokerage (Dubai)",
  "Trading & Import-Export",
  "Hospitality",
  "Waste Management",
  "Consumer Products",
  "Fragrances & Essential Oils",
  "Mining & Energy",
  "Philanthropy / Partnerships",
  "General Inquiry",
] as const;
