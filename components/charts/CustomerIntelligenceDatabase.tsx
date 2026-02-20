'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

// ─── DATA TYPES ───

interface PartnerRow {
  sNo: number | string
  companyName: string
  partnerType: string
  website: string
  businessOverview: string
  productCategory: string
  moleculeTechArea: string
  cropAlignment: string
  differentiationAngle: string
  partnershipModelOpenness: string
  territoryAvailability: string
  indiaPresence: string
  evidenceOfOpenness: string
  dossierRegistrationStatus: string
  indiaRegistrationStatus: string
  commercialPosture: string
  dealWatchouts: string
  keyContact: string
  contactEmail: string
  linkedIn: string
  outreachApproach: string
  notesFirstConversation: string
  fitScore: number | string
  priorityTier: string
  fitRationale: string
  sourceReference: string
}

// ─── SAMPLE DATA ───

const partnerData: PartnerRow[] = [
  {
    sNo: 1,
    companyName: 'Nihon Nohyaku Co., Ltd.\n(Nichino India Pvt. Ltd.)',
    partnerType: 'Innovator / Patent Holder',
    website: 'nihonnohyaku.co.jp',
    businessOverview: 'Japanese innovator with active R&D pipeline in insecticides and herbicides. Established India subsidiary',
    productCategory: 'Insecticide',
    moleculeTechArea: 'Flonicamid 50% WG — Novel chloride channel modulator (IRAC Grp 29)\nBenzpyrimoxan — Rice planthopper specialist',
    cropAlignment: 'Cotton, Vegetables, Chilli, Paddy (rice planthopper)',
    differentiationAngle: 'New chemistry MoA — no cross-resistance with neonicotinoids. Flonicamid is the only IRAC Grp 29 commercial product globally.',
    partnershipModelOpenness: 'Sub-licensing / Co-marketing (India exclusive or regional)',
    territoryAvailability: 'Open for South India — IL holds partial North India rights',
    indiaPresence: 'India subsidiary exists (Nichino India, Hyderabad)',
    evidenceOfOpenness: 'Past sub-licensing deals with Indian mid-tier companies. Actively seeking South India distribution for their 2025–26 India portfolio expansion.',
    dossierRegistrationStatus: 'High — CIB dossier filed by Nichino India. registration pathway available.',
    indiaRegistrationStatus: 'CIB Registered (Nichino India — sub-license path available)',
    commercialPosture: 'Premium pricing; expects minimum annual offtake commitment',
    dealWatchouts: 'MOQ likely INR 2–3 Cr/year. Exclusivity may be territory-limited. Check overlap with existing Nichino India direct sales in Hyderabad.',
    keyContact: 'Mr. xx\nBD / Licensing Manager — Nichino India',
    contactEmail: 'bd@nichino-india.com\n(verify)',
    linkedIn: 'linkedin.com/company/nichino-india',
    outreachApproach: 'Warm intro via CMI relationship. Request introductory call + data room access for Flonicamid India sub-license terms.',
    notesFirstConversation: 'Probe: (1) Is South India exclusivity available? (2) Minimum offtake? (3) Co-branding vs. private label? (4) What dossier/TDS they will share at NDA stage?',
    fitScore: 9,
    priorityTier: 'High',
    fitRationale: 'Flonicamid directly fills Aegis\u2019s neonicotinoid resistance gap (TABACI facing resistance). Same pest group (whitefly, thrips), completely different MoA \u2014 ideal resistance management upsell alongside TABACI for Aegis\u2019s cotton and chilli field team.',
    sourceReference: 'nihonnohyaku.co.jp/en/products | CIB meeting records Jan 2026',
  },
  {
    sNo: 2,
    companyName: 'Kumiai Chemical Industry Co., Ltd.',
    partnerType: 'Innovator / Patent Holder',
    website: 'kumiai-chemical.com',
    businessOverview: 'Japanese agrochemical innovator known for herbicide specialization, particularly pre-emergence soil-applied molecules.',
    productCategory: 'Herbicide',
    moleculeTechArea: 'Pyroxasulfone 85% WG Pre-emergence VLCFA inhibitor (HRAC K3).\nKumiai also holds patents on novel pyrimidine herbicide combinations',
    cropAlignment: 'Paddy, Wheat, Maize, Cotton — pre-emergence application at sowing',
    differentiationAngle: 'Pre-emergence paddy herbicide — completely different application window from all existing Aegis herbicides (which are all post-emergence).',
    partnershipModelOpenness: 'Licensing + Formulation partnership (India CIB 9(3) registration for Standalone product). No exclusive signed yet.',
    territoryAvailability: 'Open — actively seeking Indian marketing partner. Kumiai seeking Indian formulation',
    indiaPresence: 'No India subsidiary. Bayer holds Pyroxasulfone import rights. Kumiai took legal action in 2024 to protect patents, signaling active protection and licensing strategy.',
    evidenceOfOpenness: '26% CAGR from 2013–2023 for Pyroxasulfone globally. Kumiai holds patents.',
    dossierRegistrationStatus: 'Medium-High — global dossier available. New CIB 9(3) filing required for standalone Indian product.',
    indiaRegistrationStatus: 'Import Registration: Bayer holds it. Standalone Indian formulation: NOT YET filed',
    commercialPosture: 'Premium — first mover in Indian pre-emergence paddy category commands premium',
    dealWatchouts: 'New CIB 9(3) registration 18–24 month timeline. Kumiai may require Aegis to be CIB applicant. Confirm Aegis R&D capacity for SC/WG formulation of Pyroxasulfone.',
    keyContact: 'International Business Development — Kumiai HQ Japan',
    contactEmail: 'international@kumiai-chemical.com (verify via website)',
    linkedIn: 'linkedin.com/company/kumiai-chemical',
    outreachApproach: 'CMI intro via Japan agrochemical network. First contact: email with Aegis company profile + India distribution credentials + ask for NDA.',
    notesFirstConversation: 'Probe: (1) Will Kumiai supply TC or WG directly? (2) Is Aegis to be CIB applicant? (3) Exclusivity for South India? (4) What are royalty terms on per-unit basis?',
    fitScore: 9,
    priorityTier: 'High',
    fitRationale: 'Fills Aegis\u2019s pre-emergence paddy herbicide gap \u2014 no competitor yet in South India paddy belt. Kumiai needs exactly what Aegis has: 7,000+ distributors, formulation capability, CIB experience. Highly complementary.',
    sourceReference: 'kumiai-chemical.com/global | US Patent 9296770 | CIB import registration records',
  },
]

function makePlaceholder(sNo: number): PartnerRow {
  return {
    sNo,
    companyName: 'xx',
    partnerType: 'xx',
    website: 'xx',
    businessOverview: 'xx',
    productCategory: 'xx',
    moleculeTechArea: 'xx',
    cropAlignment: 'xx',
    differentiationAngle: 'xx',
    partnershipModelOpenness: 'xx',
    territoryAvailability: 'xx',
    indiaPresence: 'xx',
    evidenceOfOpenness: 'xx',
    dossierRegistrationStatus: 'xx',
    indiaRegistrationStatus: 'xx',
    commercialPosture: 'xx',
    dealWatchouts: 'xx',
    keyContact: 'xx',
    contactEmail: 'xx',
    linkedIn: 'xx',
    outreachApproach: 'xx',
    notesFirstConversation: 'xx',
    fitScore: 'xx',
    priorityTier: 'xx',
    fitRationale: 'xx',
    sourceReference: 'xx',
  }
}

const allRows: PartnerRow[] = [
  ...partnerData,
  ...Array.from({ length: 10 }, (_, i) => makePlaceholder(i + 3)),
]

// ─── STYLE CONSTANTS ───

const headerBg = 'bg-[#1B2A4A]'
const headerText = 'text-white'
const cellBorder = 'border border-gray-300'
const cellBase = 'px-2 py-2 text-[11px] align-top'

// Section-specific data cell colors
const a1Bg = 'bg-white'
const a2Bg = 'bg-[#D6EAF8]'
const a3Bg = 'bg-[#85C1E9]'
const a4Bg = 'bg-[#1ABC9C]'
const a5Bg = 'bg-[#7FB3D8]'
const a6Bg = 'bg-[#76D7C4]'
const a6RationaleBg = 'bg-[#117A65] text-white'

// ─── COLLAPSIBLE SECTION ───

interface SectionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function CollapsibleSection({ title, isOpen, onToggle, children }: SectionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-[#1B2A4A] hover:bg-[#243556] rounded-t-lg transition-colors"
      >
        <span className="text-base font-semibold text-white">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-white" />
        ) : (
          <ChevronDown className="h-5 w-5 text-white" />
        )}
      </button>
      {isOpen && (
        <div className="bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

// ─── CELL RENDERER ───

function CellText({ text }: { text: string | number }) {
  const str = String(text)
  if (str.includes('\n')) {
    return (
      <span style={{ whiteSpace: 'pre-line' }}>{str}</span>
    )
  }
  return <>{str}</>
}

// ─── TABLE RENDERER ───

function renderPartnerLonglistTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11px]" style={{ minWidth: '5200px' }}>
        {/* Group header row (A1–A6) */}
        <thead>
          <tr>
            {/* A1 - 5 columns */}
            <th colSpan={5} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A1 &nbsp;- &nbsp;PARTNER PROFILE &amp; COMPANY IDENTIFICATION
            </th>
            {/* A2 - 4 columns */}
            <th colSpan={4} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A2 &nbsp;- &nbsp;MOLECULE / TECHNOLOGY ALIGNMENT
            </th>
            {/* A3 - 4 columns */}
            <th colSpan={4} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A3 &nbsp;- &nbsp;TIE-UP MODEL SIGNALS
            </th>
            {/* A4 - 4 columns */}
            <th colSpan={4} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A4 &nbsp;- &nbsp;DEAL FEASIBILITY &amp; READINESS
            </th>
            {/* A5 - 4 columns */}
            <th colSpan={4} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A5 &nbsp;- &nbsp;CONTACT &amp; OUTREACH READINESS
            </th>
            {/* A6 - 5 columns */}
            <th colSpan={5} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A6 &nbsp;- &nbsp;FIT SCORING &amp; PRIORITIZATION
            </th>
          </tr>

          {/* Column header row */}
          <tr>
            {/* A1 columns */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '50px' }}>S.No</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>Company Name</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '120px' }}>Partner Type</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '120px' }}>Website</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>Business Overview<br />(1–2 lines)</th>

            {/* A2 columns */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '110px' }}>Product Category</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Molecule /<br />Technology Area</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>Crop /<br />Use-case Alignment</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Differentiation<br />Angle</th>

            {/* A3 columns */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>Partnership Model<br />Openness</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>Territory<br />Availability (India)</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>India<br />Presence</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Evidence of<br />Openness</th>

            {/* A4 columns */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>Dossier /<br />Registration<br />Status</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>India Registration<br />Status</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>Commercial<br />Posture</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '240px' }}>Deal Watchouts<br />&amp; Constraints</th>

            {/* A5 columns */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '160px' }}>Key Contact<br />Person Name &amp;<br />Designation / Role</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>Contact<br />Email / Phone</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '160px' }}>LinkedIn /<br />Website Link</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Recommended<br />Outreach Approach</th>

            {/* A6 columns */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Notes for<br />First Conversation</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '80px' }}>Fit Score<br />(1–10)</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '100px' }}>Priority Tier</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '280px' }}>Fit Rationale<br />(2 lines)</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Source /<br />Reference Link</th>
          </tr>
        </thead>

        <tbody>
          {allRows.map((row, index) => {
            const isPlaceholder = row.companyName === 'xx'
            return (
              <tr key={index} className="hover:brightness-95 transition-all">
                {/* A1 cells */}
                <td className={`${cellBorder} ${cellBase} ${a1Bg} text-black text-center font-medium`}>{row.sNo}</td>
                <td className={`${cellBorder} ${cellBase} ${a1Bg} text-black font-semibold`}>
                  <CellText text={row.companyName} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${a1Bg} text-black text-center`}>{row.partnerType}</td>
                <td className={`${cellBorder} ${cellBase} ${a1Bg} text-blue-700 text-center`}>
                  {row.website && <span className="underline">{row.website}</span>}
                </td>
                <td className={`${cellBorder} ${cellBase} ${a1Bg} text-black`}>{row.businessOverview}</td>

                {/* A2 cells */}
                <td className={`${cellBorder} ${cellBase} ${a2Bg} text-black text-center`}>{row.productCategory}</td>
                <td className={`${cellBorder} ${cellBase} ${a2Bg} text-black`}>
                  <CellText text={row.moleculeTechArea} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${a2Bg} text-black`}>{row.cropAlignment}</td>
                <td className={`${cellBorder} ${cellBase} ${a2Bg} text-black`}>{row.differentiationAngle}</td>

                {/* A3 cells */}
                <td className={`${cellBorder} ${cellBase} ${a3Bg} text-black`}>{row.partnershipModelOpenness}</td>
                <td className={`${cellBorder} ${cellBase} ${a3Bg} text-black`}>{row.territoryAvailability}</td>
                <td className={`${cellBorder} ${cellBase} ${a3Bg} text-black`}>
                  <CellText text={row.indiaPresence} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${a3Bg} text-black`}>{row.evidenceOfOpenness}</td>

                {/* A4 cells */}
                <td className={`${cellBorder} ${cellBase} ${a4Bg} text-black`}>{row.dossierRegistrationStatus}</td>
                <td className={`${cellBorder} ${cellBase} ${a4Bg} text-black`}>{row.indiaRegistrationStatus}</td>
                <td className={`${cellBorder} ${cellBase} ${a4Bg} text-black`}>{row.commercialPosture}</td>
                <td className={`${cellBorder} ${cellBase} ${a4Bg} text-black`}>{row.dealWatchouts}</td>

                {/* A5 cells */}
                <td className={`${cellBorder} ${cellBase} ${a5Bg} text-black`}>
                  <CellText text={row.keyContact} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${a5Bg} text-black`}>
                  <CellText text={row.contactEmail} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${a5Bg} text-blue-900 underline`}>{row.linkedIn}</td>
                <td className={`${cellBorder} ${cellBase} ${a5Bg} text-black`}>{row.outreachApproach}</td>

                {/* A6 cells */}
                <td className={`${cellBorder} ${cellBase} ${a6Bg} text-black`}>{row.notesFirstConversation}</td>
                <td className={`${cellBorder} ${cellBase} bg-white text-black text-center font-bold text-base`}>
                  {row.fitScore}
                </td>
                <td className={`${cellBorder} ${cellBase} bg-white text-center font-semibold`}>
                  {!isPlaceholder && row.priorityTier ? (
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                      row.priorityTier === 'High' ? 'bg-green-100 text-green-800' :
                      row.priorityTier === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {row.priorityTier}
                    </span>
                  ) : (
                    <span className="text-black">{row.priorityTier}</span>
                  )}
                </td>
                <td className={`${cellBorder} ${cellBase} ${isPlaceholder ? 'bg-white text-black' : a6RationaleBg}`}>
                  {row.fitRationale}
                </td>
                <td className={`${cellBorder} ${cellBase} bg-white text-black`}>{row.sourceReference}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// M2 — PATENT LANDSCAPE & PRODUCT / MOLECULE IDENTIFICATION
// ═══════════════════════════════════════════════════════════════

interface PatentRow {
  sNo: number | string
  moleculeName: string
  category: string
  cropAlignment: string
  patentStatus: string
  patentStatusColor: 'expiring' | 'active' | 'none'
  keyOwner: string
  geographyCoverage: string
  patentThemeType: string
  indiaRegStatus: string
  regulatoryComplexity: string
  timeToMarket: string
  importLicenseNote: string
  marketMomentum: string
  competitiveIntensity: string
  valuePotential: string
  whyItMatters: string
  likelyAccessRoute: string
  priorityNextAction: string
}

const patentData: PatentRow[] = [
  {
    sNo: 1,
    moleculeName: 'Penoxsulam 1.02%+ Cyhalofop 5.1% OD\n(VIJAYA \u2014 Aegis brand)',
    category: 'Herbicide',
    cropAlignment: 'Paddy (all varieties) \u2014 AP/Telangana/Maharashtra rice belt',
    patentStatus: 'Patented \u2014 EXPIRING 2027\nACT NOW',
    patentStatusColor: 'expiring',
    keyOwner: 'Corteva Agriscience\n(Dow AgroSciences legacy)',
    geographyCoverage: 'Global / India\n\u2014 IN246788',
    patentThemeType: 'New active + Mixture\n(patented combination of 2 ALS-class molecules at novel ratios)',
    indiaRegStatus: 'CIB Registered\n(Aegis holds VIJAYA registration)',
    regulatoryComplexity: 'Medium \u2014 supplemental CIB for new concentration variants',
    timeToMarket: 'SHORT \u2014 supplemental filing possible',
    importLicenseNote: 'Corteva may license higher-concentration SC variant before generic flood. Contact before expiry.',
    marketMomentum: 'Moving fast \u2014 generic manufacturers filing identical combinations for 2027 launch',
    competitiveIntensity: 'Medium \u2014 15\u201320 companies will replicate post-expiry',
    valuePotential: 'Premium \u2014 VIJAYA is Aegis\u2019s premium paddy herbicide. Pre-expiry licensing window is closing.',
    whyItMatters: 'VIJAYA is one of Aegis\u2019s key revenue brands. Patent expires 2027 \u2014 only 18 months to lock in licensing or next-gen combination before VIJAYA becomes a commodity product.\nCorteva may offer a higher-concentration SC variant via license that generics cannot immediately replicate.\nAlternatively: Aegis files a 3-molecule next-gen paddy herbicide (Penoxsulam + Cyhalofop + Bispyribac Sodium) as a new CIB 9(3) combination \u2014 Aegis already holds both remaining actives.',
    likelyAccessRoute: 'License concentrated variant from Corteva OR develop 3-molecule combination independently\n\u2192 See Sub-Head C: Combination Concept #1',
    priorityNextAction: 'CRITICAL \u2014 18 MONTHS LEFT.\nACTION: Initiate Corteva licensing discussion Q1 2026 AND begin 3-molecule combo R&D',
  },
  {
    sNo: 2,
    moleculeName: 'Cyantraniliprole 10.26% OD',
    category: 'Insecticide',
    cropAlignment: 'Paddy (stem borer, leaf folder), Cotton (pink bollworm), Vegetables, Fruits',
    patentStatus: 'Patented \u2014 Active\nExpiry: 2030 Protected',
    patentStatusColor: 'active',
    keyOwner: 'Corteva Agriscience\n(DuPont legacy)',
    geographyCoverage: 'Global / India\n\u2014 US8318766',
    patentThemeType: 'New active\n(IRAC Grp 28 diamide \u2014 fastest-growing insecticide class globally)',
    indiaRegStatus: 'CIB Registered\n(Corteva India \u2014 sub-license path open)',
    regulatoryComplexity: 'Low for Aegis \u2014 sub-license supplemental registration',
    timeToMarket: 'SHORT \u2014 6\u20139 months via sub-license path',
    importLicenseNote: 'Sub-licensing available. Corteva evaluating Indian partners. CMI has prior engagement.',
    marketMomentum: 'Moving fast \u2014 Diamide segment growing 22% CAGR in India. Yellow Stem Borer kills are driving demand.',
    competitiveIntensity: 'Low \u2014 only 5\u20138 companies have diamide sub-licenses in India currently',
    valuePotential: 'Premium \u2014 Diamide insecticides command 2\u20133x price premium vs generic organophosphates/pyrethroids',
    whyItMatters: 'Aegis has ZERO diamide exposure in its portfolio. This is the fastest-growing insecticide class in India. Every paddy farmer in AP/Telangana faces Yellow Stem Borer (YSB) \u2014 the single most damaging paddy pest \u2014 and diamides are the gold-standard solution. Aegis\u2019s 7,000+ distributors encounter YSB questions daily but currently have nothing in the Aegis range to offer. Adding Cyantraniliprole via Corteva sub-license plugs a critical gap and opens a completely new premium revenue stream.',
    likelyAccessRoute: 'Sub-license from Corteva Agriscience India\n\u2192 See Partner Tab: Corteva (Rank 3 in Shortlist)',
    priorityNextAction: 'CRITICAL\nACTION: CMI to initiate Corteva sub-license conversation Q1 2026',
  },
]

function makePatentPlaceholder(sNo: number): PatentRow {
  return {
    sNo,
    moleculeName: 'xx',
    category: 'xx',
    cropAlignment: 'xx',
    patentStatus: 'xx',
    patentStatusColor: 'none',
    keyOwner: 'xx',
    geographyCoverage: 'xx',
    patentThemeType: 'xx',
    indiaRegStatus: 'xx',
    regulatoryComplexity: 'xx',
    timeToMarket: 'xx',
    importLicenseNote: 'xx',
    marketMomentum: 'xx',
    competitiveIntensity: 'xx',
    valuePotential: 'xx',
    whyItMatters: 'xx',
    likelyAccessRoute: 'xx',
    priorityNextAction: 'xx',
  }
}

const allPatentRows: PatentRow[] = [
  ...patentData,
  ...Array.from({ length: 10 }, (_, i) => makePatentPlaceholder(i + 3)),
]

function getPatentStatusBg(color: PatentRow['patentStatusColor']): string {
  switch (color) {
    case 'expiring': return 'bg-[#E67E22] text-white font-bold'
    case 'active': return 'bg-[#2E86C1] text-white font-bold'
    default: return 'bg-white text-black'
  }
}

const m2a1Bg = 'bg-white'
const m2a2Bg = 'bg-white'
const m2a3Bg = 'bg-[#1ABC9C]'
const m2a4Bg = 'bg-[#D6EAF8]'
const m2a5WhyBg = 'bg-[#D6EAF8]'
const m2a5RouteBg = 'bg-white'
const m2a5PriorityBg = 'bg-[#FADBD8]'

function renderPatentLandscapeTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11px]" style={{ minWidth: '4600px' }}>
        <thead>
          <tr>
            <th colSpan={4} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A1 &nbsp;- &nbsp;TARGET IDENTIFICATION
            </th>
            <th colSpan={4} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A2 &nbsp;- &nbsp;PATENT STATUS &amp; OWNERSHIP
            </th>
            <th colSpan={5} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A3 &nbsp;- &nbsp;INDIA FEASIBILITY SIGNALS
            </th>
            <th colSpan={2} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A4 &nbsp;- &nbsp;COMMERCIAL ATTRACTIVENESS
            </th>
            <th colSpan={3} className={`${headerBg} ${headerText} border border-[#0E1B33] px-3 py-6 text-center font-bold text-sm`}>
              A5 &nbsp;- &nbsp;RECOMMENDED ROUTE TO ACCESS
            </th>
          </tr>

          <tr>
            {/* A1 */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '50px' }}>S.No</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>Molecule /<br />Technology Name<br />(or Theme)</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '100px' }}>Category</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>Crop /<br />Use-case<br />Alignment</th>

            {/* A2 */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>Patent Status</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '160px' }}>Key Owner /<br />Assignee</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '140px' }}>Geography<br />Coverage</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>Patent Theme<br />Type</th>

            {/* A3 */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>India Reg.<br />Status</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '180px' }}>Regulatory<br />Complexity</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '160px' }}>Time-to-<br />Market</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Import /<br />License Note</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '220px' }}>Market<br />Momentum</th>

            {/* A4 */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '200px' }}>Competitive<br />Intensity</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '240px' }}>Value<br />Potential</th>

            {/* A5 */}
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '300px' }}>Why It Matters<br />for Aegis</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '240px' }}>Likely<br />Access Route</th>
            <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-3 text-center font-semibold`} style={{ minWidth: '260px' }}>Priority +<br />Next Action</th>
          </tr>
        </thead>

        <tbody>
          {allPatentRows.map((row, index) => {
            const isPlaceholder = row.moleculeName === 'xx'
            const isCritical = !isPlaceholder && row.priorityNextAction.includes('CRITICAL')
            return (
              <tr key={index} className="hover:brightness-95 transition-all">
                {/* A1 */}
                <td className={`${cellBorder} ${cellBase} ${m2a1Bg} text-black text-center font-medium`}>{row.sNo}</td>
                <td className={`${cellBorder} ${cellBase} ${m2a1Bg} text-black font-semibold`}>
                  <CellText text={row.moleculeName} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${m2a1Bg} text-black text-center`}>{row.category}</td>
                <td className={`${cellBorder} ${cellBase} ${m2a1Bg} text-black`}>{row.cropAlignment}</td>

                {/* A2 */}
                <td className={`${cellBorder} ${cellBase} ${isPlaceholder ? 'bg-white text-black' : getPatentStatusBg(row.patentStatusColor)} text-center`}>
                  <CellText text={row.patentStatus} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${m2a2Bg} text-black`}>
                  <CellText text={row.keyOwner} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${m2a2Bg} text-black text-center`}>
                  <CellText text={row.geographyCoverage} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${m2a2Bg} text-black`}>
                  <CellText text={row.patentThemeType} />
                </td>

                {/* A3 */}
                <td className={`${cellBorder} ${cellBase} ${m2a3Bg} text-black`}>
                  <CellText text={row.indiaRegStatus} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${m2a3Bg} text-black`}>{row.regulatoryComplexity}</td>
                <td className={`${cellBorder} ${cellBase} ${m2a3Bg} text-black`}>{row.timeToMarket}</td>
                <td className={`${cellBorder} ${cellBase} ${m2a3Bg} text-black`}>{row.importLicenseNote}</td>
                <td className={`${cellBorder} ${cellBase} ${m2a3Bg} text-black`}>{row.marketMomentum}</td>

                {/* A4 */}
                <td className={`${cellBorder} ${cellBase} ${m2a4Bg} text-black`}>{row.competitiveIntensity}</td>
                <td className={`${cellBorder} ${cellBase} ${m2a4Bg} text-black`}>{row.valuePotential}</td>

                {/* A5 */}
                <td className={`${cellBorder} ${cellBase} ${m2a5WhyBg} text-black`}>
                  <CellText text={row.whyItMatters} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${m2a5RouteBg} text-black`}>
                  <CellText text={row.likelyAccessRoute} />
                </td>
                <td className={`${cellBorder} ${cellBase} ${isPlaceholder ? 'bg-white text-black' : m2a5PriorityBg}`}>
                  {isCritical ? (
                    <span className="text-red-700 font-bold"><CellText text={row.priorityNextAction} /></span>
                  ) : (
                    <CellText text={row.priorityNextAction} />
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// ─── MAIN COMPONENT ───

export default function CustomerIntelligenceDatabase() {
  const [openSection, setOpenSection] = useState<number | null>(0)

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index)
  }

  return (
    <div className="w-full">
      {/* ═══ M1 Section ═══ */}
      <div className="mb-8">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-[#1B2A4A] mb-3">
            M1 &nbsp;- &nbsp;PARTNER IDENTIFICATION &amp; TIE-UP SHORTLISTING &mdash; INDIA FOCUS
          </h2>
          <p className="text-sm text-gray-700 mb-2">
            Database of companies that own new/patented molecules, technicals, differentiated formulations,
            biostimulant/biofertilizer technologies &mdash; potentially open to licensing / co-marketing /
            exclusive India rights / supply-based partnerships.
          </p>
          <p className="text-xs text-gray-500 italic">
            DEMO: For reference, 2 partner records shown across Sub-Head A (Longlist) + Sub-Head B (Shortlist of 1).
            Note: Full engagement will cover 100 or 200 verified profiles
          </p>
        </div>

        <CollapsibleSection
          title="PARTNER LONGLIST DATABASE (100-200 companies in full version)"
          isOpen={openSection === 0}
          onToggle={() => toggleSection(0)}
        >
          {renderPartnerLonglistTable()}
        </CollapsibleSection>
      </div>

      {/* ═══ M2 Section ═══ */}
      <div className="mb-8">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-[#1B2A4A] mb-3">
            M2 &nbsp;- &nbsp;PATENT LANDSCAPE &amp; PRODUCT / MOLECULE IDENTIFICATION &mdash; INDIA FOCUS
          </h2>
          <p className="text-sm text-gray-700 mb-1 italic">
            Identifies which patented / new molecules, formulation themes, and combination concepts are most relevant for Aegis&rsquo;s new product pipeline in India.
          </p>
          <p className="text-sm text-gray-700 mb-1 italic">
            Structured view of innovation direction, key patent owners, feasibility signals, and recommended access routes &mdash; enabling Aegis to prioritize the right molecules and avoid saturated or low-return areas.
          </p>
          <p className="text-xs text-gray-800 font-semibold mt-2">
            HOW THIS HELPS AEGIS: Know which molecules are entering licensable/generic territory, which innovators want India partners, which new combinations Aegis can develop independently &mdash; and when to act before competitors close the window.
          </p>
        </div>

        <CollapsibleSection
          title="SUB-HEAD A \u2014 MOLECULE / TECHNOLOGY OPPORTUNITY MAP"
          isOpen={openSection === 1}
          onToggle={() => toggleSection(1)}
        >
          {renderPatentLandscapeTable()}
        </CollapsibleSection>
      </div>
    </div>
  )
}
