import type { ResearchNote } from "@/lib/types";

export const researchNotes: ResearchNote[] = [
  {
    id: "r-power-constraint",
    slug: "power-is-the-binding-constraint",
    title: "Power is the binding constraint in the AI capex cycle",
    thesisLine: "GPU supply is easing. Grid interconnect is not.",
    category: "AI",
    image: "/images/power.webp",
    excerpt:
      "The bottleneck in the AI buildout has shifted from chips to electricity, land, and time-to-interconnect. That changes who captures the spend, and when productivity can show up.",
    author: "MacroVoid Desk",
    publishedAt: "2026-06-18",
    updatedAt: "2026-08-21",
    readingTime: 9,
    featured: true,
    relatedThesisId: "t-ai-capex",
    sections: {
      question:
        "If GPU availability is no longer the scarce input, what actually caps the AI investment cycle from here?",
      view: "The binding constraint has moved from semiconductors to power: generation, transmission, and interconnection queues. Capex can stay elevated even as chip lead times normalise, because the physical plant cannot be delivered on the same clock speed as model releases.",
      evidence: [
        "Hyperscaler capex commentary through 2025–26 has increasingly named power, cooling, and site readiness alongside GPUs. That is a change in language, not a marketing flourish.",
        "Interconnection queues in the US are measured in years, not quarters. A GPU cluster can be ordered faster than a substation can be energised.",
        "Utility and independent power producer filings show contracted data-centre load growing faster than near-term dispatchable capacity in several ISOs.",
        "Second-order: turbine, transformer, and high-voltage equipment lead times have lengthened. The constraint is cascading into the industrial supply chain, not staying inside Silicon Valley.",
      ],
      counterargument:
        "The bull case says efficiency gains (better utilisation, smaller models, custom silicon) will cut watts per token fast enough that power never becomes a hard stop. If model progress is mostly software, the grid argument is overstated. A milder version: gas peakers and behind-the-meter generation can be stood up faster than critics assume.",
      whatCouldChange: [
        "A clear, sustained drop in watts per unit of useful model output across frontier labs.",
        "A fast-track federal or state interconnect process that actually moves projects, not just announcements.",
        "A pause or cut in hyperscaler capex guidance that is explicitly demand-driven rather than power-constrained.",
        "Evidence that inference is migrating to cheaper, less power-dense locations at scale.",
      ],
      marketImplications:
        "If power is the bottleneck, the equity story splits. GPU vendors can keep selling into a long queue, but incremental scarcity rents migrate toward generation, transmission equipment, and landowners with permitted sites. Duration of the capex cycle lengthens; the productivity payoff is delayed. That is not automatically bearish for spend. It is bearish for the idea that 2027 looks like 2024, only smoother.",
      historicalContext:
        "Railroad and electrification buildouts had the same shape: the scarce input moved from the glamorous technology to the dull physical plant. Markets usually overpay the first scarcity and underpay the second until it is obvious. The 1990s fibre buildout is a weaker analogue — capacity arrived ahead of demand. Here, demand is visible and the plant is late.",
      latestUpdate:
        "21 Aug 2026 — We raised the probability that power remains the binding constraint through 2027 after several utility IRP updates and hyperscaler site delays. GPU pricing commentary has eased. Interconnect commentary has not.",
      bottomLine:
        "Treat ‘AI capex’ as an energy-and-construction cycle wearing a technology costume. The chip cycle can cool while the spend stays high. Productivity will not arrive on the GPU delivery schedule.",
    },
    sources: [
      { label: "US interconnection queue reports (ISO/RTO public data)" },
      { label: "Hyperscaler 10-K / earnings commentary on capex and infrastructure" },
      { label: "EIA electric power monthly and generator inventory" },
      { label: "Utility integrated resource plans (selected ISOs)" },
    ],
    chartIds: ["ai-capex-vs-power"],
  },
  {
    id: "r-fiscal-dominance",
    slug: "fiscal-dominance-is-no-longer-a-tail-risk",
    title: "Fiscal dominance is no longer a tail risk",
    thesisLine: "The Treasury market is now a constraint on monetary policy, not a residual.",
    category: "Macro",
    image: "/images/treasury.webp",
    excerpt:
      "Deficits, issuance, and the political cost of higher rates have moved from footnote to mechanism. The Fed can still hike. It cannot ignore the fiscal arithmetic.",
    author: "MacroVoid Desk",
    publishedAt: "2026-04-09",
    updatedAt: "2026-08-04",
    readingTime: 8,
    relatedThesisId: "t-sticky-inflation",
    sections: {
      question:
        "Has the US crossed from a world where monetary policy sets the fiscal constraint to one where fiscal policy sets the monetary constraint?",
      view: "Partially, yes. We do not need a textbook fiscal-dominance regime for the mechanism to matter. Large structural deficits plus a high stock of outstanding debt mean that the path of the funds rate now has a visible fiscal cost. That cost feeds back into political pressure, issuance design, and term premia.",
      evidence: [
        "CBO baseline deficits remain wide even in expansions. That is a level fact, not a cycle fact.",
        "Interest expense has become a first-order budget line. Rate paths are no longer fiscally free.",
        "Treasury has already shown a preference for managing duration and bill share when the long end is stressed. Issuance is a policy tool again.",
        "Term premium has reasserted itself after a decade of repression. That is how markets price a fiscal constraint before central banks admit one.",
      ],
      counterargument:
        "The Fed’s mandate is inflation and employment, not debt service. Independent institutions have ignored fiscal discomfort before. Foreign demand, a still-dominant dollar, and the absence of a true forced buyer of last resort (outside emergencies) argue that ‘dominance’ overstates the case. High rates can coexist with large deficits for a long time if inflation stays contained.",
      whatCouldChange: [
        "A credible multi-year consolidation path that markets believe, not a one-year outlay freeze.",
        "A sustained decline in term premium with no change in issuance mix — evidence that demand is elastic.",
        "Inflation dropping cleanly to target without financial-stability drama, which would loosen the political constraint.",
      ],
      marketImplications:
        "The distribution of outcomes is wider in long-duration assets. Cuts that the market wants for growth reasons may be delayed if inflation is sticky; cuts that the Treasury wants for debt-service reasons may arrive earlier if growth cracks. That is a two-way risk, not a one-way bearish rates view. Equities that assumed a 2010s discount-rate regime should not.",
      historicalContext:
        "Postwar US and 1970s UK episodes are the usual citations. Neither maps cleanly. The closer living analogue is Japan’s financial repression — except the US inflates into a global reserve currency with a much larger foreign float. We use history as a map of mechanisms, not a forecast of dates.",
      latestUpdate:
        "4 Aug 2026 — We kept the thesis active and nudged the base case up. Refunding language remains pragmatic. Nothing in the latest budget path reduces the structural deficit enough to retire the mechanism.",
      bottomLine:
        "Do not wait for an academic declaration of fiscal dominance. Watch issuance, term premium, and the political pain of interest costs. Those are the observables.",
    },
    sources: [
      { label: "CBO Budget and Economic Outlook" },
      { label: "US Treasury Quarterly Refunding" },
      { label: "Federal Reserve H.4.1 and FOMC communications" },
      { label: "Treasury Borrowing Advisory Committee minutes" },
    ],
    chartIds: ["macro-term-premium"],
  },
  {
    id: "r-india-earnings",
    slug: "india-earnings-are-real-multiples-are-not-forgiving",
    title: "India’s earnings cycle is real. The multiple is not forgiving.",
    thesisLine: "The growth story can be intact while the entry price is wrong.",
    category: "India",
    image: "/images/india.webp",
    excerpt:
      "Domestic earnings have broadened beyond a handful of financials. That is the bull case. Starting valuations leave little room for a pause in liquidity or a miss in consumption.",
    author: "MacroVoid Desk",
    publishedAt: "2026-05-22",
    updatedAt: "2026-07-30",
    readingTime: 7,
    relatedThesisId: "t-india-consumption",
    sections: {
      question:
        "Is Indian equity strength a compounding earnings story, or a valuation story that needs uninterrupted inflows?",
      view: "Both, in sequence. Earnings quality has improved and broadened. That is not a mirage. But the market is priced as if the compounding is already underwritten. Liquidity — domestic SIP flows, not just foreign — is doing as much work as earnings. When both run together, drawdowns are shallow. When one stumbles, the multiple has nowhere to hide.",
      evidence: [
        "Corporate results through recent seasons show profit growth that is no longer a one-sector event. That supports the structural bull case.",
        "Valuation premia versus India’s own history and versus other EM are elevated on most trailing and forward measures used by the Street. We treat those as conditions, not as a timing trigger.",
        "Domestic systematic flows have changed the buyer set. That is a genuine structural shift. It is also a crowding condition.",
        "Rural and urban consumption prints have been uneven. A consumption miss is the cleanest way this thesis is tested.",
      ],
      counterargument:
        "India can grow into the multiple. Demographics, formalisation, public capex, and a deepening local investor base argue that ‘expensive’ is the wrong frame — it is a lower-risk compounding asset that should trade rich. If FIIs are underweight, any reallocation is fuel, not risk.",
      whatCouldChange: [
        "A broad consumption recovery that converts into earnings without multiple compression.",
        "A sustained FII reallocation that absorbs supply without price weakness.",
        "A policy or monsoon shock that hits rural demand harder than the market’s base case.",
        "Credit growth slowing while valuations stay at cycle highs.",
      ],
      marketImplications:
        "We would rather be picky inside India than be ‘out of India’. The research question is not whether the decade works. It is whether the next 12–18 months pay you to wait. High-quality compounders can still be held. Index-level beta is a different decision.",
      historicalContext:
        "2017–18 and late-2021 were periods where the India narrative was also intact and the multiple was the risk. Both were followed by time, not always by collapse. Time is the usual way expensive compounders correct.",
      latestUpdate:
        "30 Jul 2026 — Consumption commentary from recent results was mixed. We did not change the official probability. We are watching rural demand and credit growth as the next evidence, not the headline index.",
      bottomLine:
        "Respect the earnings. Do not confuse a good country story with a cheap market. The invalidation is a consumption miss, not a Twitter argument about GDP.",
    },
    sources: [
      { label: "Company filings and results transcripts (Nifty coverage universe)" },
      { label: "RBI monetary policy and credit growth releases" },
      { label: "MoSPI consumption and inflation prints" },
      { label: "NSE / BSE market statistics (flows and valuations as published)" },
    ],
    chartIds: ["india-earnings-vs-multiple"],
  },
  {
    id: "r-erp",
    slug: "equity-risk-premium-is-doing-the-feds-work",
    title: "The equity risk premium is doing the work the Fed will not",
    thesisLine: "Tight financial conditions can arrive through valuations, not through another hike.",
    category: "Markets",
    image: "/images/markets.webp",
    excerpt:
      "If the policy rate is stuck, the market can still tighten. Compressed risk premia are a condition, not a permanent feature. We are watching whether credit or equities blink first.",
    author: "MacroVoid Desk",
    publishedAt: "2026-03-11",
    updatedAt: "2026-08-12",
    readingTime: 8,
    relatedThesisId: "t-sticky-inflation",
    sections: {
      question:
        "With the policy rate near a plateau, are financial conditions actually easy because equities have done the easing?",
      view: "Yes, in the equity channel. Credit has been more disciplined. The result is a split regime: expensive risk in public equities, more reasonable compensation in parts of credit, and a policy rate that cannot easily validate either if inflation is sticky. The Fed does not need to hike for conditions to tighten. It only needs the equity premium to re-open.",
      evidence: [
        "Forward earnings yields versus real rates have been thin relative to the post-GFC median. That is a valuation statement, not a crash call.",
        "Credit spreads have not fully mirrored equity exuberance. That divergence is information.",
        "Positioning and buyback support can hold a compressed premium for a long time. They do not make it a cheap premium.",
        "Inflation still sitting above a 2% comfort zone means the Fed’s reaction function is not the 2010s reaction function.",
      ],
      counterargument:
        "A higher nominal growth path can justify a lower premium. If AI-related earnings are real and concentrated, the index-level premium is the wrong unit of analysis. Cash-rich corporates and household equity ownership also change the old ‘Fed put’ mapping.",
      whatCouldChange: [
        "A clean disinflation path that lets real rates fall without a growth scare.",
        "Earnings breadth expanding so the index is not a handful of duration stories.",
        "Credit spreads widening first — usually a better warning than an equity drawdown narrative.",
        "A policy pivot that is explicitly financial-stability driven rather than inflation driven.",
      ],
      marketImplications:
        "We would not use ‘the Fed is on hold’ as a synonym for ‘financial conditions are easy.’ Equity-duration assets are priced for patience. Credit may be the cleaner place to read stress. A re-opening of the premium can happen through prices or through earnings. Prices are faster.",
      historicalContext:
        "1999 and 2017–18 both showed compressed premia with a still-active Fed. One ended in a crash, one in a pause and grind. The common fact is not the ending. It is that the premium was a condition that eventually paid you to notice.",
      latestUpdate:
        "12 Aug 2026 — Credit remains quieter than equities. We treat that as a feature of the thesis, not a reason to retire it.",
      bottomLine:
        "The policy rate is not the only tightening instrument. Valuations are one. Watch credit for confirmation. Do not wait for another hike to take conditions seriously.",
    },
    sources: [
      { label: "Federal Reserve FOMC statements and SEP" },
      { label: "ICE BofA / FRED credit spread series (public)" },
      { label: "S&P and listed-company forward earnings (as published)" },
      { label: "Federal Reserve Financial Accounts (Z.1) for household equity exposure" },
    ],
    chartIds: ["markets-erp-credit"],
  },
  {
    id: "r-pce-cpi",
    slug: "pce-cpi-gap-is-measurement-not-victory",
    title: "The PCE–CPI gap is a measurement story, not a victory lap",
    thesisLine: "A lower PCE print does not, by itself, mean the inflation regime has changed.",
    category: "Macro",
    image: "/images/inflation.webp",
    excerpt:
      "Markets treat the gap between CPI and PCE as a signal. Sometimes it is just housing weights, healthcare, and formula. We separate the measurement from the claim.",
    author: "MacroVoid Desk",
    publishedAt: "2026-02-16",
    updatedAt: "2026-06-27",
    readingTime: 6,
    relatedThesisId: "t-sticky-inflation",
    sections: {
      question:
        "When PCE undershoots CPI, is inflation actually cooling, or are we watching a weighting difference?",
      view: "Often the latter. Shelter weights, healthcare treatment, and formula differences routinely open a gap. Policy still cares about PCE. Households still feel CPI-like baskets. A research desk that collapses the two will misread both the Fed and the politics of inflation.",
      evidence: [
        "BLS and BEA document the weight and formula differences. This is not esoteric. It is the first thing to check before writing a regime-change note.",
        "Shelter’s slower pass-through into CPI has repeatedly lagged market narratives about ‘inflation being done.’",
        "Services ex-housing has been the stickier core. That is where a genuine regime change would show up.",
        "Wages and unit labour costs remain the bridge from measurement to mechanism. If those do not ease, a PCE victory is cosmetic.",
      ],
      counterargument:
        "PCE is the Fed’s preferred gauge. If you are forecasting policy, CPI-as-lived-experience is the wrong target. Owners’ equivalent rent can also overstate housing inflation relative to new-tenant rents. In that reading, PCE is the cleaner signal and CPI is the lagging headline.",
      whatCouldChange: [
        "Services ex-housing cooling in both CPI and PCE for several months, not one print.",
        "New-tenant rent and wage data lining up in the same direction.",
        "A methodological revision that changes the gap’s level — treat as measurement, then reassess.",
      ],
      marketImplications:
        "Do not trade a single PCE undershoot as proof of a 2% regime. Rate-cut odds that live entirely inside a measurement gap will be fragile. The useful split is: policy-relevant PCE versus politically relevant CPI. They can diverge for a year and still both be ‘true.’",
      historicalContext:
        "The gap is a recurring feature, not a 2020s invention. Research notes that discovered it in 2023 were late. Notes that forget it in 2026 will be late again.",
      latestUpdate:
        "27 Jun 2026 — We re-checked the latest BLS/BEA releases. The gap remains mostly weights and shelter. No change to the sticky-inflation thesis on this evidence alone.",
      bottomLine:
        "Read the gap as a footnote unless services, wages, and shelter agree. Measurement is not a regime.",
    },
    sources: [
      { label: "BLS CPI and relative-importance tables" },
      { label: "BEA PCE price index methodology" },
      { label: "Atlanta Fed wage tracker / BLS ECI (public)" },
      { label: "BLS new tenant rent research and CPI housing notes" },
    ],
    chartIds: ["macro-inflation-gap"],
  },
  {
    id: "r-gpu-depreciation",
    slug: "gpu-depreciation-arrives-before-the-miracle",
    title: "GPU depreciation will hit before the productivity miracle",
    thesisLine: "The accounting cycle is shorter than the adoption cycle. That is a cash-flow fact.",
    category: "AI",
    image: "/images/chip.webp",
    excerpt:
      "Useful lives are being debated in footnotes while the equity story still assumes perpetual scarcity. Write-downs and shorter lives are how capex cycles age.",
    author: "MacroVoid Desk",
    publishedAt: "2026-07-08",
    updatedAt: "2026-08-26",
    readingTime: 7,
    currentlyResearching: true,
    relatedThesisId: "t-ai-capex",
    sections: {
      question:
        "If accelerator useful lives are shorter than the market’s implied adoption curve, who eats the residual value?",
      view: "Hyperscalers can absorb shorter lives if cash flow and competitive necessity demand it. The residual-value risk sits with anyone underwriting GPUs as long-duration assets: lessors, some neoclouds, and equity stories that capitalise scarcity into terminal values. Depreciation is how the cycle tells the truth before productivity statistics do.",
      evidence: [
        "Useful-life disclosures and residual-value assumptions in recent filings have started to move. That is usually a late-cycle tell, not an opening one.",
        "Model generations still stack faster than data-centre refresh cycles. That mismatch is the economic problem.",
        "Secondary-market prices for prior-generation accelerators are the cleanest public check on residual value. They will not wait for an analyst day.",
        "Financing structures for GPU fleets introduce leverage into an asset that may not have a 6-year life. Second-order risk lives in credit, not just in tech equity.",
      ],
      counterargument:
        "If demand for inference is broad enough, older chips remain economically useful at lower precision and batch sizes. A shorter accounting life can be conservative rather than prophetic. Custom silicon also changes the mix: not every accelerator is a merchant GPU with a brutal generation cycle.",
      whatCouldChange: [
        "Stable or rising secondary-market prices for last-generation chips.",
        "Hyperscalers extending, not shortening, useful lives in subsequent filings.",
        "Clear evidence that older fleets are fully utilised for inference at acceptable margins.",
        "A financing market that refinances GPU collateral without wider spreads.",
      ],
      marketImplications:
        "This is a reason to separate ‘AI demand is real’ from ‘AI assets are long duration.’ The first can be true while the second is not. Watch lessors, structured GPU finance, and any vendor whose growth assumes no residual-value debate.",
      historicalContext:
        "Telecom equipment in the early 2000s and semiconductor tools in prior downturns both showed the same sequence: demand stories lasted longer than asset lives. Accounting caught up before the narrative did.",
      latestUpdate:
        "26 Aug 2026 — This note is still open research. We are collecting useful-life footnotes and secondary-market prints. Official probabilities live on the related thesis, not in this draft’s adjectives.",
      bottomLine:
        "Capex can be rational and residual values can still be wrong. Follow the footnotes and the used-chip market. Do not wait for a productivity NIPA print to tell you the asset aged.",
    },
    sources: [
      { label: "Hyperscaler 10-K useful-life and depreciation disclosures" },
      { label: "Listed accelerator vendor commentary on generation cycles" },
      { label: "Public secondary-market indications (where available)" },
      { label: "FASB / accounting policy notes on PPE useful lives" },
    ],
    chartIds: ["ai-capex-vs-power"],
  },
];

export function getResearchBySlug(slug: string) {
  return researchNotes.find((note) => note.slug === slug);
}

export function getFeaturedResearch() {
  return researchNotes.find((note) => note.featured) ?? researchNotes[0];
}

export function getCurrentlyResearching() {
  return researchNotes.find((note) => note.currentlyResearching);
}

export function getRecentResearch(limit = 4, excludeId?: string) {
  return researchNotes
    .filter((note) => note.id !== excludeId)
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, limit);
}

export function getResearchByThesis(thesisId: string) {
  return researchNotes.filter((note) => note.relatedThesisId === thesisId);
}
