import type { Thesis } from "@/lib/types";

export const theses: Thesis[] = [
  {
    id: "t-ai-capex",
    slug: "ai-capex-stays-elevated-through-2027",
    title: "AI capex stays elevated through 2027 without a matching productivity impulse",
    question:
      "Can hyperscaler and enterprise AI spend remain high through 2027 even if macro productivity statistics stay dull?",
    hypothesis:
      "Yes. The cycle is still in the buildout phase. Power, sites, and model deployment keep the cheques writing. NIPA productivity will lag.",
    currentView:
      "The spend is real and likely to stay high. The productivity payoff is later and narrower than the equity narrative implies. Power and depreciation are the constraints to watch, not whether ‘AI is a thing.’",
    status: "active",
    category: "AI",
    image: "/images/gpu-hall.webp",
    timeHorizon: "Through 2027",
    probabilities: { bull: 25, base: 50, bear: 25 },
    evidence: [
      "Multi-year capex guidance from large cloud providers has been revised up more often than down since 2024.",
      "Physical constraints (power, interconnect, equipment) extend the construction clock, which extends booked spend.",
      "Enterprise adoption is messy and slow — which, paradoxically, keeps the infrastructure race alive rather than completing it.",
    ],
    counterEvidence: [
      "A demand air-pocket is still possible if model improvements disappoint CFOs.",
      "Efficiency gains could cap unit demand even as use cases grow.",
      "Financing conditions for non-hyperscaler buyers are not as easy as 2021.",
    ],
    alternatives: [
      "Capex rolls over in 2026 as GPU supply catches up and CIOs pause.",
      "Spend stays high and productivity shows up early in a handful of sectors, validating the bull case faster than we allow.",
      "The cycle becomes a utility-like regulated buildout with lower equity returns and steadier volumes.",
    ],
    historicalAnalogues: [
      "US electrification: long physical plant, delayed measured productivity.",
      "1990s fibre: capacity ahead of demand — a risk analogue, not our base case.",
      "Mobile data capex 2010s: spend stayed high while unit prices fell.",
    ],
    secondOrderEffects: [
      "Power equipment, turbines, and transformers inherit scarcity rents.",
      "GPU residual values become a credit story, not only a tech story.",
      "Energy-intensive geographies gain a locational premium for data centres.",
    ],
    feedbackLoops: [
      "More spend → more power demand → longer interconnect → more capex to hold place in queue.",
      "Competitive fear among hyperscalers prevents a coordinated pause.",
    ],
    catalysts: [
      "Next hyperscaler capex guide (up or down).",
      "Utility IRP revisions and interconnect reform.",
      "Useful-life and residual-value disclosures.",
      "Any CIO-level survey showing budget freezes.",
    ],
    invalidation:
      "Two consecutive capex-guide cuts from more than one hyperscaler, explicitly demand-driven, plus a clear decline in power-related order backlogs. A single missed quarter is not invalidation.",
    marketImplications:
      "Stay with the buildout complex (power, cooling, interconnect, selective semiconductors) rather than treating every AI-adjacent equity as the same duration asset. Do not underwrite a 2026 productivity boom as a base case.",
    relatedResearch: ["r-power-constraint", "r-gpu-depreciation"],
    communitySeed: { bull: 31, base: 44, bear: 25 },
    updates: [
      {
        date: "2025-11-12",
        previous: { bull: 35, base: 45, bear: 20 },
        next: { bull: 30, base: 45, bear: 25 },
        reason:
          "Initial useful-life chatter and a softer secondary market for prior-generation chips. Spend still high; residual-value risk rose.",
      },
      {
        date: "2026-03-04",
        previous: { bull: 30, base: 45, bear: 25 },
        next: { bull: 25, base: 50, bear: 25 },
        reason:
          "Power and interconnect delays became the dominant constraint in company commentary. Base case lengthened; bullish ‘fast productivity’ case cut.",
      },
      {
        date: "2026-08-21",
        previous: { bull: 25, base: 50, bear: 25 },
        next: { bull: 25, base: 50, bear: 25 },
        reason:
          "Held. GPU supply commentary eased; interconnect commentary did not. No material change in probabilities, only in the mechanism we emphasise.",
      },
    ],
  },
  {
    id: "t-sticky-inflation",
    slug: "us-core-inflation-above-2-5-through-2026",
    title: "US core inflation stays above 2.5% through end-2026",
    question:
      "Does US core inflation settle near the Fed’s 2% target this year, or does it stall above 2.5%?",
    hypothesis:
      "It stalls. Services, shelter lag, and fiscal impulse keep a floor under core. 2% is a wish, not a base case, for 2026.",
    currentView:
      "Disinflation happened. The last mile is a different regime. We treat ‘above 2.5% core through 2026’ as the live hypothesis, with a two-sided risk: a growth scare that undershoots, or a re-acceleration if financial conditions ease too far.",
    status: "active",
    category: "Macro",
    image: "/images/inflation.webp",
    timeHorizon: "Through December 2026",
    probabilities: { bull: 20, base: 55, bear: 25 },
    evidence: [
      "Services ex-housing has cooled less cleanly than goods. That is the core of the last-mile problem.",
      "Fiscal impulse remains expansionary relative to a 2% inflation world.",
      "Labour market rebalancing has not produced a wage path that obviously delivers 2% on its own.",
      "Financial conditions have been eased by equity valuations even when the policy rate was unchanged.",
    ],
    counterEvidence: [
      "Lagged shelter may still deliver a few friendly CPI prints.",
      "A sharper labour-market break would pull core down faster than our base case.",
      "If PCE is the scoreboard, some months will look like mission accomplished without the regime having changed.",
    ],
    alternatives: [
      "Hard landing: inflation undershoots 2% as unemployment jumps — bear case for growth, bull case for this thesis being wrong on inflation.",
      "Re-acceleration: conditions ease, goods stop helping, and core moves back up.",
    ],
    historicalAnalogues: [
      "1970s last-mile failures — used as a mechanism warning, not a prediction of repeats.",
      "2011–19: inflation can undershoot for years if demand is weak. That is the main way we are wrong.",
    ],
    secondOrderEffects: [
      "A higher-for-longer real-rate path keeps pressure on long-duration equity.",
      "Fiscal interest costs stay politically live.",
      "Housing affordability remains a political variable, not just a CPI weight.",
    ],
    feedbackLoops: [
      "Sticky inflation → delayed cuts → growth scare → delayed inflation progress via weaker demand — possible, not base case.",
      "Easier financial conditions via equities → slower last mile.",
    ],
    catalysts: [
      "CPI / PCE services ex-housing.",
      "ECI and wage trackers.",
      "FOMC SEP inflation dots and reaction-function language.",
      "Fiscal bills that add or subtract near-term impulse.",
    ],
    invalidation:
      "Three consecutive core PCE prints consistent with a 2% run-rate, plus wage deceleration that is not just composition effects. A single friendly shelter print is not invalidation.",
    marketImplications:
      "Do not price a full 2010s cut cycle as the base case. The bull case for duration needs a growth scare or genuine last-mile victory. We are not selling that victory yet.",
    relatedResearch: ["r-fiscal-dominance", "r-erp", "r-pce-cpi"],
    communitySeed: { bull: 18, base: 47, bear: 35 },
    updates: [
      {
        date: "2025-09-18",
        previous: { bull: 25, base: 45, bear: 30 },
        next: { bull: 20, base: 50, bear: 30 },
        reason:
          "Services were stickier than our early-2025 assumption. Cut the ‘smooth last mile’ bull case.",
      },
      {
        date: "2026-01-22",
        previous: { bull: 20, base: 50, bear: 30 },
        next: { bull: 20, base: 55, bear: 25 },
        reason:
          "Labour rebalancing without a break reduced the hard-landing bear on inflation. Base case raised.",
      },
      {
        date: "2026-08-04",
        previous: { bull: 20, base: 55, bear: 25 },
        next: { bull: 20, base: 55, bear: 25 },
        reason:
          "Held after the latest PCE–CPI comparison. Measurement gap is not evidence of a 2% regime.",
      },
    ],
  },
  {
    id: "t-india-consumption",
    slug: "india-consumption-recovery-delayed-fy27",
    title: "India’s consumption recovery is delayed into FY27",
    question:
      "Does Indian consumption re-accelerate in the current fiscal year, or does it slip into FY27?",
    hypothesis:
      "It slips. Urban fatigue, mixed rural, and high real rates for the bottom of the pyramid delay a broad recovery.",
    currentView:
      "Earnings can still work in pockets. A broad consumption-led rerating is early. We would rather see volumes and rural prints than another narrative about ‘the Indian consumer.’",
    status: "active",
    category: "India",
    image: "/images/india.webp",
    timeHorizon: "FY26–FY27",
    probabilities: { bull: 20, base: 50, bear: 30 },
    evidence: [
      "Recent results commentary on volume growth has been mixed across staples and discretionary.",
      "Credit growth remains a support — and a late-cycle risk if it is doing the consumer’s job.",
      "Food and gold prices have eaten into real purchasing power in prior quarters; that heals slowly.",
    ],
    counterEvidence: [
      "A good monsoon and softer food prices can turn rural faster than urban desks expect.",
      "Formalisation and GST-paying cohorts may be healthier than headline rural surveys.",
      "Rate cuts, if they come, would help the EMI-sensitive urban buyer.",
    ],
    alternatives: [
      "V-shaped rural rebound in the next two quarters.",
      "Stagflation-lite: prices sticky, volumes weak, earnings held up by mix and premiumisation.",
    ],
    historicalAnalogues: [
      "India 2011–13: narrative stayed ahead of the consumer.",
      "Post-demonetisation and GST: formalisation was real; the consumption path was not linear.",
    ],
    secondOrderEffects: [
      "Premiumisation continues even if volumes do not — a stock-picker’s market, not an index story.",
      "Fiscal support or transfers become more likely if rural stays weak into elections calendars.",
    ],
    feedbackLoops: [
      "Weak volumes → promotional intensity → margin risk for staples.",
      "Strong SIP flows can hold multiples even if consumption lags — until they cannot.",
    ],
    catalysts: [
      "Staples and two-wheeler volumes.",
      "RBI credit and deposit data.",
      "Monsoon progress and food inflation.",
      "Budget transfers and state-level rural schemes.",
    ],
    invalidation:
      "Two consecutive quarters of broad-based volume recovery across rural and urban discretionary, with staples volumes confirming. A single festive-season beat is not enough.",
    marketImplications:
      "Prefer balance-sheet quality and pricing power over high-beta consumer discretionary until volumes confirm. The country story can be right while this cycle is late.",
    relatedResearch: ["r-india-earnings"],
    communitySeed: { bull: 28, base: 41, bear: 31 },
    updates: [
      {
        date: "2026-02-10",
        previous: { bull: 30, base: 45, bear: 25 },
        next: { bull: 25, base: 45, bear: 30 },
        reason:
          "Festive-season commentary was less broad than hoped. Raised delay probability.",
      },
      {
        date: "2026-07-30",
        previous: { bull: 25, base: 45, bear: 30 },
        next: { bull: 20, base: 50, bear: 30 },
        reason:
          "Mixed rural/urban prints. Shifted weight from an FY26 recovery (bull) into the FY27 base case.",
      },
    ],
  },
  {
    id: "t-hard-landing-2024",
    slug: "us-hard-landing-in-2024",
    title: "The US hard landing of 2024",
    question: "Would the 2022–23 hiking cycle produce a US recession in 2024?",
    hypothesis:
      "Yes. Lagged tightening, a credit event, and a labour-market break would arrive in 2024.",
    currentView:
      "Invalidated. The recession did not arrive on that calendar. Growth slowed in places; it did not break.",
    status: "invalidated",
    category: "Macro",
    image: "/images/markets.webp",
    timeHorizon: "Calendar 2024",
    probabilities: { bull: 5, base: 15, bear: 80 },
    evidence: [
      "At the time: inverted curve, lagged tightening, regional-bank stress in 2023.",
      "Those were real signals. They were not sufficient.",
    ],
    counterEvidence: [
      "Labour market cooled without collapsing.",
      "Fiscal impulse and household balance sheets absorbed the rate shock better than the 1970s/2008 templates.",
      "Financial conditions eased via equities and spreads after the 2023 scare.",
    ],
    alternatives: [
      "Soft landing (what occurred).",
      "Delayed break in 2025–26 (still possible, but a different thesis).",
    ],
    historicalAnalogues: [
      "We over-weighted 2000 and 2008 lagged-rate analogues and under-weighted 1994–95.",
    ],
    secondOrderEffects: [
      "The miss taught us to separate ‘tightening works with a lag’ from ‘therefore recession on this calendar.’",
    ],
    feedbackLoops: [],
    catalysts: [],
    invalidation:
      "No NBER recession in 2024; labour market did not break. Thesis closed in January 2025.",
    marketImplications:
      "Closed. Remaining value is the lesson, not the position.",
    lesson:
      "Lags are real. Calendars are not. We treated an analogue as a clock. Fiscal impulse, household assets, and the absence of a broad credit crunch were in the file and under-weighted. A thesis can have the right mechanism and the wrong date. That is still a miss. We keep it here so the track record is not a highlight reel.",
    relatedResearch: [],
    communitySeed: { bull: 8, base: 12, bear: 80 },
    updates: [
      {
        date: "2023-06-14",
        previous: { bull: 15, base: 35, bear: 50 },
        next: { bull: 10, base: 30, bear: 60 },
        reason: "Regional-bank stress. Raised recession probability too far, too fast.",
      },
      {
        date: "2024-04-09",
        previous: { bull: 10, base: 30, bear: 60 },
        next: { bull: 15, base: 40, bear: 45 },
        reason: "Labour market cooling without breakage. Cut the hard-landing weight — still not enough.",
      },
      {
        date: "2025-01-15",
        previous: { bull: 15, base: 40, bear: 45 },
        next: { bull: 5, base: 15, bear: 80 },
        reason:
          "Calendar 2024 closed without a recession. Thesis invalidated. Residual mass moved to ‘we were wrong.’",
      },
    ],
  },
  {
    id: "t-fed-2pct-2025",
    slug: "fed-cuts-to-two-percent-by-mid-2025",
    title: "Fed funds at 2% by mid-2025",
    question:
      "Would the Federal Reserve cut the funds rate to around 2% by the middle of 2025?",
    hypothesis:
      "Yes. Disinflation plus a growth scare would force a full easing cycle.",
    currentView:
      "Invalidated. The cut cycle that arrived was shallower and later. 2% by mid-2025 did not happen.",
    status: "invalidated",
    category: "Macro",
    image: "/images/treasury.webp",
    timeHorizon: "By June 2025",
    probabilities: { bull: 5, base: 10, bear: 85 },
    evidence: [
      "At initiation: markets were pricing an aggressive easing path. We followed the market too closely.",
    ],
    counterEvidence: [
      "Inflation’s last mile stayed sticky.",
      "Growth did not break on the required schedule.",
      "FOMC communications never endorsed a return to the 2010s funds-rate regime.",
    ],
    alternatives: [
      "Higher-for-longer plateau (closer to what occurred).",
      "Emergency cuts on financial-stability grounds (did not occur at that scale).",
    ],
    historicalAnalogues: [
      "We borrowed the 2019-cut template and the 2007-cut template. Neither applied.",
    ],
    secondOrderEffects: [],
    feedbackLoops: [],
    catalysts: [],
    invalidation:
      "Funds rate still well above 2% at mid-2025. Closed.",
    marketImplications: "Closed.",
    lesson:
      "Do not let the forwards write the thesis. The market’s easing path was a hypothesis about the Fed, not evidence. We should have started from inflation mechanics and fiscal impulse, then asked what rate path that implied. We did it the other way round.",
    relatedResearch: ["r-fiscal-dominance"],
    communitySeed: { bull: 6, base: 11, bear: 83 },
    updates: [
      {
        date: "2024-09-20",
        previous: { bull: 40, base: 40, bear: 20 },
        next: { bull: 30, base: 45, bear: 25 },
        reason: "First cuts arrived, but the dots never showed 2% on our deadline.",
      },
      {
        date: "2025-03-19",
        previous: { bull: 30, base: 45, bear: 25 },
        next: { bull: 15, base: 35, bear: 50 },
        reason: "Sticky services and no growth break. Deadline was already implausible.",
      },
      {
        date: "2025-06-30",
        previous: { bull: 15, base: 35, bear: 50 },
        next: { bull: 5, base: 10, bear: 85 },
        reason: "Deadline passed. Invalidated. Lesson logged.",
      },
    ],
  },
];

export function getThesisById(id: string) {
  return theses.find((thesis) => thesis.id === id);
}

export function getThesisBySlug(slug: string) {
  return theses.find((thesis) => thesis.slug === slug);
}

export function getActiveTheses() {
  return theses.filter((thesis) => thesis.status === "active");
}

export function getCemeteryTheses() {
  return theses.filter((thesis) => thesis.status === "invalidated");
}

export function getAllUpdates() {
  return theses
    .flatMap((thesis) =>
      thesis.updates.map((update) => ({
        ...update,
        thesisId: thesis.id,
        thesisSlug: thesis.slug,
        thesisTitle: thesis.title,
        status: thesis.status,
      })),
    )
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
