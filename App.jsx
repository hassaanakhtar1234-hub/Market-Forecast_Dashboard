import { useState, useEffect } from "react";

import { BRAND, COLORS as C } from "./config.js";

const IMGS = {
  hero: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1400&q=80",
  labor:
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
  compliance:
    "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=800&q=80",
  industrial:
    "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
  automotive:
    "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
  mechanic:
    "https://images.unsplash.com/photo-1632823471565-1ecdf5c6da03?w=800&q=80",
  factory:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
};

const BURNING = {
  laborStats: {
    autoMechanic: { wage: 26, cleaningMinsPerDay: 45, daysPerYear: 250 },
    industrialTech: { wage: 34, cleaningMinsPerDay: 60, daysPerYear: 250 },
  },
  painPoints: [
    {
      icon: "💸",
      title: "Labor Cost Per Clean",
      img: IMGS.labor,
      industrial: "$34–$51/hr of technician time spent on a zero-revenue task",
      automotive:
        "$26–$39/hr of mechanic time — the most expensive way to clean a part",
      stat: "Up to $14,000/yr",
      statLabel: "per industrial tech lost to manual cleaning labor alone",
      source: "BLS Occupational Wage Data 2024",
    },
    {
      icon: "📈",
      title: "Wage Inflation Compounds the Problem",
      img: IMGS.mechanic,
      industrial: "Industrial maintenance tech wages have risen 31% since 2014",
      automotive:
        "Auto mechanic wages up 28% over the last decade; avg now $26–$32/hr",
      stat: "+28–31%",
      statLabel: "wage growth in both segments over the past 10 years",
      source: "BLS National Occupational Employment Statistics 2014–2024",
    },
    {
      icon: "⚠️",
      title: "Compliance & Environmental Liability",
      img: IMGS.compliance,
      industrial:
        "Improper solvent handling triggers RCRA violations: $10K–$70K per incident",
      automotive:
        "EPA VOC violations in commercial garages: $5,000–$25,000 per citation",
      stat: "$70,000",
      statLabel: "maximum EPA/RCRA fine per solvent mishandling incident",
      source: "EPA RCRA Civil Penalty Policy",
    },
    {
      icon: "⏱️",
      title: "Downtime & Re-work Costs",
      img: IMGS.industrial,
      industrial:
        "A failed inspection from a bad clean triggers 4–8 hrs of production downtime",
      automotive:
        "A re-clean on a mishandled part adds 1–3 hrs of unbillable shop time",
      stat: "$800–$4,000",
      statLabel: "estimated cost per downtime event caused by cleaning failure",
      source: "Aberdeen Group Manufacturing Downtime Studies",
    },
    {
      icon: "🏃",
      title: "Competitors Are Already Moving",
      img: IMGS.factory,
      industrial:
        "Tech-native entrants offer smart aqueous subscriptions at competitive prices",
      automotive:
        "All-in-one smart washer programs at $250–$350/mo displacing solvent leases",
      stat: "3–4",
      statLabel:
        "tech-native competitors now selling into established accounts",
      source: "Market intelligence; competitor launches 2023–2025",
    },
    {
      icon: "🔒",
      title: "Cost of Delay — Every Year Counts",
      img: IMGS.automotive,
      industrial:
        "Delaying 3 years locks in 3 more years of wage inflation before ROI is achieved",
      automotive:
        "Each year of delay = ~$8,000–$14,000 in avoidable labor spend per technician",
      stat: "3 years",
      statLabel: "average payback period added by delaying automation adoption",
      source: "TCO modeling based on BLS wage projections",
    },
  ],
  riskBySegment: {
    industrial: {
      riskLevel: 85,
      headline: "Highest Risk Segment",
      img: IMGS.industrial,
      points: [
        "Large manufacturers actively evaluating in-house automated aqueous systems",
        "Procurement teams running competitive bids — tech and price both matter",
        "Suppliers without an automated solution risk losing the RFP entirely",
        "Industrial clients represent the largest contract values — loss impact is severe",
      ],
    },
    automotive: {
      riskLevel: 62,
      headline: "Growing Risk Segment",
      img: IMGS.automotive,
      points: [
        "Mechanic wage inflation makes manual cleaning increasingly unacceptable",
        "Independent shops highly susceptible to flat-rate subscription offers",
        "Dealer groups being pushed by OEMs toward aqueous — direct threat to lease model",
        "Churn risk highest among multi-location automotive chains",
      ],
    },
  },
};

const YEARS_ANCHOR = [2025, 2027, 2029, 2031, 2033, 2035];
const TABS = [
  "Burning Platform",
  "Overview",
  "Drivers & Barriers",
  "Technologies",
  "TCO / ROI",
  "Recommendations",
  "Market Trends",
];

const yearData = {
  2025: {
    automationShare: { industrial: 14, automotive: 18 },
    headline: "Manual Still Dominates — Smart Pilots Emerging",
    summary:
      "The vast majority of parts cleaning remains manual or semi-manual. Early adopters are piloting IoT-connected washers and aqueous systems. traditional solvent-based lease models still holds strong, but the window for transformation is opening.",
    drivers: [
      {
        label: "Labor cost pressure",
        strength: 40,
        note: "Rising wages push the ROI case for automation",
      },
      {
        label: "EPA/RCRA compliance burden",
        strength: 55,
        note: "Regulatory complexity drives interest in cleaner, trackable tech",
      },
      {
        label: "Aqueous technology maturity",
        strength: 35,
        note: "Aqueous systems increasingly viable for moderate-soil cleaning",
      },
      {
        label: "IoT sensor cost reduction",
        strength: 30,
        note: "Hardware drops in cost, making connected washers more feasible",
      },
    ],
    barriers: [
      {
        label: "High upfront CapEx",
        strength: 80,
        note: "Automated systems cost $15K–$80K vs. ~$2K for manual units",
      },
      {
        label: "Lack of customer awareness",
        strength: 70,
        note: "Most SMB shops are unaware smart washer options exist",
      },
      {
        label: "Solvent dependency for heavy soils",
        strength: 65,
        note: "Heavy-duty industrial customers still require solvent performance",
      },
      {
        label: "Workforce resistance",
        strength: 50,
        note: "Technicians resistant to changing well-established workflows",
      },
    ],
    technologies: {
      industrial: [
        {
          name: "Solvent Washers (Manual)",
          share: 62,
          trajectory: "declining",
        },
        { name: "Aqueous Spray/Immersion", share: 22, trajectory: "growing" },
        { name: "IoT-Connected Washers", share: 8, trajectory: "growing" },
        { name: "Ultrasonic Systems", share: 8, trajectory: "stable" },
      ],
      automotive: [
        {
          name: "Solvent Washers (Manual)",
          share: 55,
          trajectory: "declining",
        },
        { name: "Aqueous Spray Washers", share: 30, trajectory: "growing" },
        { name: "IoT-Connected Washers", share: 10, trajectory: "growing" },
        { name: "Ultrasonic Systems", share: 5, trajectory: "stable" },
      ],
    },
    tco: {
      manual: { annual: 8200, labor: 5500, chemistry: 1800, compliance: 900 },
      automated: {
        annual: 12400,
        labor: 2200,
        chemistry: 2100,
        compliance: 400,
        capex: 7700,
      },
      roiYears: 5.2,
      insight:
        "At 2025 pricing, automated systems still cost more annually due to CapEx amortization. ROI break-even is ~5 years — a tough sell for cost-conscious SMBs without financing.",
    },
    recommendations: [
      {
        priority: "High",
        action:
          "Launch IoT monitoring as a retrofit add-on to existing leased units",
        rationale:
          "Low-friction entry — no new hardware required, generates data and stickiness immediately",
      },
      {
        priority: "Medium",
        action: "Pilot aqueous conversion program for automotive dealer groups",
        rationale:
          "Automotive shops face tighter EPA scrutiny and are most receptive to change",
      },
      {
        priority: "Low",
        action: "Develop SMB financing / lease-to-own smart washer program",
        rationale:
          "CapEx is the #1 blocker — financing removes the barrier and unlocks the middle market",
      },
    ],
  },
  2027: {
    automationShare: { industrial: 24, automotive: 32 },
    headline: "Aqueous Goes Mainstream in Automotive",
    summary:
      "Automotive shops accelerate the shift to aqueous and smart washers, driven by VOC regulations and OEM mandates. Industrial lags due to heavy-soil complexity. traditional lease models is being challenged by subscription-first competitors.",
    drivers: [
      {
        label: "State VOC regulations",
        strength: 68,
        note: "CA, NY, TX tightening solvent use limits in commercial garages",
      },
      {
        label: "OEM service center mandates",
        strength: 55,
        note: "Ford, GM pushing dealerships toward aqueous-only cleaning",
      },
      {
        label: "Smart washer subscription models",
        strength: 50,
        note: "Competitors offering $299/mo all-inclusive smart washer deals",
      },
      {
        label: "Labor cost pressure",
        strength: 62,
        note: "Technician wages up ~18% since 2022 — automation ROI improves",
      },
    ],
    barriers: [
      {
        label: "Heavy-soil aqueous limitations",
        strength: 72,
        note: "Aqueous still can't match solvent for heavy grease/carbon deposits",
      },
      {
        label: "High upfront CapEx",
        strength: 65,
        note: "Still #1 barrier despite emerging financing options",
      },
      {
        label: "Customer contract lock-in",
        strength: 55,
        note: "Long-term solvent lease contracts slow transition",
      },
      {
        label: "Data privacy concerns",
        strength: 30,
        note: "IoT connectivity raises questions at some industrial facilities",
      },
    ],
    technologies: {
      industrial: [
        {
          name: "Solvent Washers (Manual)",
          share: 50,
          trajectory: "declining",
        },
        { name: "Aqueous Spray/Immersion", share: 28, trajectory: "growing" },
        { name: "IoT-Connected Washers", share: 14, trajectory: "growing" },
        { name: "Ultrasonic Systems", share: 8, trajectory: "stable" },
      ],
      automotive: [
        {
          name: "Solvent Washers (Manual)",
          share: 38,
          trajectory: "declining",
        },
        { name: "Aqueous Spray Washers", share: 42, trajectory: "growing" },
        { name: "IoT-Connected Washers", share: 16, trajectory: "growing" },
        { name: "Ultrasonic Systems", share: 4, trajectory: "stable" },
      ],
    },
    tco: {
      manual: { annual: 9100, labor: 6000, chemistry: 1900, compliance: 1200 },
      automated: {
        annual: 10800,
        labor: 1900,
        chemistry: 2000,
        compliance: 300,
        capex: 6600,
      },
      roiYears: 3.8,
      insight:
        "ROI window shrinks fast — break-even under 4 years as labor rises. Automotive hits positive ROI first due to lower soil complexity.",
    },
    recommendations: [
      {
        priority: "High",
        action:
          "Launch 'SmartLease' — washer + chemistry + compliance reporting bundled",
        rationale:
          "Subscription removes CapEx barrier and builds recurring revenue stream",
      },
      {
        priority: "High",
        action:
          "Target automotive dealer groups with aqueous conversion incentives",
        rationale:
          "OEM pressure + VOC regs create a ready-to-convert, high-value cohort",
      },
      {
        priority: "Medium",
        action:
          "Fund R&D on heavy-soil aqueous formulations for industrial segment",
        rationale:
          "Cracking heavy-soil limitation unlocks the larger industrial market",
      },
    ],
  },
  2029: {
    automationShare: { industrial: 38, automotive: 52 },
    headline: "Automotive Crosses the 50% Tipping Point",
    summary:
      "Automated parts cleaning surpasses 50% in automotive. Industrial is close behind as bio-enzymatic formulas handle more soil types. Tech-native competitors are gaining share — providers must defend its installed base while accelerating its digital pivot.",
    drivers: [
      {
        label: "Competitive disruption",
        strength: 75,
        note: "3–4 tech-native competitors now offer smart washer SaaS platforms",
      },
      {
        label: "Federal VOC/emissions rules",
        strength: 70,
        note: "New federal VOC standards take effect — expanding scope",
      },
      {
        label: "Heavy-soil aqueous breakthroughs",
        strength: 62,
        note: "Bio-enzymatic formulas now handle ~80% of industrial soil types",
      },
      {
        label: "Positive ROI clearly demonstrated",
        strength: 78,
        note: "TCO data now decisively favors automated in most use cases",
      },
    ],
    barriers: [
      {
        label: "Legacy contract lock-in",
        strength: 58,
        note: "Multi-year solvent leases still binding ~40% of customers",
      },
      {
        label: "Technician retraining costs",
        strength: 45,
        note: "Shops bear the internal cost of upskilling staff",
      },
      {
        label: "Aqueous limits — extreme soils",
        strength: 50,
        note: "Aerospace and heavy equipment still require solvent",
      },
      {
        label: "Cybersecurity concerns",
        strength: 38,
        note: "IoT-connected systems raise IT security questions",
      },
    ],
    technologies: {
      industrial: [
        {
          name: "Solvent Washers (Manual)",
          share: 36,
          trajectory: "declining",
        },
        { name: "Aqueous Spray/Immersion", share: 35, trajectory: "growing" },
        { name: "IoT-Connected Washers", share: 22, trajectory: "growing" },
        { name: "Ultrasonic Systems", share: 7, trajectory: "stable" },
      ],
      automotive: [
        {
          name: "Solvent Washers (Manual)",
          share: 22,
          trajectory: "declining",
        },
        { name: "Aqueous Spray Washers", share: 48, trajectory: "growing" },
        {
          name: "IoT-Connected/Smart Washers",
          share: 26,
          trajectory: "growing",
        },
        { name: "Ultrasonic Systems", share: 4, trajectory: "stable" },
      ],
    },
    tco: {
      manual: { annual: 10500, labor: 6800, chemistry: 2000, compliance: 1700 },
      automated: {
        annual: 8900,
        labor: 1500,
        chemistry: 1900,
        compliance: 200,
        capex: 5300,
      },
      roiYears: 2.1,
      insight:
        "Automated systems now cost LESS annually than manual. The economic case is no longer a debate — automation wins in all but niche extreme-soil applications.",
    },
    recommendations: [
      {
        priority: "High",
        action:
          "Accelerate legacy contract buyouts — migrate to smart platform",
        rationale:
          "Customers on old contracts are exposed to competitor poaching at renewal",
      },
      {
        priority: "High",
        action:
          "Launch a digital platform with predictive chemistry replenishment",
        rationale:
          "A data moat is the long-term competitive advantage — build it now",
      },
      {
        priority: "Medium",
        action:
          "Acquire or partner with ultrasonic provider for aerospace/heavy segment",
        rationale: "Specialized segments need tech aqueous alone can't serve",
      },
    ],
  },
  2031: {
    automationShare: { industrial: 55, automotive: 70 },
    headline: "Automation is the Default — Manual is the Exception",
    summary:
      "Both segments have crossed the majority threshold. New purchases are almost exclusively automated. The battle has shifted to 'which platform do I trust?' established compliance expertise is a differentiator but technology execution is now table stakes.",
    drivers: [
      {
        label: "Platform network effects",
        strength: 80,
        note: "Shops choose platforms integrating with their shop management software",
      },
      {
        label: "Insurance premium incentives",
        strength: 65,
        note: "Carriers offering 10–15% discounts for automated compliance tracking",
      },
      {
        label: "EV parts cleaning demand surge",
        strength: 70,
        note: "EV motors and battery components require precision aqueous cleaning",
      },
      {
        label: "Federal contractor requirements",
        strength: 60,
        note: "Government/defense contracts now mandate solvent-free cleaning",
      },
    ],
    barriers: [
      {
        label: "Market saturation in automotive",
        strength: 45,
        note: "High penetration means growth must come from replacement cycles",
      },
      {
        label: "Subscription price compression",
        strength: 60,
        note: "Intense competition driving down monthly subscription pricing",
      },
      {
        label: "Extreme-duty niche resistance",
        strength: 42,
        note: "Small but profitable solvent niche remains technically hard to replace",
      },
      {
        label: "Data ownership disputes",
        strength: 50,
        note: "Enterprise customers pushing back on who controls operational data",
      },
    ],
    technologies: {
      industrial: [
        {
          name: "Solvent Washers (Manual)",
          share: 22,
          trajectory: "declining",
        },
        { name: "Aqueous Spray/Immersion", share: 38, trajectory: "stable" },
        {
          name: "IoT-Connected/Smart Washers",
          share: 32,
          trajectory: "growing",
        },
        { name: "Ultrasonic Systems", share: 8, trajectory: "growing" },
      ],
      automotive: [
        {
          name: "Solvent Washers (Manual)",
          share: 12,
          trajectory: "declining",
        },
        { name: "Aqueous Spray Washers", share: 44, trajectory: "stable" },
        {
          name: "IoT-Connected/Smart Washers",
          share: 38,
          trajectory: "growing",
        },
        { name: "Ultrasonic Systems", share: 6, trajectory: "growing" },
      ],
    },
    tco: {
      manual: { annual: 12800, labor: 8200, chemistry: 2100, compliance: 2500 },
      automated: {
        annual: 7600,
        labor: 1200,
        chemistry: 1700,
        compliance: 100,
        capex: 4600,
      },
      roiYears: 1.4,
      insight:
        "Manual cleaning is now 68% more expensive annually than automated. The conversation has fully shifted to which automated solution — not whether to automate.",
    },
    recommendations: [
      {
        priority: "High",
        action:
          "Build open API ecosystem — integrate with Mitchell1, Shop-Ware, Tekmetric",
        rationale:
          "Platform stickiness via software integration outlasts product loyalty alone",
      },
      {
        priority: "High",
        action:
          "Create EV-specific aqueous cleaning line targeting dealership service centers",
        rationale:
          "EV service is the fastest-growing segment — first-mover locks in long-term contracts",
      },
      {
        priority: "Medium",
        action:
          "Monetize compliance data analytics as a standalone enterprise product",
        rationale:
          "Environmental reporting data has independent high-value monetization potential",
      },
    ],
  },
  2033: {
    automationShare: { industrial: 70, automotive: 84 },
    headline: "Platform Wars — Who Owns the Data Wins",
    summary:
      "Automation is mature. Competition is entirely about platform superiority, data intelligence, and chemistry innovation. Manual solvent cleaning survives only in extreme-duty niches. providers must compete as a technology company.",
    drivers: [
      {
        label: "AI-driven chemistry optimization",
        strength: 85,
        note: "AI formulates custom cleaning solutions per customer use case",
      },
      {
        label: "ESG and circular economy mandates",
        strength: 75,
        note: "Enterprise customers require closed-loop solvent recovery for ESG",
      },
      {
        label: "Automated compliance reporting",
        strength: 80,
        note: "Regulators now accepting and preferring automated digital submissions",
      },
      {
        label: "Platform market consolidation",
        strength: 70,
        note: "Market converging around 2–3 dominant smart washer platforms",
      },
    ],
    barriers: [
      {
        label: "Platform switching costs",
        strength: 65,
        note: "Customers locked into ecosystems — very hard to displace incumbents",
      },
      {
        label: "Hardware commoditization pressure",
        strength: 70,
        note: "Hardware margins thin — real profit lives in chemistry and software",
      },
      {
        label: "Regulatory uncertainty",
        strength: 40,
        note: "Evolving rules around autonomous chemical handling and reporting",
      },
      {
        label: "AI and data engineering talent gap",
        strength: 55,
        note: "Shortage of technical talent in the industrial services sector",
      },
    ],
    technologies: {
      industrial: [
        {
          name: "Solvent Washers (Manual)",
          share: 12,
          trajectory: "declining",
        },
        { name: "Aqueous Smart Systems", share: 42, trajectory: "stable" },
        {
          name: "AI-Optimized Wash Platforms",
          share: 38,
          trajectory: "growing",
        },
        { name: "Ultrasonic/Precision", share: 8, trajectory: "growing" },
      ],
      automotive: [
        { name: "Solvent Washers (Manual)", share: 6, trajectory: "declining" },
        { name: "Aqueous Smart Systems", share: 40, trajectory: "stable" },
        {
          name: "AI-Optimized Wash Platforms",
          share: 48,
          trajectory: "growing",
        },
        { name: "Ultrasonic/Precision", share: 6, trajectory: "growing" },
      ],
    },
    tco: {
      manual: {
        annual: 16200,
        labor: 10500,
        chemistry: 2200,
        compliance: 3500,
      },
      automated: {
        annual: 6800,
        labor: 900,
        chemistry: 1500,
        compliance: 0,
        capex: 4400,
      },
      roiYears: 0.9,
      insight:
        "Manual cleaning is 2.4× more expensive annually. ROI on automation is now under 1 year. No economic justification remains for manual — only legacy inertia persists.",
    },
    recommendations: [
      {
        priority: "High",
        action: "Invest in proprietary AI chemistry optimization platform",
        rationale:
          "AI-formulated, self-optimizing chemistry is the defensible moat of the 2030s",
      },
      {
        priority: "High",
        action:
          "Offer white-label smart washer platform to regional distributors",
        rationale:
          "Scale platform reach without full direct sales infrastructure cost",
      },
      {
        priority: "Medium",
        action:
          "Launch ESG reporting dashboard for enterprise sustainability compliance",
        rationale:
          "Large industrial customers need third-party verified environmental data",
      },
    ],
  },
  2035: {
    automationShare: { industrial: 82, automotive: 93 },
    headline: "Near-Full Automation — Intelligence Drives All Value",
    summary:
      "The parts cleaning market is functionally automated. Manual solvent cleaning exists only in extreme-duty niches. Competitive battles are entirely between smart platforms. established brands is valuable only if backed by best-in-class AI chemistry and data intelligence.",
    drivers: [
      {
        label: "AI chemistry personalization",
        strength: 90,
        note: "Every account runs a custom AI-formulated, self-adjusting program",
      },
      {
        label: "Zero-waste regulatory mandates",
        strength: 85,
        note: "Most states now legally require closed-loop solvent recovery",
      },
      {
        label: "Smart factory integration",
        strength: 78,
        note: "Parts washers must integrate into broader industrial automation networks",
      },
      {
        label: "EV and AV vehicle complexity",
        strength: 82,
        note: "New vehicle architectures require precision cleaning — growing TAM",
      },
    ],
    barriers: [
      {
        label: "Extreme-duty solvent holdouts",
        strength: 35,
        note: "Small but high-margin niche resists automation due to technical necessity",
      },
      {
        label: "Bio-chemistry supply constraints",
        strength: 50,
        note: "Specialty bio-based chemistry ingredients face global supply risk",
      },
      {
        label: "Cross-border regulatory fragmentation",
        strength: 45,
        note: "Multinational operations face inconsistent environmental rules",
      },
      {
        label: "AI model error risk",
        strength: 40,
        note: "Incorrect AI chemistry recommendations can damage high-value parts",
      },
    ],
    technologies: {
      industrial: [
        { name: "Solvent Washers (Manual)", share: 6, trajectory: "declining" },
        { name: "Aqueous Smart Systems", share: 36, trajectory: "stable" },
        {
          name: "AI-Optimized Wash Platforms",
          share: 48,
          trajectory: "growing",
        },
        { name: "Ultrasonic/Precision", share: 10, trajectory: "growing" },
      ],
      automotive: [
        { name: "Solvent Washers (Manual)", share: 3, trajectory: "declining" },
        { name: "Aqueous Smart Systems", share: 32, trajectory: "stable" },
        {
          name: "AI-Optimized Wash Platforms",
          share: 58,
          trajectory: "growing",
        },
        { name: "Ultrasonic/Precision", share: 7, trajectory: "growing" },
      ],
    },
    tco: {
      manual: {
        annual: 21000,
        labor: 14000,
        chemistry: 2400,
        compliance: 4600,
      },
      automated: {
        annual: 6200,
        labor: 600,
        chemistry: 1400,
        compliance: 0,
        capex: 4200,
      },
      roiYears: 0.5,
      insight:
        "Manual cleaning costs 3.4× more per year than automated. ROI is near-instantaneous. Any remaining manual operations exist purely due to extreme technical necessity.",
    },
    recommendations: [
      {
        priority: "High",
        action:
          "Rebrand around 'Clean Intelligence' — position as a technology company",
        rationale:
          "provider brands must reflect new reality: AI + chemistry, not just service",
      },
      {
        priority: "High",
        action:
          "Develop plug-and-play cleaning modules for smart factory integration",
        rationale:
          "Industrial automation systems demand integrated cleaning — be the standard",
      },
      {
        priority: "Medium",
        action:
          "License compliance intelligence data as an enterprise SaaS product",
        rationale:
          "A decade of cleaning data across thousands of facilities has extraordinary value",
      },
    ],
  },
};

function lerp(a, b, t) {
  return Math.round(a + (b - a) * t);
}
function getYearData(year) {
  if (yearData[year]) return yearData[year];
  const keys = YEARS_ANCHOR;
  let lo = keys[0],
    hi = keys[1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (year >= keys[i] && year <= keys[i + 1]) {
      lo = keys[i];
      hi = keys[i + 1];
      break;
    }
  }
  const t = (year - lo) / (hi - lo);
  const dlo = yearData[lo],
    dhi = yearData[hi];
  const pick = t < 0.5 ? dlo : dhi;
  return {
    ...pick,
    automationShare: {
      industrial: lerp(
        dlo.automationShare.industrial,
        dhi.automationShare.industrial,
        t
      ),
      automotive: lerp(
        dlo.automationShare.automotive,
        dhi.automationShare.automotive,
        t
      ),
    },
  };
}

function Bar({ value, color = C.yellow }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          flex: 1,
          background: "rgba(0,0,0,0.3)",
          borderRadius: 2,
          height: 6,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: "100%",
            background: color,
            borderRadius: 2,
            transition: "width .7s cubic-bezier(.4,0,.2,1)",
          }}
        />
      </div>
      <span
        style={{
          fontSize: 11,
          color,
          fontWeight: 700,
          minWidth: 32,
          textAlign: "right",
        }}
      >
        {value}%
      </span>
    </div>
  );
}

function Traj({ t }) {
  const m = {
    growing: [C.green, "↑ Growing"],
    declining: [C.red, "↓ Declining"],
    stable: [C.yellow, "→ Stable"],
  };
  const [col, label] = m[t] || m.stable;
  return (
    <span
      style={{
        fontSize: 9,
        color: col,
        border: `1px solid ${col}55`,
        background: `${col}15`,
        padding: "2px 7px",
        borderRadius: 99,
        fontWeight: 700,
      }}
    >
      {label}
    </span>
  );
}

function Badge({ label, color }) {
  return (
    <span
      style={{
        fontSize: 9,
        color,
        border: `1px solid ${color}`,
        padding: "1px 8px",
        borderRadius: 99,
        fontWeight: 700,
      }}
    >
      {label}
    </span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: C.panel,
        border: `1px solid ${C.border}`,
        borderRadius: 4,
        padding: "18px 20px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Lbl({ children, color = C.yellow }) {
  return (
    <div
      style={{
        fontSize: 9,
        letterSpacing: 3,
        color,
        textTransform: "uppercase",
        marginBottom: 10,
      }}
    >
      {children}
    </div>
  );
}

function BurningTab() {
  const [inputs, setInputs] = useState({
    auto: { technicians: 1, wage: 26, minutes: 45 },
    industrial: { technicians: 1, wage: 34, minutes: 60 },
  });
  const auto = BURNING.laborStats.autoMechanic;
  const ind = BURNING.laborStats.industrialTech;
  const autoAnnual = Math.round(inputs.auto.technicians * inputs.auto.wage * (inputs.auto.minutes / 60) * auto.daysPerYear);
  const indAnnual = Math.round(inputs.industrial.technicians * inputs.industrial.wage * (inputs.industrial.minutes / 60) * ind.daysPerYear);
  const updateInput = (profile, key, value) => setInputs((current) => ({
    ...current,
    [profile]: { ...current[profile], [key]: Number(value) },
  }));
  return (
    <div>
      {/* Hero banner */}
      <div
        style={{
          position: "relative",
          borderRadius: 4,
          overflow: "hidden",
          marginBottom: 20,
          height: 200,
        }}
      >
        <img
          src={IMGS.hero}
          alt="Industrial facility"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.4)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 32px",
          }}
        >
          <div
            style={{
              fontSize: 9,
              letterSpacing: 4,
              color: C.yellow,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            The Case for Change
          </div>
          <div
            style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: 28,
              fontWeight: 900,
              color: C.white,
              lineHeight: 1.1,
            }}
          >
            Manual Cleaning Is
            <br />
            <span style={{ color: C.yellow }}>Costing your operation</span>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[
          {
            label: "Annual Labor Waste — Auto Mechanic",
            value: `$${autoAnnual.toLocaleString()}`,
            profile: "auto",
            sub: `$${auto.wage}/hr × ${auto.cleaningMinsPerDay} min/day × ${auto.daysPerYear} days`,
            color: C.yellow,
          },
          {
            label: "Annual Labor Waste — Industrial Tech",
            value: `$${indAnnual.toLocaleString()}`,
            profile: "industrial",
            sub: `$${ind.wage}/hr × ${ind.cleaningMinsPerDay} min/day × ${ind.daysPerYear} days`,
            color: C.yellow,
          },
          {
            label: "Max EPA/RCRA Fine per Incident",
            value: "$70,000",
            sub: "Solvent mishandling — RCRA civil penalty",
            color: C.red,
          },
          {
            label: "Mechanic Wage Inflation (10 yr)",
            value: "+28%",
            sub: "National average — BLS 2014–2024",
            color: C.green,
          },
        ].map((s) => (
          <Card key={s.label} style={{ borderTop: `3px solid ${s.color}` }}>
            <Lbl color={s.color}>{s.label}</Lbl>
            <div
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: 28,
                fontWeight: 900,
                color: s.color,
                lineHeight: 1,
                marginBottom: 6,
              }}
            >
              {s.value}
            </div>
            <div style={{ fontSize: 10, color: C.textSub, lineHeight: 1.6 }}>
              {s.profile ? `${inputs[s.profile].technicians} tech × $${inputs[s.profile].wage}/hr × ${inputs[s.profile].minutes} min/day × 250 days` : s.sub}
            </div>
            {s.profile && (
              <div className="calculator-controls">
                {[ ["Technicians", "technicians", 1, 40], ["Hourly wage ($)", "wage", 10, 150], ["Cleaning min/day", "minutes", 5, 240] ].map(([label, key, min, max]) => (
                  <label key={key} className="calculator-field">
                    <span>{label}</span>
                    <input type="number" min={min} max={max} value={inputs[s.profile][key]} onChange={(event) => updateInput(s.profile, key, Math.max(min, Math.min(max, Number(event.target.value) || min)))} />
                  </label>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      <Lbl color={C.red}>
        ▶ Six Reasons Manual Cleaning Is Economically Unsustainable
      </Lbl>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {BURNING.painPoints.map((p, i) => (
          <Card
            key={i}
            style={{
              borderLeft: `3px solid ${C.yellow}`,
              padding: 0,
              overflow: "hidden",
            }}
          >
            <img
              src={p.img}
              alt={p.title}
              style={{
                width: "100%",
                height: 120,
                objectFit: "cover",
                filter: "brightness(0.65)",
              }}
            />
            <div style={{ padding: "14px 18px" }}>
              <div
                style={{ display: "flex", gap: 10, alignItems: "flex-start" }}
              >
                <span style={{ fontSize: 20 }}>{p.icon}</span>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: C.yellow,
                      marginBottom: 8,
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: C.text,
                      marginBottom: 4,
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color: C.muted, fontSize: 9 }}>
                      INDUSTRIAL{" "}
                    </span>
                    {p.industrial}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: C.textSub,
                      marginBottom: 12,
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color: C.muted, fontSize: 9 }}>
                      AUTOMOTIVE{" "}
                    </span>
                    {p.automotive}
                  </div>
                  <div
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      borderRadius: 3,
                      padding: "7px 12px",
                      display: "flex",
                      gap: 10,
                      alignItems: "baseline",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Syne',sans-serif",
                        fontSize: 17,
                        fontWeight: 900,
                        color: C.yellow,
                      }}
                    >
                      {p.stat}
                    </span>
                    <span style={{ fontSize: 10, color: C.textSub }}>
                      {p.statLabel}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      color: C.muted,
                      marginTop: 5,
                      fontStyle: "italic",
                    }}
                  >
                    Source: {p.source}
                  </div>
                </div>
              </div>
            </div>
            {s.profile && (
              <div className="calculator-controls">
                {[ ["Technicians", "technicians", 1, 40], ["Hourly wage ($)", "wage", 10, 150], ["Cleaning min/day", "minutes", 5, 240] ].map(([label, key, min, max]) => (
                  <label key={key} className="calculator-field">
                    <span>{label}</span>
                    <input type="number" min={min} max={max} value={inputs[s.profile][key]} onChange={(event) => updateInput(s.profile, key, Math.max(min, Math.min(max, Number(event.target.value) || min)))} />
                  </label>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      <Lbl color={C.red}>▶ Market risk by segment</Lbl>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {Object.entries(BURNING.riskBySegment).map(([seg, r]) => (
          <Card
            key={seg}
            style={{
              borderTop: `3px solid ${C.yellow}`,
              padding: 0,
              overflow: "hidden",
            }}
          >
            <div style={{ position: "relative", height: 100 }}>
              <img
                src={r.img}
                alt={seg}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "brightness(0.4)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0 18px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 9,
                      color: C.yellow,
                      letterSpacing: 2,
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    {seg} segment
                  </div>
                  <div
                    style={{ fontSize: 14, fontWeight: 700, color: C.white }}
                  >
                    {r.headline}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: "'Syne',sans-serif",
                      fontSize: 28,
                      fontWeight: 900,
                      color: C.red,
                    }}
                  >
                    {r.riskLevel}
                    <span style={{ fontSize: 12 }}>%</span>
                  </div>
                  <div style={{ fontSize: 9, color: C.muted }}>RISK SCORE</div>
                </div>
              </div>
            </div>
            <div style={{ padding: "14px 18px" }}>
              <Bar value={r.riskLevel} color={C.red} />
              <div style={{ marginTop: 12 }}>
                {r.points.map((pt, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", gap: 8, marginBottom: 6 }}
                  >
                    <span style={{ color: C.yellow, fontSize: 10 }}>▸</span>
                    <span
                      style={{
                        fontSize: 11,
                        color: C.textSub,
                        lineHeight: 1.6,
                      }}
                    >
                      {pt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {s.profile && (
              <div className="calculator-controls">
                {[ ["Technicians", "technicians", 1, 40], ["Hourly wage ($)", "wage", 10, 150], ["Cleaning min/day", "minutes", 5, 240] ].map(([label, key, min, max]) => (
                  <label key={key} className="calculator-field">
                    <span>{label}</span>
                    <input type="number" min={min} max={max} value={inputs[s.profile][key]} onChange={(event) => updateInput(s.profile, key, Math.max(min, Math.min(max, Number(event.target.value) || min)))} />
                  </label>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

const ALL_YEARS = [
  2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035,
];
const ALL_DATA = ALL_YEARS.map((y) => getYearData(y));
const IND_ADOPT = ALL_DATA.map((d) => d.automationShare.industrial);
const AUTO_ADOPT = ALL_DATA.map((d) => d.automationShare.automotive);
const MANUAL_COST = [
  8200, 8650, 9100, 9800, 10500, 11650, 12800, 14500, 16200, 18600, 21000,
];
const AUTO_COST = [
  12400, 11600, 10800, 9850, 8900, 8250, 7600, 7200, 6800, 6500, 6200,
];
const ROI_YRS = [5.2, 4.5, 3.8, 3.1, 2.1, 1.7, 1.4, 1.1, 0.9, 0.7, 0.5];

function SVGLineChart({ datasets, yMax, yLabel, height = 220 }) {
  const W = 620,
    H = height,
    PL = 48,
    PR = 12,
    PT = 12,
    PB = 30;
  const cW = W - PL - PR,
    cH = H - PT - PB;
  const n = datasets[0].data.length;
  const xPos = (i) => PL + (i / (n - 1)) * cW;
  const yPos = (v) => PT + cH - (v / yMax) * cH;
  const pts = (data) => data.map((v, i) => `${xPos(i)},${yPos(v)}`).join(" ");
  const gridLines = [0, 25, 50, 75, 100].filter((v) => v <= yMax);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      {gridLines.map((v) => (
        <g key={v}>
          <line
            x1={PL}
            y1={yPos(v)}
            x2={W - PR}
            y2={yPos(v)}
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
          />
          <text
            x={PL - 4}
            y={yPos(v) + 4}
            textAnchor="end"
            fontSize="9"
            fill={C.muted}
          >
            {yLabel(v)}
          </text>
        </g>
      ))}
      {ALL_YEARS.map((yr, i) => (
        <text
          key={yr}
          x={xPos(i)}
          y={H - 6}
          textAnchor="middle"
          fontSize="9"
          fill={C.muted}
        >
          {i % 2 === 0 ? yr : ""}
        </text>
      ))}
      {datasets.map((ds, di) => (
        <g key={di}>
          <polyline
            points={pts(ds.data)}
            fill="none"
            stroke={ds.color}
            strokeWidth="2.5"
            strokeDasharray={ds.dashed ? "6 3" : "none"}
          />
          {ds.data.map((v, i) => (
            <circle key={i} cx={xPos(i)} cy={yPos(v)} r="3.5" fill={ds.color} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function SVGBarChart({
  datasets,
  yMax,
  yLabel,
  height = 220,
  grouped = false,
}) {
  const W = 620,
    H = height,
    PL = 52,
    PR = 12,
    PT = 12,
    PB = 30;
  const cW = W - PL - PR,
    cH = H - PT - PB;
  const n = ALL_YEARS.length;
  const slotW = cW / n;
  const nDS = datasets.length;
  const barW = grouped ? (slotW * 0.8) / nDS : slotW * 0.6;
  const yPos = (v) => PT + cH - (v / yMax) * cH;
  const barH = (v) => (v / yMax) * cH;
  const gridVals = [0, yMax * 0.25, yMax * 0.5, yMax * 0.75, yMax].map(
    Math.round
  );

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      {gridVals.map((v) => (
        <g key={v}>
          <line
            x1={PL}
            y1={yPos(v)}
            x2={W - PR}
            y2={yPos(v)}
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
          />
          <text
            x={PL - 4}
            y={yPos(v) + 4}
            textAnchor="end"
            fontSize="9"
            fill={C.muted}
          >
            {yLabel(v)}
          </text>
        </g>
      ))}
      {ALL_YEARS.map((yr, i) => {
        const slotX = PL + i * slotW;
        return (
          <g key={yr}>
            {datasets.map((ds, di) => {
              const bx = grouped
                ? slotX + slotW * 0.1 + di * barW
                : slotX + (slotW - barW) / 2;
              const v = ds.data[i];
              return (
                <rect
                  key={di}
                  x={bx}
                  y={yPos(v)}
                  width={barW - 2}
                  height={barH(v)}
                  fill={Array.isArray(ds.color) ? ds.color[i] : ds.color}
                  rx="2"
                />
              );
            })}
            {i % 2 === 0 && (
              <text
                x={slotX + slotW / 2}
                y={H - 6}
                textAnchor="middle"
                fontSize="9"
                fill={C.muted}
              >
                {yr}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Legend({ items }) {
  return (
    <div
      style={{ display: "flex", gap: 16, marginBottom: 10, flexWrap: "wrap" }}
    >
      {items.map(([color, label]) => (
        <div
          key={label}
          style={{ display: "flex", alignItems: "center", gap: 6 }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              background: color,
              borderRadius: 2,
            }}
          />
          <span style={{ fontSize: 11, color: C.muted }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function MarketTrendsTab() {
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[
          { label: "Revenue at risk by 2028", value: "~$2.4B", color: C.red },
          { label: "Tipping point year", value: "2027", color: C.yellow },
          { label: "Competitors moving now", value: "3–4", color: C.yellow },
          { label: "ROI under 1 yr from", value: "2033", color: C.green },
        ].map((s) => (
          <Card
            key={s.label}
            style={{ borderTop: `3px solid ${s.color}`, textAlign: "center" }}
          >
            <div
              style={{
                fontSize: 9,
                color: C.muted,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              {s.label}
            </div>
            <div
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: 26,
                fontWeight: 900,
                color: s.color,
              }}
            >
              {s.value}
            </div>
            {s.profile && (
              <div className="calculator-controls">
                {[ ["Technicians", "technicians", 1, 40], ["Hourly wage ($)", "wage", 10, 150], ["Cleaning min/day", "minutes", 5, 240] ].map(([label, key, min, max]) => (
                  <label key={key} className="calculator-field">
                    <span>{label}</span>
                    <input type="number" min={min} max={max} value={inputs[s.profile][key]} onChange={(event) => updateInput(s.profile, key, Math.max(min, Math.min(max, Number(event.target.value) || min)))} />
                  </label>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      <Card style={{ marginBottom: 16 }}>
        <Lbl color={C.yellow}>Automation adoption rate — 2025 to 2035</Lbl>
        <Legend
          items={[
            [C.yellow, "Industrial"],
            [C.green, "Automotive"],
          ]}
        />
        <SVGLineChart
          yMax={100}
          yLabel={(v) => v + "%"}
          datasets={[
            { data: IND_ADOPT, color: C.yellow },
            { data: AUTO_ADOPT, color: C.green, dashed: true },
          ]}
        />
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <Lbl color={C.yellow}>
          Annual cleaning cost — manual vs automated ($/yr)
        </Lbl>
        <Legend
          items={[
            [C.red, "Manual"],
            [C.green, "Automated"],
          ]}
        />
        <SVGBarChart
          yMax={22000}
          yLabel={(v) => "$" + (v / 1000).toFixed(0) + "K"}
          grouped={true}
          datasets={[
            { data: MANUAL_COST, color: C.red },
            { data: AUTO_COST, color: C.green },
          ]}
        />
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <Lbl color={C.yellow}>Years to ROI breakeven — shrinking fast</Lbl>
        <Legend
          items={[
            [C.red, "> 2.5 yrs — urgent"],
            [C.yellow, "1–2.5 yrs — act now"],
            [C.green, "< 1 yr — no-brainer"],
          ]}
        />
        <SVGBarChart
          yMax={6}
          yLabel={(v) => v + "yr"}
          height={200}
          datasets={[
            {
              data: ROI_YRS,
              color: ROI_YRS.map((v) =>
                v <= 1 ? C.green : v <= 2.5 ? C.yellow : C.red
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}

export default function App() {
  const [inputVal, setInputVal] = useState("");
  const [year, setYear] = useState(null);
  const [tab, setTab] = useState(0);
  const [seg, setSeg] = useState("automotive");
  const [error, setError] = useState("");
  const [reveal, setReveal] = useState(false);
  const [aInd, setAInd] = useState(0);
  const [aAuto, setAAuto] = useState(0);

  const data = year ? getYearData(year) : null;

  useEffect(() => {
    if (!data) return;
    setReveal(false);
    setAInd(0);
    setAAuto(0);
    setTimeout(() => setReveal(true), 60);
    let i = 0;
    const ti = data.automationShare.industrial,
      ta = data.automationShare.automotive;
    const steps = 45;
    const tmr = setInterval(() => {
      i++;
      setAInd(Math.round(ti * Math.min(i / steps, 1)));
      setAAuto(Math.round(ta * Math.min(i / steps, 1)));
      if (i >= steps) clearInterval(tmr);
    }, 16);
    return () => clearInterval(tmr);
  }, [year]);

  const go = () => {
    const y = parseInt(inputVal);
    if (isNaN(y) || y < 2025 || y > 2035) {
      setError("Enter a year between 2025 and 2035");
      return;
    }
    setError("");
    setYear(y);
    setTab(1);
  };

  return (
    <div
      style={{
        "--brand-accent": C.yellow,
        "--brand-ink": C.blue,
        "--brand-panel": C.bgDeep,
        "--brand-border": C.border,
        "--brand-muted": C.muted,
        "--brand-text": C.white,        minHeight: "100vh",
        background: `linear-gradient(160deg, ${C.bg} 0%, ${C.bgDeep} 60%, ${C.panel} 100%)`,
        color: C.text,
        fontFamily: "'IBM Plex Mono','Courier New',monospace",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Syne:wght@700;800;900&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <div
        style={{
          background: C.blue,
          borderBottom: `4px solid ${C.yellow}`,
          padding: "0 28px",
          display: "flex",
          alignItems: "stretch",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "stretch" }}>
          <div
            style={{
              background: C.yellow,
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              marginRight: 20,
            }}
          >
            <span
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: 18,
                fontWeight: 900,
                color: C.blue,
                letterSpacing: 1,
              }}
            >
              {BRAND.companyName}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: 14,
                fontWeight: 800,
                color: C.white,
              }}
            >
              {BRAND.subtitle}
            </div>
            <div
              style={{
                fontSize: 9,
                color: "rgba(246,200,95,0.8)",
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              {BRAND.headerDetail}
            </div>
          </div>
        </div>
        <div className="header-actions">
          {BRAND.headerLabel && <span className="header-label">{BRAND.headerLabel}</span>}
          <button className="print-button" onClick={() => window.print()}>Export / Print Summary</button>
        </div>
      </div>

      <div style={{ padding: "22px 28px", maxWidth: 1020, margin: "0 auto" }}>
        {/* Year Input */}
        <Card style={{ marginBottom: 18, borderTop: `3px solid ${C.yellow}` }}>
          <Lbl>▶ Select Forecast Year (2025–2035)</Lbl>
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              alignItems: "flex-end",
            }}
          >
            <div>
              <input
                type="number"
                value={inputVal}
                min={2025}
                max={2035}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && go()}
                placeholder="2028"
                style={{
                  background: "rgba(0,0,0,0.4)",
                  border: `2px solid ${error ? C.red : C.yellow}`,
                  borderRadius: 3,
                  color: C.yellow,
                  fontSize: 28,
                  padding: "9px 14px",
                  width: 145,
                  fontFamily: "'IBM Plex Mono',monospace",
                  letterSpacing: 4,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
              {error && (
                <div style={{ color: C.red, fontSize: 11, marginTop: 5 }}>
                  ⚠ {error}
                </div>
              )}
            </div>
            <button
              onClick={go}
              style={{
                background: C.yellow,
                border: "none",
                color: C.blue,
                fontSize: 10,
                fontFamily: "'IBM Plex Mono',monospace",
                fontWeight: 900,
                letterSpacing: 2,
                padding: "12px 22px",
                cursor: "pointer",
                borderRadius: 3,
                textTransform: "uppercase",
              }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = ".85")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              FORECAST →
            </button>
          </div>
          <div
            style={{ display: "flex", gap: 5, marginTop: 12, flexWrap: "wrap" }}
          >
            {Array.from({ length: 11 }, (_, i) => 2025 + i).map((y) => (
              <button
                key={y}
                onClick={() => {
                  setInputVal(String(y));
                  setYear(y);
                  setTab(1);
                  setError("");
                }}
                style={{
                  background: year === y ? C.yellow : "rgba(0,0,0,0.3)",
                  border: `1px solid ${year === y ? C.yellow : C.border}`,
                  color: year === y ? C.blue : C.muted,
                  fontSize: 9,
                  fontFamily: "'IBM Plex Mono',monospace",
                  padding: "4px 9px",
                  cursor: "pointer",
                  borderRadius: 2,
                  fontWeight: year === y ? 900 : 400,
                  transition: "all .15s",
                }}
              >
                {y}
              </button>
            ))}
          </div>
        </Card>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: 4,
            marginBottom: 16,
            flexWrap: "wrap",
          }}
        >
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              style={{
                background: tab === i ? C.yellow : "rgba(0,0,0,0.3)",
                border: `1px solid ${tab === i ? C.yellow : C.border}`,
                color: tab === i ? C.blue : C.muted,
                fontSize: 9,
                fontFamily: "'IBM Plex Mono',monospace",
                letterSpacing: 1,
                padding: "7px 13px",
                cursor: "pointer",
                borderRadius: 2,
                fontWeight: tab === i ? 900 : 400,
                textTransform: "uppercase",
                transition: "all .15s",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 0 && <BurningTab />}
        {tab === 6 && <MarketTrendsTab />}

        {tab > 0 && tab < 6 && !data && (
          <div
            style={{
              textAlign: "center",
              padding: "70px 0",
              color: C.border,
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            ◼ Select a year above to load the forecast ◼
          </div>
        )}

        {tab > 0 && tab < 6 && data && (
          <div
            style={{
              opacity: reveal ? 1 : 0,
              transform: reveal ? "translateY(0)" : "translateY(12px)",
              transition: "all 0.4s ease",
            }}
          >
            {tab === 1 && (
              <div>
                <Card
                  style={{
                    borderLeft: `4px solid ${C.yellow}`,
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: 14,
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <Lbl color={C.muted}>{year} — Market Snapshot</Lbl>
                      <div
                        style={{
                          fontFamily: "'Syne',sans-serif",
                          fontSize: 18,
                          fontWeight: 800,
                          color: C.yellow,
                          marginBottom: 10,
                        }}
                      >
                        {data.headline}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: C.textSub,
                          lineHeight: 1.8,
                        }}
                      >
                        {data.summary}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      {[
                        ["Industrial", aInd, C.yellow],
                        ["Automotive", aAuto, C.white],
                      ].map(([lbl, val, col]) => (
                        <div
                          key={lbl}
                          style={{
                            background: "rgba(0,0,0,0.3)",
                            border: `1px solid ${C.yellow}44`,
                            borderTop: `3px solid ${C.yellow}`,
                            borderRadius: 3,
                            padding: "12px 14px",
                            textAlign: "center",
                            minWidth: 105,
                          }}
                        >
                          <div
                            style={{
                              fontSize: 9,
                              color: C.yellow,
                              letterSpacing: 2,
                              textTransform: "uppercase",
                              marginBottom: 4,
                            }}
                          >
                            {lbl}
                          </div>
                          <div
                            style={{
                              fontFamily: "'Syne',sans-serif",
                              fontSize: 36,
                              fontWeight: 900,
                              color: col,
                              lineHeight: 1,
                            }}
                          >
                            {val}
                            <span style={{ fontSize: 14 }}>%</span>
                          </div>
                          <div
                            style={{
                              fontSize: 9,
                              color: C.muted,
                              marginTop: 4,
                            }}
                          >
                            AUTOMATED
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                    gap: 12,
                  }}
                >
                  {[
                    {
                      title: "Top Market Driver",
                      rows: [
                        [
                          data.drivers[0].label,
                          `Strength: ${data.drivers[0].strength}%`,
                        ],
                        ["", data.drivers[0].note],
                      ],
                    },
                    {
                      title: "Top Barrier",
                      rows: [
                        [
                          data.barriers[0].label,
                          `Impact: ${data.barriers[0].strength}%`,
                        ],
                        ["", data.barriers[0].note],
                      ],
                    },
                    {
                      title: "TCO Snapshot",
                      rows: [
                        [
                          "Manual Annual Cost",
                          `$${data.tco.manual.annual.toLocaleString()}/yr`,
                        ],
                        [
                          "Automated Annual Cost",
                          `$${data.tco.automated.annual.toLocaleString()}/yr`,
                        ],
                        ["ROI Break-even", `${data.tco.roiYears} years`],
                      ],
                    },
                  ].map((card) => (
                    <Card
                      key={card.title}
                      style={{ borderTop: `2px solid ${C.yellow}` }}
                    >
                      <Lbl>{card.title}</Lbl>
                      {card.rows.map(([k, v], i) => (
                        <div key={i} style={{ marginBottom: 8 }}>
                          {k && (
                            <div style={{ fontSize: 9, color: C.muted }}>
                              {k}
                            </div>
                          )}
                          <div
                            style={{
                              fontSize: 11,
                              color: C.text,
                              fontWeight: 600,
                              lineHeight: 1.5,
                            }}
                          >
                            {v}
                          </div>
                        </div>
                      ))}
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {tab === 2 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                }}
              >
                {[
                  [data.drivers, C.green, "▲ Market Drivers"],
                  [data.barriers, C.red, "▼ Adoption Barriers"],
                ].map(([items, col, title]) => (
                  <Card key={title} style={{ borderTop: `2px solid ${col}` }}>
                    <Lbl color={col}>{title}</Lbl>
                    {items.map((d, i) => (
                      <div key={i} style={{ marginBottom: 18 }}>
                        <div
                          style={{
                            fontSize: 12,
                            color: C.yellow,
                            fontWeight: 600,
                            marginBottom: 6,
                          }}
                        >
                          {d.label}
                        </div>
                        <Bar value={d.strength} color={col} />
                        <div
                          style={{
                            fontSize: 11,
                            color: C.textSub,
                            marginTop: 5,
                            lineHeight: 1.6,
                          }}
                        >
                          {d.note}
                        </div>
                      </div>
                    ))}
                  </Card>
                ))}
              </div>
            )}

            {tab === 3 && (
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                  {["industrial", "automotive"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSeg(s)}
                      style={{
                        background: seg === s ? C.yellow : "rgba(0,0,0,0.3)",
                        border: `1px solid ${seg === s ? C.yellow : C.border}`,
                        color: seg === s ? C.blue : C.muted,
                        fontSize: 9,
                        fontFamily: "'IBM Plex Mono',monospace",
                        letterSpacing: 1,
                        padding: "6px 14px",
                        cursor: "pointer",
                        borderRadius: 2,
                        textTransform: "uppercase",
                        fontWeight: seg === s ? 900 : 400,
                      }}
                    >
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                    gap: 12,
                    marginBottom: 16,
                  }}
                >
                  {data.technologies[seg].map((tech, i) => (
                    <Card
                      key={i}
                      style={{
                        borderTop: `3px solid ${
                          tech.trajectory === "growing"
                            ? C.green
                            : tech.trajectory === "declining"
                            ? C.red
                            : C.yellow
                        }`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: 10,
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 12,
                            color: C.white,
                            fontWeight: 600,
                          }}
                        >
                          {tech.name}
                        </div>
                        <Traj t={tech.trajectory} />
                      </div>
                      <div
                        style={{
                          fontFamily: "'Syne',sans-serif",
                          fontSize: 30,
                          fontWeight: 900,
                          color: C.yellow,
                          marginBottom: 8,
                        }}
                      >
                        {tech.share}
                        <span style={{ fontSize: 13 }}>%</span>
                      </div>
                      <div
                        style={{
                          background: "rgba(0,0,0,0.3)",
                          borderRadius: 2,
                          height: 4,
                        }}
                      >
                        <div
                          style={{
                            width: `${tech.share}%`,
                            height: "100%",
                            background: C.yellow,
                            borderRadius: 2,
                          }}
                        />
                      </div>
                      <div
                        style={{
                          fontSize: 9,
                          color: C.muted,
                          marginTop: 8,
                          textTransform: "uppercase",
                        }}
                      >
                        Market Share ·{" "}
                        {seg.charAt(0).toUpperCase() + seg.slice(1)}
                      </div>
                    </Card>
                  ))}
                </div>
                <Card>
                  <Lbl color={C.yellow}>
                    Technology market share — industrial segment (2025–2035)
                  </Lbl>
                  <Legend
                    items={[
                      [C.chartNeutral, "Manual solvent"],
                      [C.chartBlue, "Aqueous spray/immersion"],
                      [C.chartPurple, "IoT/smart washers"],
                      [C.chartMint, "Ultrasonic"],
                    ]}
                  />
                  <SVGLineChart
                    yMax={80}
                    yLabel={(v) => v + "%"}
                    datasets={[
                      {
                        data: [62, 56, 50, 43, 36, 29, 22, 17, 12, 9, 6],
                        color: C.chartNeutral,
                        dashed: true,
                      },
                      {
                        data: [22, 25, 28, 31, 35, 37, 38, 38, 42, 38, 31],
                        color: C.chartBlue,
                      },
                      {
                        data: [8, 11, 14, 18, 22, 27, 32, 38, 38, 44, 53],
                        color: C.chartPurple,
                      },
                      {
                        data: [8, 8, 8, 8, 7, 7, 8, 7, 8, 9, 10],
                        color: C.chartMint,
                        dashed: true,
                      },
                    ]}
                  />
                </Card>
              </div>
            )}

            {tab === 4 && (
              <div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  {[
                    ["Manual Cleaning", data.tco.manual, C.red],
                    ["Automated Cleaning", data.tco.automated, C.green],
                  ].map(([label, costs, col]) => (
                    <Card key={label} style={{ borderTop: `3px solid ${col}` }}>
                      <Lbl color={col}>{label}</Lbl>
                      <div
                        style={{
                          fontFamily: "'Syne',sans-serif",
                          fontSize: 32,
                          fontWeight: 900,
                          color: col,
                          marginBottom: 16,
                        }}
                      >
                        ${costs.annual.toLocaleString()}
                        <span style={{ fontSize: 11, color: C.muted }}>
                          /yr
                        </span>
                      </div>
                      {[
                        ["Labor", costs.labor],
                        ["Chemistry", costs.chemistry],
                        ["Compliance", costs.compliance],
                        ...(costs.capex
                          ? [["CapEx Amortized", costs.capex]]
                          : []),
                      ].map(([k, v]) => (
                        <div
                          key={k}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 8,
                            fontSize: 11,
                          }}
                        >
                          <span style={{ color: C.muted }}>{k}</span>
                          <span style={{ color: C.textSub }}>
                            ${v.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </Card>
                  ))}
                </div>
                <Card
                  style={{
                    borderLeft: `4px solid ${C.yellow}`,
                    display: "flex",
                    gap: 20,
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <Lbl>ROI Break-even</Lbl>
                    <div
                      style={{
                        fontFamily: "'Syne',sans-serif",
                        fontSize: 34,
                        fontWeight: 900,
                        color: C.yellow,
                      }}
                    >
                      {data.tco.roiYears}
                      <span style={{ fontSize: 13, color: C.muted }}> yrs</span>
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      minWidth: 200,
                      fontSize: 12,
                      color: C.textSub,
                      lineHeight: 1.8,
                    }}
                  >
                    {data.tco.insight}
                  </div>
                </Card>
              </div>
            )}

            {tab === 5 && (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                <Lbl>Strategic Recommendations — {year}</Lbl>
                {data.recommendations.map((r, i) => (
                  <Card
                    key={i}
                    style={{
                      display: "flex",
                      gap: 16,
                      alignItems: "flex-start",
                      borderLeft: `3px solid ${
                        r.priority === "High"
                          ? C.red
                          : r.priority === "Medium"
                          ? C.yellow
                          : C.muted
                      }`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Syne',sans-serif",
                        fontSize: 24,
                        fontWeight: 900,
                        color: C.border,
                        minWidth: 28,
                      }}
                    >
                      0{i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 8,
                          flexWrap: "wrap",
                        }}
                      >
                        <Badge
                          label={r.priority}
                          color={
                            r.priority === "High"
                              ? C.red
                              : r.priority === "Medium"
                              ? C.yellow
                              : C.muted
                          }
                        />
                        <div
                          style={{
                            fontSize: 13,
                            color: C.yellow,
                            fontWeight: 600,
                          }}
                        >
                          {r.action}
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: C.textSub,
                          lineHeight: 1.7,
                        }}
                      >
                        {r.rationale}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div
        style={{
          borderTop: `3px solid ${C.yellow}`,
          background: C.blue,
          padding: "12px 28px",
          fontSize: 9,
          color: "rgba(246,200,95,0.7)",
          letterSpacing: 2,
          textTransform: "uppercase",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <span>{BRAND.footerText}</span>
      </div>
    </div>
  );
}
















