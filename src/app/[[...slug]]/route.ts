import { readFile } from "node:fs/promises";
import path from "node:path";

import type { NextRequest } from "next/server";

const MIRROR_ROOT = path.join(process.cwd(), "mirrored-site");
const PRIMARY_HOST = "www.xrysitomi.gr";
const MIRROR_PREFIX = "__mirror";
const BRAND_NAME = "Cornerstone Developments";
const HERO_IMAGE_PATH = "/images/cornerstone-generated-hero.webp";
const LOGO_IMAGE_PATH = "/images/cornerstone-logo-display.webp";
const SCROLLED_LOGO_IMAGE_PATH = "/images/Logo Black.webp";
const FACEBOOK_URL = "https://www.facebook.com/people/Xenora-Solutions/61586246383375/";
const INSTAGRAM_URL = "https://www.instagram.com/xenorasolutions.in/";
const LINKEDIN_URL = "https://www.linkedin.com/company/xenora-solutions/posts/?feedView=all";
const IMAGE_REPLACEMENTS: Array<[string, string, number, number]> = [
  ["xrysi-tomi-team-13", "/images/cornerstone-generated-planning.webp", 1536, 1024],
  ["home-xrysi-tomi-architects-2-1", "/images/cornerstone-generated-development.webp", 1693, 929],
  ["home-xrysi-tomi-2", "/images/cornerstone-generated-facade-detail.webp", 1024, 1536],
  ["home-process", "/images/cornerstone-generated-site-supervision.webp", 1672, 941],
  ["d-1", "/images/cornerstone-generated-interior-fitout.webp", 1536, 1024],
  ["home-xrysi-tomi-7", "/images/cornerstone-generated-handover.webp", 1536, 1024],
  ["home-team", "/images/cornerstone-generated-team.webp", 1536, 1024],
  ["byron-college-exterior-xrysi-tomi-architects-1", "/images/cornerstone-project-academy-campus.webp", 1536, 1024],
  ["skiathos-outdoor-xrysi-tomi-architects-1", "/images/cornerstone-project-azure-ridge-villas.webp", 1672, 941],
  ["office-industrial-xrysi-tomi-architects-1", "/images/cornerstone-project-meridian-works.webp", 1838, 856],
  ["psychiko-facade-xrysi-tomiarchitects-1", "/images/cornerstone-project-northline-triplex.webp", 1536, 1024],
  ["arachova-lodge-facade-xrysi-tomi-architects-1", "/images/cornerstone-project-alpine-crest-lodge.webp", 1535, 1024],
  ["BIG-SEE-AWARDS_1", "/images/cornerstone-generated-site-supervision.webp", 1672, 941],
  ["EK-APRIL-26_1", "/images/cornerstone-generated-team.webp", 1536, 1024],
  ["ktirio-jan-2026", "/images/cornerstone-generated-planning.webp", 1536, 1024],
  ["interiors-awards-2025-1", "/images/cornerstone-generated-handover.webp", 1536, 1024],
  ["ek-july-2024-1", "/images/cornerstone-generated-facade-detail.webp", 1024, 1536],
];

type ProjectAsset = {
  imagePath: string;
  processPath: string;
  width: number;
  height: number;
  processWidth: number;
  processHeight: number;
  matchers: string[];
  processMatchers: string[];
  slugs: string[];
};

const PROJECT_ASSETS: Record<string, ProjectAsset> = {
  academy: {
    imagePath: "/images/cornerstone-project-academy-campus.webp",
    processPath: "/images/cornerstone-project-academy-campus-process.webp",
    width: 1536,
    height: 1024,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["byron", "BYRON", "panagiotopoulos-high-school"],
    processMatchers: ["construction", "CONSTRUCTION"],
    slugs: ["byron-college-school-complex", "i-m-panagiotopoulos-high-school"],
  },
  villas: {
    imagePath: "/images/cornerstone-project-azure-ridge-villas.webp",
    processPath: "/images/cornerstone-project-azure-ridge-villas-process.webp",
    width: 1672,
    height: 941,
    processWidth: 1672,
    processHeight: 941,
    matchers: ["skiathos", "villas-rethimno"],
    processMatchers: ["construction"],
    slugs: ["private-villas-in-skiathos", "two-unit-building"],
  },
  works: {
    imagePath: "/images/cornerstone-project-meridian-works.webp",
    processPath: "/images/cornerstone-project-meridian-works-process.webp",
    width: 1838,
    height: 856,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["office-industrial", "industrial-office", "ALD", "ald_", "kar_", "ka_", "tech4u"],
    processMatchers: ["construction", "CONSTRUCTION", "1204X1605"],
    slugs: ["industrial-office-commercial-space", "ald-automotive-headquarters", "kariera-gr-athens-offices", "tech4u"],
  },
  triplex: {
    imagePath: "/images/cornerstone-project-northline-triplex.webp",
    processPath: "/images/cornerstone-project-northline-triplex-process.webp",
    width: 1536,
    height: 1024,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["psychiko", "psyhiko"],
    processMatchers: ["construction"],
    slugs: ["triplex-residence"],
  },
  lodge: {
    imagePath: "/images/cornerstone-project-alpine-crest-lodge.webp",
    processPath: "/images/cornerstone-project-alpine-crest-lodge-process.webp",
    width: 1535,
    height: 1024,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["arachova", "lodge", "Image-"],
    processMatchers: ["2-1", "Image-", "8", "9"],
    slugs: ["private-lodge"],
  },
  learning: {
    imagePath: "/images/cornerstone-project-horizon-learning-wing.webp",
    processPath: "/images/cornerstone-project-horizon-learning-wing-process.webp",
    width: 1536,
    height: 1024,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["im-panagiotopoulos-pallini", "im-junior-high"],
    processMatchers: ["construction"],
    slugs: ["i-m-panagiotopoulos-junior-high-school"],
  },
  courtyard: {
    imagePath: "/images/cornerstone-project-courtyard-residences.webp",
    processPath: "/images/cornerstone-project-courtyard-residences-process.webp",
    width: 1672,
    height: 941,
    processWidth: 1535,
    processHeight: 1024,
    matchers: ["chalandri"],
    processMatchers: ["construction"],
    slugs: ["residential-building"],
  },
  nautilus: {
    imagePath: "/images/cornerstone-project-nautilus-house.webp",
    processPath: "/images/cornerstone-project-nautilus-house-process.webp",
    width: 1597,
    height: 985,
    processWidth: 1535,
    processHeight: 1024,
    matchers: ["dnv", "DNV"],
    processMatchers: ["construction", "CONSTRUCTION"],
    slugs: ["dnv-maritime"],
  },
  elmstone: {
    imagePath: "/images/cornerstone-project-elmstone-house.webp",
    processPath: "/images/cornerstone-project-elmstone-house-process.webp",
    width: 1536,
    height: 1024,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["house-gerakas"],
    processMatchers: ["construction"],
    slugs: ["private-residence"],
  },
  hearth: {
    imagePath: "/images/cornerstone-project-hearth-table.webp",
    processPath: "/images/cornerstone-project-hearth-table-process.webp",
    width: 1536,
    height: 1024,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["mam-to-mam", "mamtomam", "21a3cf39", "kafkas", "liceaway", "martakis"],
    processMatchers: ["construction"],
    slugs: ["mam-to-mam", "kafkas-store", "liceaway", "martakis-tsekouras-quality-meats"],
  },
  parkview: {
    imagePath: "/images/cornerstone-project-parkview-renewal.webp",
    processPath: "/images/cornerstone-project-parkview-renewal-process.webp",
    width: 1536,
    height: 1024,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["anakainisi-diamerisma", "anakainisi-chaidari"],
    processMatchers: ["construction"],
    slugs: ["apartment-renovation"],
  },
  atlas: {
    imagePath: "/images/cornerstone-project-atlas-legal.webp",
    processPath: "/images/cornerstone-project-atlas-legal-process.webp",
    width: 1701,
    height: 925,
    processWidth: 1536,
    processHeight: 1024,
    matchers: ["law-firm", "law-office"],
    processMatchers: ["construction"],
    slugs: ["private-villas-in-skiathos-copy"],
  },
};

const PROJECT_TITLE_REPLACEMENTS: Array<[string, string]> = [
  ["Byron College", "Cornerstone Academy Campus"],
  ["Levanta Luxury Villas", "Azure Ridge Villas"],
  ["Industrial Office &amp; Commercial Space", "Meridian Works Campus"],
  ["Industrial Office & Commercial Space", "Meridian Works Campus"],
  ["Triplex Residence", "Northline Triplex"],
  ["Mountain Lodge", "Alpine Crest Lodge"],
  ["I.M. Panagiotopoulos Junior High School", "Horizon Learning Wing"],
  ["I.M. Panagiotopoulos High School", "Cornerstone Upper School"],
  ["Residential building", "Courtyard Residences"],
  ["Residential Building", "Courtyard Residences"],
  ["Oinoussian Diamond Shipping Corporation", "Nautilus House Offices"],
  ["Private Residence", "Elmstone Private House"],
  ["Mam to Mam", "Hearth &amp; Table Studio"],
  ["Apartment Renovation", "Parkview Apartment Renewal"],
  ["Law Firm Headquarters", "Atlas Legal Chambers"],
  ["ALD Automotive Headquarters", "Meridian Mobility Headquarters"],
  ["HUB Lighting &amp; Innovation by Kafkas", "Lumina Innovation Store"],
  ["Kariera.gr Offices", "Keystone Careers Offices"],
  ["Liceaway", "Wellcare Treatment Studio"],
  ["Martakis Tsekouras Quality Meats", "Prime Butcher Hall"],
  ["Dual Villas", "Twin Court Villas"],
  ["Tech4U", "Signal Tech Offices"],
];

const PERSPECTIVE_IMAGE_REPLACEMENTS: Array<[string, string, number, number]> = [
  ["home-xrysi-tomi-architects-2-1", "/images/cornerstone-perspective-cost-certainty.webp", 1536, 1024],
  ["BIG-SEE-AWARDS_1", "/images/cornerstone-perspective-cost-certainty.webp", 1536, 1024],
  ["EK-APRIL-26_1", "/images/cornerstone-perspective-buildability.webp", 1536, 1024],
  ["ktirio-jan-2026", "/images/cornerstone-perspective-site-reading.webp", 1535, 1024],
  ["interiors-awards-2025-1", "/images/cornerstone-perspective-interior-package.webp", 1619, 972],
  ["ek-july-2024-1", "/images/cornerstone-perspective-material-samples.webp", 1564, 1006],
  ["ek-july-202-248-1", "/images/cornerstone-perspective-coordination.webp", 1536, 1024],
  ["green-2025-1", "/images/cornerstone-perspective-concept-detail.webp", 1619, 972],
  ["interiors-awards-2024-1-1", "/images/cornerstone-perspective-handover.webp", 1536, 1024],
  ["ktirio-03-1", "/images/cornerstone-perspective-retrofit-character.webp", 1536, 1024],
  ["june-2023-1", "/images/cornerstone-perspective-site-supervision.webp", 1536, 1024],
  ["interview-june-2023-4", "/images/cornerstone-perspective-documentation.webp", 1536, 1024],
  ["interiors-awards-2024-1", "/images/cornerstone-perspective-site-constraints.webp", 1536, 1024],
];

const ARTICLE_DETAIL_IMAGE_REPLACEMENTS: Record<string, Array<[string, string, number, number]>> = {
  "/awards/interiors-awards-2025-gold-copy": [
    ["BIG-SEE-AWARDS_1", "/images/cornerstone-article-award-campus-model.webp", 941, 1672],
    ["BYRON_1820WIDE-ΦΩΤΟ-ΜΕ-ΤΕΧΤ-ΔΕΞΙΑ", "/images/cornerstone-article-construction-exterior.webp", 1536, 1024],
    ["interiors-awards-2025-1", "/images/cornerstone-article-interior-standards.webp", 864, 1821],
    ["green-2025-1", "/images/cornerstone-article-facade-detail.webp", 1536, 1024],
    ["interiors-awards-2024-1-1", "/images/cornerstone-article-finished-interior.webp", 1619, 971],
  ],
  "/news/featured-in-ek-magazine-apr2026-the-workplace-issue": [
    ["EK-APRIL-26_1", "/images/cornerstone-article-workplace-fitout.webp", 1536, 1024],
    ["1", "/images/cornerstone-article-workplace-fitout.webp", 1536, 1024],
    ["2", "/images/cornerstone-article-workplace-coordination.webp", 1536, 1024],
    ["ktirio-jan-2026", "/images/cornerstone-article-site-reading.webp", 1536, 1024],
    ["ek-july-2024-1", "/images/cornerstone-article-material-decisions.webp", 1536, 1024],
    ["ek-july-202-248-1", "/images/cornerstone-perspective-coordination.webp", 1536, 1024],
  ],
  "/news/featured-in-ktirio-magazine-jan2026": [
    ["ktirio-jan-2026", "/images/cornerstone-article-site-reading.webp", 1536, 1024],
    ["BYRON-COLLEGE-ktirio-_1", "/images/cornerstone-article-site-reading.webp", 1536, 1024],
    ["BYRON-COLLEGE-ktirio-_2", "/images/cornerstone-article-construction-exterior.webp", 1536, 1024],
    ["BYRON-COLLEGE-ktirio-_3", "/images/cornerstone-article-construction-interior-shell.webp", 1536, 1024],
    ["BYRON-COLLEGE-ktirio-_4", "/images/cornerstone-article-facade-detail.webp", 1536, 1024],
    ["EK-APRIL-26_1", "/images/cornerstone-article-workplace-fitout.webp", 1536, 1024],
    ["ek-july-2024-1", "/images/cornerstone-article-material-decisions.webp", 1536, 1024],
    ["ek-july-202-248-1", "/images/cornerstone-perspective-coordination.webp", 1536, 1024],
  ],
  "/news/featured-in-ek-290": [
    ["ek-july-2024-1", "/images/cornerstone-article-interior-standards.webp", 864, 1821],
    ["ek-july-2024-2", "/images/cornerstone-article-material-decisions.webp", 1536, 1024],
    ["EK-APRIL-26_1", "/images/cornerstone-article-workplace-fitout.webp", 1536, 1024],
    ["ktirio-jan-2026", "/images/cornerstone-article-site-reading.webp", 1536, 1024],
    ["ek-july-202-248-1", "/images/cornerstone-perspective-coordination.webp", 1536, 1024],
  ],
};

const PERSPECTIVE_CONTENT_REPLACEMENTS: Array<[string, string]> = [
  ["The stories behind our projects. From bold visions to thoughtful details, these stories reflect our passion for creating spaces that matter.", "Practical notes from Cornerstone Developments on design, construction, budgets, materials, site coordination, and the decisions that make premium projects easier to deliver."],
  ["BIG SEE AWARDS 2026", "Cost Certainty Starts Before the First Pour"],
  ["Featured in EK Magazine Apr2026 The Workplace Issue", "Designing for Buildability"],
  ["Featured in KTIRIO Magazine Jan2026", "Reading a Site Before Drawing"],
  ["Interiors Awards 2025 - Gold", "The Interior Package That Protects the Programme"],
  ["Featured in EK Magazine #290", "Why Material Samples Belong in the Schedule"],
  ["Featured in EK Magazine #248", "Coordination Meetings That Actually Move Work"],
  ["Green Brand Awards 2025 - Silver", "From Concept Image to Construction Detail"],
  ["Interiors Awards 2024 - Bronze", "What a Calm Handover Looks Like"],
  ["Featured in KTIRIO-Renovations Magazine #03", "Retrofit Work Without Losing the Existing Character"],
  ["Featured in EK Magazine #278", "Site Supervision as a Design Tool"],
  ["Interview for EK Magazine #278", "The Hidden Value of Good Documentation"],
  ["Interiors Awards 2023 - Bronze", "When Site Constraints Improve the Design"],
  ["April 24, 2026", "June 12, 2026"],
  ["January 13, 2026", "May 28, 2026"],
  ["May 1, 2025", "May 14, 2026"],
  ["September 13, 2024", "April 30, 2026"],
  ["June 1, 2020", "April 18, 2026"],
  ["August 10, 2025", "April 4, 2026"],
  ["May 7, 2024", "March 21, 2026"],
  ["August 22, 2024", "March 7, 2026"],
  ["June 16, 2023", "February 22, 2026"],
  ["June 1, 2023", "February 8, 2026"],
  ["May 20, 2023", "January 25, 2026"],
  ["(&nbsp;Awards&nbsp;)", "(&nbsp;Process&nbsp;)"],
  ["(&nbsp;News&nbsp;)", "(&nbsp;Notes&nbsp;)"],
  ["(&nbsp;Interviews&nbsp;)", "(&nbsp;Field Notes&nbsp;)"],
  ["( Awards)", "( Process)"],
  ["( News)", "( Notes)"],
  ["( Interviews)", "( Field Notes)"],
];

const ABOUT_IMAGE_REPLACEMENTS: Array<[string, string, number, number]> = [
  ["home-xrysi-tomi-3", "/images/cornerstone-about-values.webp", 1023, 1537],
  ["home-xrysi-tomi-9", "/images/cornerstone-about-ethos.webp", 1024, 1536],
  ["lummi-Focused-Collaboration", "/images/cornerstone-about-collaboration.webp", 1693, 929],
  ["f-1", "/images/cornerstone-about-leadership.webp", 1024, 1536],
  ["c", "/images/cornerstone-about-coordination.webp", 1254, 1254],
  ["a", "/images/cornerstone-about-craft.webp", 1254, 1254],
  ["b", "/images/cornerstone-about-handover.webp", 1254, 1254],
];

const ABOUT_CONTENT_REPLACEMENTS: Array<[string, string]> = [
  ["About Us", "About Cornerstone"],
  ["About us - Cornerstone Developments", "About Cornerstone - Cornerstone Developments"],
  ["25+ years of<br /> building with balance", "Experience-led<br /> design &amp; build"],
  ["A quarter century of ideas, spaces, and structures. For 25 years, Golden Ratio has stood at the intersection of design and construction — shaping homes, workplaces, and environments with intention and care.", "Cornerstone Developments brings design thinking and construction discipline into one accountable process. We plan clearly, build carefully, and guide each project from first conversation to final handover with calm precision."],
  ["Our values & strength", "Built on delivery discipline"],
  ["Founded in 1999, Golden Ratio is a family-led company of engineers and architects, working across design and construction. Our strength lies in the collective — a team of specialists from different disciplines, aligned by a shared mindset and a hands-on approach.", "We exist for clients who want confidence before work begins and clarity while it moves. Our team combines design coordination, technical review, procurement planning, site supervision, and finish control so each decision supports the build."],
  ["We believe in the Golden Ratio (Chrysi Tomi in Greek) not just as a design principle, but as a way of thinking. Every space we create seeks that perfect balance — between form and function, vision and execution, concept and context. This is where ideas take shape. This is where things are built right.", "Every Cornerstone project is shaped around practical elegance: spaces that look refined, function naturally, and stand up to everyday use. We value honest budgets, realistic timelines, careful detailing, and communication that keeps clients informed without noise."],
  ["Design ethos", "How we build"],
  ["We design with intention — nothing extra, nothing missing. Form follows function, but it also follows feelings. Each space is shaped by context, guided by use, and built to last. We value clarity, proportion, and quiet detail. Not trends — but timeless principles. Not statements, but solutions that speak for themselves. Good design doesn’t shout. It simply works.", "We approach every brief as both a design challenge and a construction responsibility. The best result is not only beautiful on completion day; it is coordinated, buildable, maintainable, and resolved before it reaches site. That is why our process is deliberate, collaborative, and grounded in experience."],
  ["Principles", "Standards"],
  ["Put people first", "Plan before building"],
  ["Sustainability &amp; Smart Building", "Coordinate every discipline"],
  ["Aesthetic Meets Function", "Finish with accountability"],
  ["A Multidisciplinary Team", "One accountable team"],
  ["We bring together architects, civil engineers, structural experts, and project managers — each with a deep understanding of their craft. Different skill sets, one shared mindset. Our strength lies in collaboration: ideas move across disciplines, solutions are built from multiple angles.", "Our work brings together design leads, construction managers, engineers, procurement specialists, site supervisors, and finishing teams. Each role sees the project from a different angle, but the responsibility is shared: deliver a refined result without losing control of the details."],
  ["Design and construction don’t happen in silos — and neither do we. Working as one team means we think holistically, act precisely, and deliver seamlessly. From concept to completion.", "Clients do not need fragmented advice or disconnected handoffs. They need one team that can listen, resolve, schedule, cost, construct, and hand over with care. That is the Cornerstone way of working."],
  ["The team members", "The delivery team"],
  ["Bakas Konstantinos", "Design &amp; Build Director"],
  ["CEO & Civil Engineer", "PROJECT LEADERSHIP"],
  ["Bakas Alexios", "Construction Director"],
  ["Vice President", "SITE DELIVERY"],
  ["Mechanical Engineer", "BUILDING SYSTEMS"],
  ["Bakas Michail", "Design Lead"],
  ["Board Member", "DESIGN REVIEW"],
  ["MA Architect", "SPATIAL STRATEGY"],
  ["Bakas Dimitrios", "Technical Manager"],
  ["Civil Engineer NTUA", "STRUCTURE + COMPLIANCE"],
  ["Law UOA", "CONTRACT COORDINATION"],
  ["Charambopoulos Fotis", "Commercial Manager"],
  ["Financial Director", "BUDGET CONTROL"],
  ["Folia Chara", "Architecture Coordinator"],
  ["Architect Engineer NTUA", "DRAWINGS + DETAILING"],
  ["Gkika Tessy", "Project Architect"],
  ["Architect Engineer UoP", "DESIGN COORDINATION"],
  ["Christoforidou Despina", "Interior Delivery Lead"],
  ["Interior designer, 3d Visualizer", "FINISHES + FF&E"],
  ["Kokkolas Alexandros", "Brand &amp; Documentation"],
  ["Graphic Designer", "PRESENTATION SYSTEMS"],
  ["Karatzaferi Demi", "Site Content Lead"],
  ["Photographer", "PROGRESS RECORDS"],
  ["We grow together", "Build with us"],
  ["Send us your CV", "Send your portfolio"],
  ["Recognition", "Delivery standards"],
  ["Year", "Stage"],
  ["Award", "Capability"],
  ["Project", "Outcome"],
  ["Interiors Awards 2025 - Gold", "Pre-construction clarity"],
  ["Law Firm Headquarters", "Scope, cost, and sequence aligned before site start"],
  ["Green Brand Awards 2025 - Silver", "Responsible material choices"],
  ["HUB Lighting & Innovation Center, Thessaloniki", "Efficient systems and durable finish strategy"],
  ["Interiors Awards 2024 - Bronze", "Adaptive construction planning"],
  ["Old Bank Building into Hotel in Rethymnon, Crete", "Complex conversion delivered with controlled detailing"],
  ["Interiors Awards 2023 - Bronze", "Client experience"],
  ["Interactive Art Exhibition Space", "A smoother path from brief to handover"],
  ["Interiors Awards 2022 - Silver", "Programme control"],
  ["School Campus in Pallini, Attica", "Milestones protected through active supervision"],
  ["LIT Lighting Design Awards - 2021", "Technical coordination"],
  ["Athenian house in Chalandri", "Services, structure, and finishes resolved together"],
  ["Interiors Awards 2021 - Bronze", "Site craftsmanship"],
  ["Meatmarket in Vrilissia, Athens", "Clean execution with measured quality checks"],
  ["Interiors Awards 2020 - Bronze", "Buildability review"],
  ["High School Building in Pallini", "Design intent translated into reliable construction"],
  ["Residential Development Awards 2020 - Silver", "Handover discipline"],
  ["Apartment Renovation", "Final details completed with care and accountability"],
  ["IDEA TOPS 2015- International Space Design Award", "Long-term value"],
  ["Golden Ratio Headquarters", "Spaces planned to perform beyond completion"],
];

const CONTENT_REPLACEMENTS: Array<[string, string]> = [
  ["Xrysi Tomi - Golden Ratio Engineers &amp; Architects", "Cornerstone Developments - Design &amp; Build"],
  ["Cornerstone Developments - Cornerstone Developments Engineers &amp; Architects", "Cornerstone Developments - Design &amp; Build"],
  ["Cornerstone Developments - Cornerstone Developments Design &amp; Build", "Cornerstone Developments - Design &amp; Build"],
  ["Engineers &amp; Architects", "Design &amp; Build"],
  ["Engineers & Architects", "Design & Build"],
  ["Golden Ratio is a company of engineers &amp; architects, working across design and construction. We do Architecture, Construction &amp; Interior Design", "Cornerstone Developments delivers premium design, build, and construction services with experienced project leadership from concept to handover."],
  ["Golden Ratio is a company of engineers & architects, working across design and construction. We do Architecture, Construction & Interior Design", "Cornerstone Developments delivers premium design, build, and construction services with experienced project leadership from concept to handover."],
  ["Collective<br /> Architecture", "Design &amp; Build<br /> Excellence"],
  ["Where form<br /> meets function", "Construction<br /> with certainty"],
  ["Founded in 1999, Golden Ratio is a family-led company of engineers and architects, working across design and construction. Our strength lies in the collective — a team of specialists from different disciplines, aligned by a shared mindset and a hands-on approach.", "Cornerstone Developments is a design and build company shaped by construction experience, technical discipline, and a clear commitment to premium delivery. Our strength lies in coordinated teams — designers, engineers, site leaders, and craftspeople working as one."],
  ["25 Years of building with balance", "Experience built into every stage"],
  ["A quarter century of ideas, spaces, and structures. For 25 years, Golden Ratio has stood at the intersection of design and construction — shaping homes, workplaces, and environments with intention and care.", "From early feasibility to final handover, Cornerstone Developments brings clarity to complex projects. We align budgets, timelines, approvals, materials, and site execution so every decision supports the finished build."],
  ["What began as a family-driven studio in 1999 has grown into a trusted name in architecture and building, defined by collaboration, craft, and the pursuit of balance. We’re proud of what we’ve built — and what’s next.", "Our work is defined by practical experience, refined detailing, and a premium service mindset. We build lasting residential, commercial, and mixed-use spaces with measured planning and dependable delivery."],
  ["From first sketch to final build, we think holistically. We listen. We solve. We refine. The result: architecture that stands, functions, and lasts.", "From first site review to final build, we manage the full journey. We plan, coordinate, construct, and refine so clients experience a calmer process and a result built to perform."],
  ["Study + supervision", "Feasibility + planning"],
  ["Interior Design", "Design + interiors"],
  ["Renovations", "Renovations + upgrades"],
  ["Small-scale projects", "Construction management"],
  ["Processing files", "Permits + approvals"],
  ["Press / Talks / Interviews", "Handover + aftercare"],
  ["Our process", "Our process"],
  ["Our team", "Our experience"],
  ["Featured Projects", "Selected developments"],
  ["Featured projects", "Selected developments"],
  ["View all projects", "View selected work"],
  ["Stories", "Insights"],
  ["Discover all posts", "View insights"],
  ["Byron College", "Cornerstone Academy Campus"],
  ["Levanta Luxury Villas", "Azure Ridge Villas"],
  ["Industrial Office &amp; Commercial Space", "Meridian Works Campus"],
  ["Industrial Office & Commercial Space", "Meridian Works Campus"],
  ["Triplex Residence", "Northline Triplex"],
  ["Mountain Lodge", "Alpine Crest Lodge"],
  ["BIG SEE AWARDS 2026", "Design-Build Delivery"],
  ["Featured in EK Magazine Apr2026 The Workplace Issue", "Inside a Premium Build Process"],
  ["Featured in KTIRIO Magazine Jan2026", "Planning Before Construction"],
  ["Interiors Awards 2025 - Gold", "Interior Delivery Standards"],
  ["Featured in EK Magazine #290", "Experience on Site"],
  ["Let's work together", "Let’s build with certainty"],
  ["What’s your big idea?<br /> We’re listening.", "Ready to build?<br /> We’re listening."],
  ["Send us an email", "Start a conversation"],
  ["Your message", "Project details"],
  ["Type here", "Tell us about your site, timeline, scope, and goals"],
  ["Send Request", "Send Enquiry"],
  ["Full name", "Full name"],
  ["Get in Touch", "Get in touch"],
  ["All rights reserved &copy; 2025-2026 Cornerstone Developments", "All rights reserved &copy; 2025-2026 Cornerstone Developments"],
];
const MIRRORED_HOSTS = new Set([
  PRIMARY_HOST,
  "cdn-cookieyes.com",
  "www.googletagmanager.com",
]);

const CONTENT_TYPES: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

export const dynamic = "force-dynamic";

type RouteParams = {
  slug?: string[];
};

function getCandidatePaths(relativePath: string, search: string): string[] {
  if (!relativePath) {
    return ["index.html"];
  }

  const normalized = relativePath.replace(/^\/+|\/+$/g, "");
  const hasExtension = path.extname(normalized) !== "";
  const querySuffix = search ? `?${search}` : "";

  if (hasExtension) {
    return [normalized + querySuffix, normalized];
  }

  return [
    `${normalized}/index.html`,
    `${normalized}.html`,
    normalized,
    `${normalized}/index.html${querySuffix}`,
    `${normalized}.html${querySuffix}`,
    normalized + querySuffix,
  ];
}

function sanitizePath(input: string): string {
  const decoded = input
    .split("/")
    .map((segment) => decodeURIComponent(segment))
    .join("/");
  const normalized = path.posix.normalize(`/${decoded}`).replace(/^\/+/, "");

  if (normalized.startsWith("..")) {
    throw new Error("Invalid path traversal");
  }

  return normalized;
}

function getContentType(filePath: string): string {
  return CONTENT_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

function getFallbackPaths(relativePath: string): string[] {
  const fallbacks: string[] = [];

  if (relativePath.endsWith(".jpg.webp") || relativePath.endsWith(".png.webp")) {
    fallbacks.push(relativePath.replace(/\.webp$/, ""));
  }

  if (relativePath.endsWith(".webmanifest.html")) {
    fallbacks.push(relativePath.replace(/\.html$/, ""));
  }

  if (relativePath.endsWith(".webmanifest")) {
    fallbacks.push(`${relativePath}.html`);
  }

  return fallbacks;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function rewriteImageFamily(html: string, family: string, imagePath: string, width: number, height: number): string {
  const escapedFamily = escapeRegExp(family);
  const uploadPathPattern = new RegExp(
    `(?:https?:)?(?:\\\\/\\\\/|//)?(?:www\\.xrysitomi\\.gr)?(?:\\\\/|/)wp-content(?:\\\\/|/)uploads(?:\\\\/|/)${escapedFamily}(?:-[0-9]+x[0-9]+)?\\.(?:jpg|jpeg|png)(?:\\.webp)?`,
    "g",
  );
  const relativePathPattern = new RegExp(
    `wp-content/uploads/${escapedFamily}(?:-[0-9]+x[0-9]+)?\\.(?:jpg|jpeg|png)(?:\\.webp)?`,
    "g",
  );

  return html
    .replace(uploadPathPattern, imagePath)
    .replace(relativePathPattern, imagePath)
    .replace(new RegExp(`alt="[^"]*${escapedFamily}[^"]*"`, "g"), `alt="${BRAND_NAME} project image"`)
    .replace(new RegExp(`width="[0-9]+" height="[0-9]+"(?=[^>]*${escapeRegExp(imagePath)})`, "g"), `width="${width}" height="${height}"`);
}

function getProjectAssetEntryBySlug(pathname: string): [string, ProjectAsset] | null {
  const slug = pathname.replace(/\/+$/, "").split("/")[2] ?? "";

  for (const entry of Object.entries(PROJECT_ASSETS)) {
    const [, asset] = entry;
    if (asset.slugs.includes(slug)) {
      return entry;
    }
  }

  return null;
}

function getProjectAssetEntryByFamily(family: string): [string, ProjectAsset] | null {
  for (const entry of Object.entries(PROJECT_ASSETS)) {
    const [, asset] = entry;
    if (asset.matchers.some((matcher) => family.includes(matcher))) {
      return entry;
    }
  }

  return null;
}

function isProcessFamily(family: string, asset: ProjectAsset): boolean {
  return asset.processMatchers.some((matcher) => family.includes(matcher));
}

function getInteriorPath(asset: ProjectAsset): string {
  return asset.imagePath.replace(/\.webp$/, "-interior.webp");
}

function getDesignVariants(asset: ProjectAsset): string[] {
  return [asset.imagePath, getInteriorPath(asset), asset.processPath];
}

function getProcessVariants(assetKey: string, asset: ProjectAsset): string[] {
  const siblingProcessImages = Object.entries(PROJECT_ASSETS)
    .filter(([key]) => key !== assetKey)
    .map(([, projectAsset]) => projectAsset.processPath);

  return [asset.processPath, ...siblingProcessImages];
}

function rewriteProjectPage(html: string, pathname: string): string {
  const isProjectIndex = pathname.replace(/\/+$/, "") === "/projects";
  const isProjectDetail = pathname.startsWith("/project/");

  if (!isProjectIndex && !isProjectDetail) {
    return html;
  }

  const fallbackEntry = isProjectDetail ? getProjectAssetEntryBySlug(pathname) : null;
  const assignedFamilies = new Map<string, string>();
  const designCounters = new Map<string, number>();
  const processCounters = new Map<string, number>();
  const uploadPathPattern = new RegExp(
    `(?:https?:)?(?:\\\\/\\\\/|//)?(?:www\\.xrysitomi\\.gr)?(?:\\\\/|/)wp-content(?:\\\\/|/)uploads(?:\\\\/|/)([^"'\\s,)]+?)(?:-[0-9]+x[0-9]+)?\\.(?:jpg|jpeg|png)(?:\\.webp)?`,
    "g",
  );
  const relativePathPattern = new RegExp(
    `wp-content/uploads/([^"'\\s,)]+?)(?:-[0-9]+x[0-9]+)?\\.(?:jpg|jpeg|png)(?:\\.webp)?`,
    "g",
  );

  const replaceProjectUpload = (match: string, family: string) => {
    if (family === "logo" || family.startsWith("logo.")) {
      return match;
    }

    const existingAssignment = assignedFamilies.get(family);
    if (existingAssignment) {
      return existingAssignment;
    }

    const entry = getProjectAssetEntryByFamily(family) ?? fallbackEntry;
    if (!entry) {
      return match;
    }

    const [assetKey, asset] = entry;
    const isProcess = isProcessFamily(family, asset);
    const counters = isProcess ? processCounters : designCounters;
    const variants = isProcess ? getProcessVariants(assetKey, asset) : getDesignVariants(asset);
    const counterKey = isProcess ? `${assetKey}:process` : `${assetKey}:design`;
    const index = counters.get(counterKey) ?? 0;
    const replacement = variants[index % variants.length];

    counters.set(counterKey, index + 1);
    assignedFamilies.set(family, replacement);

    return replacement;
  };

  let nextHtml = html.replace(uploadPathPattern, replaceProjectUpload).replace(relativePathPattern, replaceProjectUpload);

  for (const [from, to] of PROJECT_TITLE_REPLACEMENTS) {
    nextHtml = nextHtml.replaceAll(from, to);
  }

  if (isProjectIndex) {
    nextHtml = nextHtml.replaceAll("/images/cornerstone-generated-development.webp", PROJECT_ASSETS.academy.imagePath);
  }

  return nextHtml
    .replace(
      /<source type="image\/webp" srcset="([^"]*\/images\/cornerstone-project-[^"]*\.webp[^" ]*)">/g,
      '<source type="image/webp" srcset="$1">',
    )
    .replace(/alt="[^"]*Cornerstone Developments[^"]*"/g, `alt="${BRAND_NAME} project image"`);
}

function rewritePerspectivesPage(html: string, pathname: string): string {
  if (pathname.replace(/\/+$/, "") !== "/perspectives") {
    return html;
  }

  let nextHtml = html;

  for (const [family, imagePath, width, height] of PERSPECTIVE_IMAGE_REPLACEMENTS) {
    nextHtml = rewriteImageFamily(nextHtml, family, imagePath, width, height);
  }

  for (const [from, to] of PERSPECTIVE_CONTENT_REPLACEMENTS) {
    nextHtml = nextHtml.replaceAll(from, to);
  }

  return nextHtml
    .replace(
      /<nav class="grid-p flex gap flex-vac flex-end rg-sm pt-1 uppercase mb-96 tab-horizontal-scroll">[\s\S]*?<\/nav>/,
      "",
    )
    .replace(
      /<source type="image\/webp" srcset="([^"]*\/images\/cornerstone-perspective-[^"]*\.webp[^" ]*)">/g,
      '<source type="image/webp" srcset="$1">',
    )
    .replace(/alt="[^"]*Cornerstone Developments[^"]*"/g, `alt="${BRAND_NAME} perspective image"`);
}

function rewriteArticleDetailImages(html: string, pathname: string): string {
  const normalizedPathname = pathname.replace(/\/+$/, "");
  const replacements = ARTICLE_DETAIL_IMAGE_REPLACEMENTS[normalizedPathname];

  if (!replacements) {
    return html;
  }

  let nextHtml = html;

  for (const [family, imagePath, width, height] of replacements) {
    nextHtml = rewriteImageFamily(nextHtml, family, imagePath, width, height);
  }

  return nextHtml
    .replace(
      /<source type="image\/webp" srcset="([^"]*\/images\/cornerstone-article-[^"]*\.webp[^" ]*)">/g,
      '<source type="image/webp" srcset="$1">',
    )
    .replace(/alt="[^"]*Cornerstone Developments[^"]*"/g, `alt="${BRAND_NAME} article image"`);
}

function rewriteHeroImage(html: string): string {
  const heroImage = HERO_IMAGE_PATH;

  return html
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1-2500x1375.jpg.webp", heroImage)
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1-1200x660.jpg.webp", heroImage)
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1-600x400.jpg.webp", heroImage)
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1.jpg.webp", heroImage)
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1-2500x1375.jpg", heroImage)
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1-1200x660.jpg", heroImage)
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1-600x400.jpg", heroImage)
    .replaceAll("wp-content/uploads/xrysi-tomi-background-1.jpg", heroImage)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1-2500x1375.jpg.webp`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1-1200x660.jpg.webp`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1-600x400.jpg.webp`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1.jpg.webp`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1-2500x1375.jpg`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1-1200x660.jpg`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1-600x400.jpg`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(`${PRIMARY_HOST}/wp-content/uploads/xrysi-tomi-background-1.jpg`, `${PRIMARY_HOST}${heroImage}`)
    .replaceAll(
      "https:\\/\\/www.xrysitomi.gr\\/wp-content\\/uploads\\/xrysi-tomi-background-1.jpg",
      heroImage.replaceAll("/", "\\/"),
    )
    .replaceAll("\"width\":4000,\"height\":2200", "\"width\":1602,\"height\":981")
    .replaceAll("width=\"4000\" height=\"2200\"", "width=\"1602\" height=\"981\"")
    .replace(/https?:\/\/[^"'\s]+\/\/images\/cornerstone-generated-hero\.webp/g, heroImage)
    .replace(
      /<source type="image\/webp" srcset="([^"]*\/images\/cornerstone-generated-hero\.webp[^" ]*)">/g,
      '<source type="image/webp" srcset="$1">',
    );
}

function rewriteProjectImages(html: string): string {
  let nextHtml = html;

  for (const [family, imagePath, width, height] of IMAGE_REPLACEMENTS) {
    nextHtml = rewriteImageFamily(nextHtml, family, imagePath, width, height);
  }

  return nextHtml.replace(
    /<source type="image\/webp" srcset="([^"]*\/images\/cornerstone-[^"]*\.webp[^" ]*)">/g,
    '<source type="image/webp" srcset="$1">',
  );
}

function rewriteAboutPage(html: string): string {
  let nextHtml = html;

  for (const [family, imagePath, width, height] of ABOUT_IMAGE_REPLACEMENTS) {
    nextHtml = rewriteImageFamily(nextHtml, family, imagePath, width, height);
  }

  for (const [from, to] of ABOUT_CONTENT_REPLACEMENTS) {
    nextHtml = nextHtml.replaceAll(from, to);
  }

  return nextHtml
    .replace(
      /<source type="image\/webp" srcset="([^"]*\/images\/cornerstone-about-[^"]*\.webp[^" ]*)">/g,
      '<source type="image/webp" srcset="$1">',
    )
    .replaceAll("About Cornerstone - Cornerstone Developments", "About Cornerstone - Cornerstone Developments")
    .replaceAll("25+ years of building with balance", "Experience-led design &amp; build");
}

function rewriteContactPage(html: string): string {
  const officeMapUrl =
    "https://www.google.com/maps/search/?api=1&query=30%20Hudson%20Yards%2C%20New%20York%2C%20NY%2010001";
  const officeAddressMarkup = `<a href="${officeMapUrl}" target="_blank" rel="nofollow noopener noreferrer">30 Hudson Yards</a><br /> New York, NY 10001`;
  const contactImageMarkup = `<article class="pb-80 cornerstone-contact-image-wrap" aria-hidden="true"><img class="w-100 db cornerstone-contact-image" src="/images/cornerstone-contact-studio.webp" alt="" width="1054" height="1492" decoding="async" loading="lazy" /></article>`;

  return html
    .replaceAll("Contact - Cornerstone Developments", "Contact - Cornerstone Developments")
    .replaceAll(
      "Contact Golden Ratio Architects. info@xrysitomi.gr, tel: +30 210 613 1174",
      "Contact Cornerstone Developments for design, construction, and project delivery enquiries. studio@cornerstonedevelopments.com, tel: +1 212 555 0184",
    )
    .replaceAll(
      "Contact Cornerstone Developments. info@xrysitomi.gr, tel: +30 210 613 1174",
      "Contact Cornerstone Developments for design, construction, and project delivery enquiries. studio@cornerstonedevelopments.com, tel: +1 212 555 0184",
    )
    .replaceAll("What’s your big idea?<br /> We’re listening.", "Let’s shape what<br /> comes next.")
    .replaceAll("Get in Touch", "Start a Conversation")
    .replaceAll("Send us an email", "Project enquiries")
    .replaceAll("Send Request", "Send Enquiry")
    .replaceAll("Type here", "Tell us about your site, scope, timeline, and ambitions")
    .replaceAll(
      '<section class="dg grid-auto gap-fs pb-40 tabs-db"><article class="pb-80">',
      `<section class="dg grid-1-2 gap-fs pb-80 tabs-db cornerstone-contact-form-section">${contactImageMarkup}<article class="pb-80 cornerstone-contact-form">`,
    )
    .replace(
      /<article class="pb-80"><div class="map-container relative overflow ml-auto tabs-ml"[\s\S]*?<\/div><\/div><\/article>/,
      "",
    )
    .replaceAll(
      '<p><a href="https://maps.app.goo.gl/6Rim2MbsqY71yoZ69" target="_blank" rel="nofollow noopener noreferrer">Aiantos 4</a><br /> Vrilissia, 15235</p>',
      `<p>${officeAddressMarkup}</p>`,
    )
    .replaceAll(
      '<a href="mailto:info@xrysitomi.gr" class="relative di hover-underline">info@xrysitomi.gr</a>',
      '<a href="mailto:studio@cornerstonedevelopments.com" class="relative di hover-underline">studio@cornerstonedevelopments.com</a>',
    )
    .replaceAll(
      '<a href="tel:+30 210 613 1174" class="relative di hover-underline">+30 210 613 1174</a>',
      '<a href="tel:+12125550184" class="relative di hover-underline">+1 212 555 0184</a>',
    )
    .replaceAll(
      '<a href="tel:+30 210 613 1174" class="di relative hover-underline">+30 210 613 1174</a>',
      '<a href="tel:+12125550184" class="di relative hover-underline">+1 212 555 0184</a>',
    )
    .replaceAll(
      '<a href="mailto:info@xrysitomi.gr" class="link-underlined relative di">info@xrysitomi.gr</a>',
      '<a href="mailto:studio@cornerstonedevelopments.com" class="link-underlined relative di">studio@cornerstonedevelopments.com</a>',
    )
    .replaceAll(
      '"email": "info@xrysitomi.gr", "telephone": "+30 210 613 1174"',
      '"email": "studio@cornerstonedevelopments.com", "telephone": "+1 212 555 0184"',
    )
    .replaceAll('"addressCountry": "GR"', '"addressCountry": "US"')
    .replaceAll('"addressRegion": "Attiki"', '"addressRegion": "NY"')
    .replaceAll('"addressLocality": "Vrilissia"', '"addressLocality": "New York"')
    .replaceAll('"postalCode": "15238"', '"postalCode": "10001"')
    .replaceAll('"streetAddress": "Aiantos 4"', '"streetAddress": "30 Hudson Yards"')
    .replaceAll('"latitude": "38.03836932191143"', '"latitude": "40.7539"')
    .replaceAll('"longitude": "23.826975611410152"', '"longitude": "-74.0020"')
    .replaceAll(
      'data-latitude="38.03836932191143" data-longitude="23.826975611410152" data-zoom="15" data-title="Cornerstone Developments" data-pinlink="Array"',
      `data-latitude="40.7539" data-longitude="-74.0020" data-zoom="15" data-title="Cornerstone Developments" data-pinlink="${officeMapUrl}"`,
    );
}

function rewriteBranding(html: string): string {
  const headerLogoMarkup = `<span class="cornerstone-nav-logo db relative"><img class="w-100 db cornerstone-logo-main" src="${SCROLLED_LOGO_IMAGE_PATH}" alt="${BRAND_NAME}" width="1536" height="1024" decoding="async" style="aspect-ratio:3.67/1;height:auto;object-fit:cover;object-position:center 46%;" /><img class="w-100 db cornerstone-logo-hero" src="${LOGO_IMAGE_PATH}" alt="${BRAND_NAME}" width="1160" height="420" decoding="async" aria-hidden="true" style="aspect-ratio:3.65/1;height:auto;object-fit:cover;object-position:center;" /><img class="w-100 db cornerstone-logo-scrolled" src="${SCROLLED_LOGO_IMAGE_PATH}" alt="${BRAND_NAME}" width="1536" height="1024" decoding="async" aria-hidden="true" style="aspect-ratio:3.67/1;height:auto;object-fit:cover;object-position:center 46%;" /></span>`;
  const footerLogoMarkup = `<img class="w-100 db" src="${SCROLLED_LOGO_IMAGE_PATH}" alt="${BRAND_NAME}" width="1536" height="1024" decoding="async" style="aspect-ratio:1/1;height:auto;object-fit:cover;object-position:center 46%;" />`;

  return html
    .replaceAll("Cornerstone Dev", BRAND_NAME)
    .replaceAll(`${BRAND_NAME}elopments`, BRAND_NAME)
    .replaceAll("Xrysi Tomi Architects", BRAND_NAME)
    .replaceAll("Xrysi Tomi", BRAND_NAME)
    .replaceAll("Xrysi Tomi-", `${BRAND_NAME}-`)
    .replaceAll("wp-content/themes/xrysi_tomi/images/logo.png", LOGO_IMAGE_PATH)
    .replaceAll("wp-content/uploads/logo.png", LOGO_IMAGE_PATH)
    .replaceAll(
      "https:\\/\\/www.xrysitomi.gr\\/wp-content\\/themes\\/xrysi_tomi\\/images\\/logo.png",
      LOGO_IMAGE_PATH.replaceAll("/", "\\/"),
    )
    .replaceAll(
      "https:\\/\\/www.xrysitomi.gr\\/wp-content\\/uploads\\/logo.png",
      LOGO_IMAGE_PATH.replaceAll("/", "\\/"),
    )
    .replace(
      /(<a\b[^>]*\bclass="[^"]*\bfooter-logo\b[^"]*"[^>]*>)\s*<svg[\s\S]*?<\/svg>(\s*<\/a>)/g,
      `$1${footerLogoMarkup}$2`,
    )
    .replace(
      /(<a\b(?=[^>]*\bclass="(?![^"]*\bfooter-logo\b)[^"]*\blogo\b[^"]*")[^>]*>)\s*<svg[\s\S]*?<\/svg>(\s*<\/a>)/g,
      `$1${headerLogoMarkup}$2`,
    );
}

function rewriteContent(html: string): string {
  let nextHtml = html;

  for (const [from, to] of CONTENT_REPLACEMENTS) {
    nextHtml = nextHtml.replaceAll(from, to);
  }

  return nextHtml
    .replaceAll("Golden Ratio", BRAND_NAME)
    .replaceAll("architecture and building", "design and construction")
    .replaceAll("engineers and architects", "designers and builders")
    .replaceAll("Architecture, Construction &amp; Interior Design", "Design, Construction &amp; Project Delivery")
    .replaceAll("Architecture, Construction & Interior Design", "Design, Construction & Project Delivery")
    .replaceAll(`${BRAND_NAME} - ${BRAND_NAME} Design &amp; Build`, `${BRAND_NAME} - Design &amp; Build`)
    .replaceAll(`${BRAND_NAME} - ${BRAND_NAME} Design & Build`, `${BRAND_NAME} - Design & Build`);
}

function rewriteSocialLinks(html: string): string {
  return html
    .replaceAll(
      "https://www.facebook.com/%CE%A7%CF%81%CF%85%CF%83%CE%AE-%CE%A4%CE%BF%CE%BC%CE%AE-Collective-Architecture-393411877416477",
      FACEBOOK_URL,
    )
    .replaceAll(
      "https:\\/\\/www.facebook.com\\/%CE%A7%CF%81%CF%85%CF%83%CE%AE-%CE%A4%CE%BF%CE%BC%CE%AE-Collective-Architecture-393411877416477",
      FACEBOOK_URL.replaceAll("/", "\\/"),
    )
    .replaceAll("https://www.facebook.com/Χρυσή-Τομή-Collective-Architecture-393411877416477", FACEBOOK_URL)
    .replaceAll("https:\\/\\/www.facebook.com\\/Χρυσή-Τομή-Collective-Architecture-393411877416477", FACEBOOK_URL.replaceAll("/", "\\/"))
    .replaceAll("https://www.instagram.com/xrysitomiarchitecture/", INSTAGRAM_URL)
    .replaceAll("https:\\/\\/www.instagram.com\\/xrysitomiarchitecture\\/", INSTAGRAM_URL.replaceAll("/", "\\/"))
    .replaceAll("https://www.youtube.com/channel/UC1JWcT3TUcWcmRJ79d-2bFA", LINKEDIN_URL)
    .replaceAll("https:\\/\\/www.youtube.com\\/channel\\/UC1JWcT3TUcWcmRJ79d-2bFA", LINKEDIN_URL.replaceAll("/", "\\/"))
    .replaceAll('"https://x.com/xrysitomi", ', "")
    .replaceAll('"https:\\/\\/x.com\\/xrysitomi", ', "")
    .replaceAll('"https:\\/\\/x.com\\/xrysitomi"', "")
    .replaceAll(
      /<div class="pb-sm"><a href="https:\/\/x\.com\/xrysitomi"[\s\S]*?<\/a><\/div>/g,
      "",
    )
    .replaceAll('aria-label="Follow us on Youtube, opens in a new tab"', 'aria-label="Follow us on LinkedIn, opens in a new tab"')
    .replaceAll(">Youtube</a>", ">LinkedIn</a>");
}

function rewritePolicyLinks(html: string): string {
  return html
    .replace(
      /<li\b[^>]*\bmenu-item-privacy-policy\b[^>]*>[\s\S]*?<\/li>/g,
      "",
    )
    .replace(
      /<li\b[^>]*>\s*<a\b[^>]*href="[^"]*privacy-policy\/?[^"]*"[\s\S]*?<\/a>\s*<\/li>/g,
      "",
    )
    .replace(
      /<li\b[^>]*>\s*<a\b[^>]*href="[^"]*terms-conditions\/?[^"]*"[\s\S]*?<\/a>\s*<\/li>/g,
      "",
    )
    .replace(
      /<li\b[^>]*>\s*<a\b[^>]*href="[^"]*cookie-policy\/?[^"]*"[\s\S]*?<\/a>\s*<\/li>/g,
      "",
    )
    .replace(
      /I agree to <a href="[^"]*\/privacy-policy\/?[^"]*" target="_blank">the Privacy policy<\/a>/g,
      "I agree to be contacted about my enquiry",
    );
}

function rewriteFooterCredit(html: string): string {
  return html.replace(
    /<div class="">\s*Design:\s*<a\b[^>]*>AG Design Agency<\/a>\s*\|\s*Development:\s*<a\b[^>]*>Lab21<\/a>\s*<\/div>/g,
    '<div class="">Designed &amp; Developed by Xenora Solutions</div>',
  );
}

function rewriteFooterContact(html: string): string {
  const officeMapUrl =
    "https://www.google.com/maps/search/?api=1&query=30%20Hudson%20Yards%2C%20New%20York%2C%20NY%2010001";

  return html
    .replaceAll(
      '<p><a href="https://maps.app.goo.gl/6Rim2MbsqY71yoZ69" target="_blank" rel="nofollow noopener noreferrer">Aiantos 4</a><br /> Vrilissia, 15235</p>',
      `<p><a href="${officeMapUrl}" target="_blank" rel="nofollow noopener noreferrer">30 Hudson Yards</a><br /> New York, NY 10001</p>`,
    )
    .replaceAll(
      '<a href="tel:+30 210 613 1174" class="di relative hover-underline">+30 210 613 1174</a>',
      '<a href="tel:+12125550184" class="di relative hover-underline">+1 212 555 0184</a>',
    )
    .replaceAll(
      '<a href="mailto:info@xrysitomi.gr" class="link-underlined relative di">info@xrysitomi.gr</a>',
      '<a href="mailto:studio@cornerstonedevelopments.com" class="link-underlined relative di">studio@cornerstonedevelopments.com</a>',
    );
}

function injectPremiumTheme(html: string): string {
  const themeCss = `<style id="cornerstone-premium-theme">
:root {
  --logo-w: clamp(260px, 15.5vw, 310px);
  --c-black: #242724;
  --c-graige: #d9d7cc;
  --c-bg: #f8f5ee;
  --c-grey: #73766f;
  --c-red: #b58a53;
  --cornerstone-panel: #eee9dc;
  --cornerstone-line: #c9c6ba;
  --cornerstone-footer: #d7d2c5;
  --cornerstone-footer-text: #242724;
}
@media all and (width <= 750px) {
  :root { --logo-w: clamp(218px, 52vw, 240px); }
}
body { background-color: var(--c-bg); }
.bg-bg {
  background-color: var(--c-bg);
}
.bg-graige {
  background-color: var(--cornerstone-panel);
}
.bg-black {
  background-color: var(--cornerstone-footer);
}
.bg-black.color-white,
.bg-black .color-white {
  color: var(--cornerstone-footer-text);
}
.color-grey,
.opac-link,
.page-numbers {
  color: var(--c-grey);
}
.bb {
  border-color: var(--cornerstone-line);
}
.grid-borders .b-item:after {
  background-color: var(--cornerstone-line);
}
.header.scrolled {
  background-color: color-mix(in srgb, var(--c-bg) 88%, transparent);
  box-shadow: 0 1px 0 color-mix(in srgb, var(--cornerstone-line) 60%, transparent);
}
.cornerstone-nav-logo {
  display: grid;
  width: 100%;
  align-items: center;
}
.cornerstone-nav-logo img {
  grid-area: 1 / 1;
  transition: opacity 240ms cubic-bezier(0.16, 0.01, 0.77, 1), filter 240ms cubic-bezier(0.16, 0.01, 0.77, 1);
}
.cornerstone-logo-main {
  filter: saturate(.88) contrast(1.06);
}
.cornerstone-logo-hero {
  opacity: 0;
  filter: saturate(.88) contrast(1.06);
}
.cornerstone-logo-scrolled {
  opacity: 0;
  filter: saturate(.96) contrast(1.08);
}
.header.color-white:not(.scrolled) .cornerstone-logo-main {
  opacity: 0;
}
.header.color-white:not(.scrolled) .cornerstone-logo-hero {
  opacity: 1;
}
.header.scrolled .cornerstone-logo-main {
  opacity: 1;
}
.header.scrolled .cornerstone-logo-hero {
  opacity: 0;
}
.header.scrolled .cornerstone-logo-scrolled {
  opacity: 0;
}
body.page-template-contact {
  overflow-x: clip;
}
body.page-template-contact main a[href^="mailto:"] {
  overflow-wrap: anywhere;
  word-break: break-word;
}
body.page-template-contact .cornerstone-contact-image-wrap {
  align-self: start;
}
body.page-template-contact .cornerstone-contact-image {
  aspect-ratio: 4 / 5;
  height: auto;
  max-height: min(74vh, 54rem);
  object-fit: cover;
  object-position: center;
}
body.page-template-contact .cornerstone-contact-form {
  grid-column: 2;
  max-width: min(100%, 50rem);
}
body.page-template-contact .cornerstone-contact-form > div {
  max-width: none !important;
}
@media all and (width <= 900px) {
  body.page-template-contact .cornerstone-contact-form {
    grid-column: 1;
  }
  body.page-template-contact .cornerstone-contact-image {
    aspect-ratio: 16 / 11;
    max-height: none;
  }
}
.footer-logo img {
  filter: saturate(.82) contrast(1.04);
}
.footer-logo {
  width: clamp(9.5rem, 11vw, 13rem);
  max-width: 100%;
}
@media all and (width <= 750px) {
  .footer-logo {
    width: clamp(8rem, 38vw, 10rem);
  }
}
::selection {
  background-color: #d6c2a3;
  color: var(--c-black);
}
</style>`;

  if (html.includes('id="cornerstone-premium-theme"')) {
    return html;
  }

  return html.replace("</head>", `${themeCss}</head>`);
}

function rewriteHtml(html: string, request: NextRequest): string {
  const origin = request.nextUrl.origin;
  const replacements: Array<[string, string]> = [
    ["https://www.xrysitomi.gr", origin],
    ["http://www.xrysitomi.gr", origin],
    ["https://xrysitomi.gr", origin],
    ["http://xrysitomi.gr", origin],
    ["//www.xrysitomi.gr", origin],
    ["//xrysitomi.gr", origin],
    ["https://cdn-cookieyes.com", `${origin}/${MIRROR_PREFIX}/cdn-cookieyes.com`],
    ["//cdn-cookieyes.com", `${origin}/${MIRROR_PREFIX}/cdn-cookieyes.com`],
    [
      "https://www.googletagmanager.com",
      `${origin}/${MIRROR_PREFIX}/www.googletagmanager.com`,
    ],
    [
      "//www.googletagmanager.com",
      `${origin}/${MIRROR_PREFIX}/www.googletagmanager.com`,
    ],
  ];

  let nextHtml = html;
  for (const [from, to] of replacements) {
    nextHtml = nextHtml.replaceAll(from, to);
  }

  nextHtml = nextHtml
    .replaceAll(`${origin}/index.html`, `${origin}/`)
    .replaceAll("/index.html\"", "/\"")
    .replaceAll("/index.html#", "/#")
    .replaceAll("/index.html?", "/?")
    .replaceAll("/site.webmanifest.html", "/site.webmanifest")
    .replaceAll("site.webmanifest.html", "site.webmanifest");

  nextHtml = rewriteHeroImage(nextHtml);
  nextHtml = rewritePerspectivesPage(nextHtml, request.nextUrl.pathname);
  nextHtml = rewriteArticleDetailImages(nextHtml, request.nextUrl.pathname);
  nextHtml = rewriteProjectImages(nextHtml);
  nextHtml = rewriteBranding(nextHtml);
  nextHtml = rewriteSocialLinks(nextHtml);
  nextHtml = rewriteProjectPage(nextHtml, request.nextUrl.pathname);
  if (request.nextUrl.pathname.replace(/\/+$/, "") === "/about-us") {
    nextHtml = rewriteAboutPage(nextHtml);
  }
  if (request.nextUrl.pathname.replace(/\/+$/, "") === "/contact") {
    nextHtml = rewriteContactPage(nextHtml);
  }
  nextHtml = rewritePolicyLinks(nextHtml);
  nextHtml = rewriteContent(nextHtml);
  nextHtml = rewriteFooterCredit(nextHtml);
  nextHtml = rewriteFooterContact(nextHtml);
  nextHtml = injectPremiumTheme(nextHtml);

  return nextHtml;
}

async function resolveMirrorFile(request: NextRequest, params: RouteParams) {
  const slug = params.slug ?? [];
  const isExternalMirror = slug[0] === MIRROR_PREFIX;
  const directHost = !isExternalMirror && slug[0] && MIRRORED_HOSTS.has(slug[0]) ? slug[0] : null;
  const host = isExternalMirror ? slug[1] : directHost ?? PRIMARY_HOST;
  const relativeParts = isExternalMirror ? slug.slice(2) : directHost ? slug.slice(1) : slug;

  if (!host) {
    return null;
  }

  const search = request.nextUrl.searchParams.toString();
  const relativePath = sanitizePath(relativeParts.join("/"));
  const candidatePaths = [
    ...getCandidatePaths(relativePath, search),
    ...getFallbackPaths(relativePath),
  ];

  for (const candidate of candidatePaths) {
    const filePath = path.join(MIRROR_ROOT, host, candidate);
    try {
      const stat = await readFile(filePath);
      return {
        body: stat,
        filePath,
      };
    } catch {
      continue;
    }
  }

  return null;
}

function buildResponse(body: Buffer, filePath: string, request: NextRequest, headOnly = false) {
  const contentType = request.nextUrl.pathname.endsWith(".webmanifest")
    ? CONTENT_TYPES[".webmanifest"]
    : getContentType(filePath);
  const isHtml = filePath.endsWith(".html");

  const payload =
    isHtml && !headOnly
      ? rewriteHtml(body.toString("utf8"), request)
      : headOnly
        ? null
        : new Uint8Array(body);

  return new Response(payload, {
    status: 200,
    headers: {
      "content-type": contentType,
      "cache-control": isHtml
        ? "no-store"
        : "public, max-age=31536000, stale-while-revalidate=86400",
    },
  });
}

async function handleRequest(request: NextRequest, paramsPromise: Promise<RouteParams>, headOnly = false) {
  const normalizedPath = request.nextUrl.pathname.replace(/\/+$/, "");
  if (["/privacy-policy", "/terms-conditions", "/cookie-policy"].includes(normalizedPath)) {
    return new Response("Not Found", { status: 404 });
  }

  const params = await paramsPromise;
  const resolved = await resolveMirrorFile(request, params);

  if (!resolved) {
    return new Response("Not Found", { status: 404 });
  }

  return buildResponse(resolved.body, resolved.filePath, request, headOnly);
}

export async function GET(request: NextRequest, context: { params: Promise<RouteParams> }) {
  return handleRequest(request, context.params);
}

export async function HEAD(request: NextRequest, context: { params: Promise<RouteParams> }) {
  return handleRequest(request, context.params, true);
}
