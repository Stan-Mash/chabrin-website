/**
 * Patches the 5 existing Sanity blog posts with Portable Text body content,
 * and creates 5 new SEO-rich articles.
 *
 * Usage:
 *   node scripts/seed-blog-content.mjs <SANITY_TOKEN>
 */

import { createClient } from "@sanity/client";

const token = process.argv[2];
if (!token) {
  console.error("Usage: node scripts/seed-blog-content.mjs <SANITY_TOKEN>");
  process.exit(1);
}

const client = createClient({
  projectId: "drcyxdgy",
  dataset: "production",
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

// ─── Markdown-to-Portable-Text converter ────────────────────────────────────
let _key = 0;
const k = () => `k${_key++}`;

function parseInline(text) {
  // Split on **bold** markers
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts
    .filter((p) => p.length > 0)
    .map((part, i) => ({
      _type: "span",
      _key: k(),
      text: part,
      marks: i % 2 === 1 ? ["strong"] : [],
    }));
}

function toPortableText(md) {
  const paras = md.trim().split(/\n\n+/);
  const blocks = [];

  for (const para of paras) {
    const trimmed = para.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("### ")) {
      blocks.push({
        _type: "block", _key: k(), style: "h3", markDefs: [],
        children: [{ _type: "span", _key: k(), text: trimmed.slice(4), marks: [] }],
      });
    } else if (trimmed.startsWith("## ")) {
      blocks.push({
        _type: "block", _key: k(), style: "h2", markDefs: [],
        children: [{ _type: "span", _key: k(), text: trimmed.slice(3), marks: [] }],
      });
    } else if (trimmed.startsWith("- ")) {
      // Bullet list — each line becomes a listItem block
      const lines = trimmed.split("\n").filter((l) => l.startsWith("- "));
      for (const line of lines) {
        blocks.push({
          _type: "block", _key: k(), style: "normal",
          listItem: "bullet", level: 1, markDefs: [],
          children: parseInline(line.slice(2)),
        });
      }
    } else {
      blocks.push({
        _type: "block", _key: k(), style: "normal", markDefs: [],
        children: parseInline(trimmed),
      });
    }
  }
  return blocks;
}

// ─── Existing article bodies ─────────────────────────────────────────────────

const BODIES = {
  "understanding-lease-agreements-kenya": `
A lease agreement is the foundation of every landlord-tenant relationship in Kenya. Yet many landlords treat it as a formality — a document signed once and filed away. This is a costly mistake. A well-drafted lease protects your rental income, defines your rights, and reduces the risk of costly disputes.

## What Makes a Lease Agreement Legally Binding in Kenya?

Under the Law of Contract Act (Cap 23), a valid contract requires offer, acceptance, consideration, and capacity. For a residential lease, the consideration is the rent paid in exchange for the right to occupy. Leases for a term exceeding three years must be executed as a deed and registered under the Registration of Titles Act, though most residential tenancies run month-to-month or on a one-year basis and do not require registration.

## Key Clauses Every Kenyan Lease Must Include

**1. Identification of parties.** Full legal names of the landlord (or property manager on their behalf) and all adult tenants. Using initials or nicknames creates enforcement problems.

**2. Property description.** The unit number, floor, and building name. Under Kenya's KRA eRITS privacy rules, do not include land reference numbers or GPS coordinates in documents shared with tenants.

**3. Term and commencement.** State the start date and whether the tenancy is fixed-term (e.g., one year) or periodic (month-to-month). A fixed-term lease gives the landlord certainty of income; a periodic tenancy is easier to end if the tenant proves troublesome.

**4. Rent amount and payment terms.** State the monthly rent in Kenya Shillings. Specify the due date, grace period (usually five days), and late-payment fee.

**5. Security deposit.** The standard market practice in Nairobi is one to three months' rent as a deposit. The lease must state the deposit amount, the conditions under which it may be retained, and the timeline for its return after the tenancy ends (typically 30 days).

**6. Permitted use.** Residential properties should state "residential use only." Allowing commercial activity without updating the lease creates liability.

**7. Maintenance obligations.** Who is responsible for routine maintenance (tenant) versus structural repairs (landlord)? In Kenya, landlords are generally responsible for maintaining the structure and ensuring habitable conditions.

**8. Subletting restrictions.** Most Kenyan leases prohibit subletting without the landlord's written consent. Airbnb-style short-term lets have proliferated in Nairobi; without an express prohibition, enforcement is difficult.

**9. Notice periods.** The minimum notice required to end a periodic tenancy in Kenya is typically one rental period (one month for a monthly tenancy).

**10. Dispute resolution.** Specify whether disputes go to the Business Premises Rent Tribunal, the Magistrate's Court, or private arbitration.

## Common Mistakes Kenyan Landlords Make

**Using a template from the internet.** South African or British lease templates circulate widely online. They reference legislation that does not exist in Kenya and omit clauses specific to Kenyan practice.

**Not registering long-term leases.** Leases exceeding three years must be registered to be enforceable against third parties.

**Vague rent-escalation clauses.** "Rent shall be reviewed annually" without specifying the method leads to disputes. Tie increases to the Kenya National Bureau of Statistics' CPI where possible.

**No KDPA consent clause.** The Kenya Data Protection Act 2019 requires landlords to obtain explicit consent before collecting and processing tenants' personal data.

## Working with a Professional Property Manager

Chabrin Agencies Limited drafts and reviews lease agreements for all managed properties, ensuring compliance with current Kenyan law and including KDPA-compliant data consent clauses. We also maintain a register of all tenancies and renewal dates, so no lease lapses unnoticed.
  `,

  "nairobi-rental-market-2026": `
Nairobi's rental market entered 2026 in a state of selective buoyancy. While the broader economy grappled with elevated interest rates and a weakened shilling, specific micro-markets within the city posted occupancy rates above 92 percent.

## The Big Picture: Supply Outpacing Demand in Some Zones

Nairobi's formal residential stock grew by approximately 14,000 units in 2025, primarily in the mid-market segment (KES 25,000 to KES 65,000 per month). This supply addition has softened rents in historically tight markets such as Kilimani and Lavington, where average two-bedroom rents declined by 4 to 6 percent year-on-year.

By contrast, the affordable segment (below KES 20,000 per month) in peripheral zones such as Kahawa Wendani, Ruiru, and Juja remains severely undersupplied. Vacancy rates in these areas are under 3 percent, and landlords who have invested in security infrastructure and reliable water supply are commanding rent premiums of 10 to 15 percent over comparable units.

## Five Zones Showing Strong Demand in 2026

**1. Ruaka and Banana Hill.** The northward expansion of Nairobi's tech corridor has driven demand for two- and three-bedroom apartments. Average two-bedroom rents: KES 35,000 to KES 55,000.

**2. Syokimau and Mlolongo.** The SGR commuter rail has fundamentally changed the calculus for tenants willing to live further from the CBD. Average two-bedroom rents: KES 28,000 to KES 45,000.

**3. Embakasi and Utawala.** The Eastern Bypass connectivity and proximity to the JKIA industrial zone have attracted logistics and manufacturing employees. Average one-bedroom rents: KES 15,000 to KES 25,000.

**4. Githurai 44 and 45.** Landlords who invested in gated compounds with backup power and borehole water are reporting full occupancy. This zone serves as the entry point for Nairobi's lower-middle-income rental market.

**5. South C and South B.** These established middle-income zones continue to demonstrate resilience. The recently completed interchange at Mombasa Road has reduced commute times to Westlands and Upper Hill.

## What Tenants Are Prioritising in 2026

**Reliable water supply.** Power outages are managed through solar backup, but water scarcity remains the single biggest deterrent. Landlords with functioning boreholes or large storage capacity command a clear premium.

**Security.** Perimeter walls, controlled access, and CCTV are table stakes. Tenants in the KES 30,000 and above segment increasingly expect manned security.

**Fibre internet connectivity.** Remote and hybrid work has made fast internet as essential as running water.

## Rental Yield Outlook

Gross rental yields across Nairobi averaged 5.8 percent in 2025, down from 6.4 percent in 2023. Net yields (after management fees, maintenance, and voids) averaged 4.2 percent. For landlords seeking a detailed yield analysis, our valuation team is available for consultations.
  `,

  "tenant-rights-kenya": `
Many tenants in Kenya endure illegal practices by landlords simply because they do not know what the law entitles them to. Understanding your rights is the first step to asserting them.

## The Legal Framework for Residential Tenancies

Residential tenancies in Kenya are governed primarily by common law principles and two statutes:

**The Distress for Rent Act (Cap 293)** regulates a landlord's right to distrain (seize) a tenant's goods for unpaid rent. Crucially, it limits what can be distrained — exempt goods include clothing, bedding, and tools of trade.

**The Landlord and Tenant (Shops, Hotels and Catering Establishments) Act (Cap 301)** applies to commercial premises but is frequently cited in residential disputes.

## Your Core Rights as a Residential Tenant

**1. Right to a habitable property.** The landlord has an implied duty to ensure the property is fit for human habitation at the commencement of the tenancy and to maintain it in that condition.

**2. Right to quiet enjoyment.** Once you have paid your rent, the landlord cannot enter the property without reasonable notice (generally 24 to 48 hours in writing) except in a genuine emergency.

**3. Right to a receipt.** You are entitled to a written receipt for every rent payment. Keep these — they are your primary evidence in any dispute about payment history.

**4. Right to notice before eviction.** For a periodic tenancy (month-to-month), the landlord must give notice equal to one rental period. For non-payment of rent, the landlord must serve a formal demand before commencing eviction proceedings.

**5. Right to your security deposit.** Your deposit must be returned within a reasonable time (typically 30 days) after the tenancy ends, minus any legitimate deductions for damage beyond normal wear and tear.

**6. Right to data protection.** Under the Kenya Data Protection Act 2019, any personal data you provide to a landlord or property manager must be collected with your consent and kept securely.

## Unlawful Practices to Watch Out For

**Self-help eviction.** Changing the locks, removing your belongings, or cutting utilities to force you to leave are all illegal. If this happens to you, report it to the nearest police station.

**Excessive rent increases without notice.** Rent increases must be notified in advance (minimum one rental period) and cannot take effect mid-lease.

**Withholding of deposit without justification.** If your landlord refuses to return your deposit without itemising deductions and providing evidence of damage, you can file a claim in the Magistrate's Court (for amounts below KES 1 million).

## Raising a Complaint

If you are a tenant in a property managed by Chabrin Agencies Limited, our complaints portal allows you to submit a formal complaint and track its resolution. You will receive a reference number within minutes and a response within our published SLA.
  `,

  "property-valuation-guide": `
A property valuation is an independent, professional assessment of a property's market value at a specific point in time. In Kenya, valuations are required for mortgage applications, estate administration, company accounts, insurance, compulsory acquisition, and rental assessments.

## Who Can Conduct a Valuation in Kenya?

Under the Valuers Act (Cap 532), only registered valuers may issue valuation reports in Kenya. The registration authority is the Valuers Registration Board (VRB). Registered valuers use the designations MISK (Member of the Institution of Surveyors of Kenya) or FISK (Fellow). Always verify the valuer's VRB registration number.

## The Three Primary Valuation Methods

**1. The Comparable Sales Method (Market Approach)**

The most widely used method for residential properties. The valuer identifies recent sales of comparable properties in the same area and adjusts for differences in size, condition, location, and amenities. The reliability of this method depends on market transparency — in Nairobi, transaction data is not fully public, which makes local market knowledge critical.

**2. The Income Approach (Investment Method)**

Used for income-producing properties: rental apartments, commercial buildings, and mixed-use developments. The valuer capitalises the net annual income at a yield rate appropriate for the property type and location. Formula: **Value = Net Annual Income / Capitalisation Rate.**

**3. The Depreciated Replacement Cost Method**

Used where there is insufficient market or income data — typically for specialist properties such as hospitals, schools, churches, and industrial facilities. This method tends to produce higher values than the market approach and is not accepted by most banks for mortgage purposes on standard residential properties.

## What Affects Your Property's Valuation in Nairobi?

**Location and micro-location.** The same 3-bedroom apartment can command a 40 percent difference in value between Kilimani and Kayole. Within a single estate, units on higher floors with better views carry premiums.

**Title integrity.** A property with a clean, registered freehold title is worth more than one with a leasehold that expires in under 40 years, or one with caveats or cautions registered against it.

**Services and infrastructure.** Proximity to functioning water mains, stable power (or solar backup), paved access roads, and fibre internet connectivity all add measurable value.

**Property condition.** Deferred maintenance — peeling paint, cracked tiles, failing plumbing — reduces the assessed value directly and indirectly.

## Maximising Value Before a Valuation

- Repaint common areas and units (high ROI)
- Repair or replace broken fixtures (taps, light fittings, door handles)
- Clear any title issues (caveats, cautions, unpaid land rent) before the valuation date
- Provide the valuer with a full rent roll and maintenance records for income-producing properties

For a formal valuation of your property or portfolio, contact the Chabrin Agencies team to discuss your requirements.
  `,

  "kdpa-landlords-tenants": `
The Kenya Data Protection Act 2019 (KDPA) is not just for technology companies and banks. If you are a landlord or property manager who collects, stores, or processes personal information about tenants, applicants, or employees, you are a data controller under the Act — and you have legal obligations.

Non-compliance carries financial penalties of up to KES 5 million or imprisonment of up to 10 years for the most serious offences.

## What Counts as "Personal Data"?

Under the KDPA, personal data is any information that relates to an identified or identifiable natural person. In a property management context, this includes:

- Full name and national identification number
- KRA Personal Identification Number (PIN)
- Payslips and bank statements (collected to verify income)
- Employment details (employer name, job title, salary)
- Next-of-kin details
- WhatsApp conversations and email correspondence
- CCTV footage in which tenants appear

## Your Obligations as a Data Controller

**1. Lawful basis for processing.** You must have a legal basis for collecting and processing personal data. The most common bases for landlords are consent, contract performance, and legal obligation. Blanket, pre-ticked consent forms do not meet the KDPA standard.

**2. Data minimisation.** You may only collect what you actually need. If you need to verify income, a payslip is sufficient — you do not need a full bank statement going back 12 months.

**3. Purpose limitation.** Data collected for one purpose (e.g., tenant screening) cannot be used for another purpose (e.g., marketing) without fresh consent.

**4. Data security.** You must implement appropriate technical and organisational measures to protect personal data against unauthorised access, loss, or destruction.

**5. Data subject rights.** Tenants have the right to access their personal data, correct inaccuracies, and request deletion after the tenancy ends. You must respond to these requests within 21 days.

**6. ODPC registration.** Data controllers processing personal data in Kenya are required to register with the Office of the Data Protection Commissioner (ODPC).

## Practical Steps for Landlords and Property Managers

**Update your lease agreements.** Include a data processing consent clause that describes what data you collect, why, how long you retain it, and your contact details as the data controller.

**Review your tenant application forms.** Remove fields that collect more data than necessary.

**Secure your tenant files.** Physical files should be locked. Digital files should be password-protected. Do not store tenant data in unprotected WhatsApp conversations.

**Establish a retention policy.** Kenya's tax and accounting regulations generally require records to be retained for seven years.

## How Chabrin Agencies Approaches KDPA Compliance

Chabrin Agencies Limited has registered with the ODPC and maintains a comprehensive data protection framework covering tenant data, job applicant data, and landlord data. Our lease agreements include KDPA-compliant consent clauses and our digital systems use encrypted storage and access controls.
  `,
};

// ─── New SEO-rich articles ───────────────────────────────────────────────────

const NEW_POSTS = [
  {
    title: "How to Choose a Property Manager in Nairobi: 7 Questions to Ask",
    slug: "how-to-choose-property-manager-nairobi",
    category: "Landlord Guide",
    excerpt:
      "Not all property managers are equal. Here are the seven questions every Nairobi landlord should ask before handing over the keys — and the red flags to watch for.",
    publishedAt: "2026-04-01T00:00:00Z",
    readTime: "7 min read",
    featured: false,
    body: `
Hiring a property manager is one of the most important financial decisions a Nairobi landlord can make. A good manager protects your asset, maintains your income stream, and handles the day-to-day headaches of tenant relations. A bad one can cost you more in voids, arrears, and damage than they save you in time.

Here are the seven questions you should ask before signing a management agreement.

## 1. How Many Properties Are You Currently Managing?

A portfolio of 50 to 150 units is typically the sweet spot for a mid-sized management firm — large enough to have established systems, small enough that your property is not an afterthought. Ask how many dedicated property managers they employ and what the ratio of units per manager is. A single manager handling 300 units is unlikely to give your property the attention it deserves.

## 2. How Do You Vet Tenants?

Tenant screening is the single most important function a property manager performs. At minimum, the screening process should include identity verification (national ID or passport), employment and income verification (payslips and bank statements), landlord references from at least one prior tenancy, and a credit check. Managers who rely solely on "gut feeling" or who charge tenants a fee that the applicant has a financial incentive to please are red flags.

## 3. What Does Your Management Fee Cover — and What Is Extra?

Management fees in Nairobi typically range from 8 to 15 percent of monthly rent collected. The critical question is what that fee includes. Find out whether advertising and tenant placement, lease preparation, rent collection and arrears management, routine maintenance coordination, monthly financial reporting, and annual property inspections are covered. Some managers offer low headline fees but charge separately for every activity.

## 4. How Do You Handle Maintenance and Repairs?

Ask whether they have in-house maintenance staff, a panel of preferred contractors, or whether they source contractors ad hoc. In-house or panel contractors are generally faster and more cost-effective. Find out what approval threshold requires your sign-off — most agreements allow the manager to approve repairs below a set amount (commonly KES 10,000 to KES 25,000) without prior authorisation.

## 5. How Often Will I Receive Financial Reports?

A professional property manager should provide a monthly statement showing rent received, expenses deducted, and net disbursement to you. Ask to see a sample report. If it is unclear, inconsistently formatted, or delayed, consider that a warning sign. You should be able to see at a glance whether your property is performing.

## 6. What Is Your Process for Dealing With Rent Arrears?

Arrears management is where many property managers fall short. Ask what their process is when a tenant misses a rent payment — specifically, what happens on Day 1, Day 7, Day 14, and Day 30. A strong manager has a documented escalation process: written demand, formal notice, and commencement of legal proceedings if necessary. Managers who allow arrears to accumulate for three or four months before acting are costing you money.

## 7. Can You Provide References From Current Landlord Clients?

Any reputable management firm should be willing to provide references from at least two or three landlords they currently manage for. Contact those references directly and ask specifically about communication responsiveness, arrears management, maintenance quality, and financial reporting accuracy.

## Red Flags to Watch For

A property manager who is reluctant to provide a written management agreement, who cannot explain their fee structure clearly, who does not carry professional indemnity insurance, or who pressures you to sign immediately without reading the contract should be avoided.

Chabrin Agencies Limited manages residential and commercial properties across Nairobi and surrounding counties. We publish our management fee schedule transparently and provide every client with a dedicated property manager, monthly financial statements, and 24-hour emergency maintenance access.
    `,
  },
  {
    title: "Property Management Fees in Kenya: What Landlords Should Budget For in 2026",
    slug: "property-management-fees-kenya-2026",
    category: "Landlord Guide",
    excerpt:
      "Management fees in Nairobi range from 8% to 15% — but the headline percentage rarely tells the full story. Here's what's actually included and how to compare providers.",
    publishedAt: "2026-04-15T00:00:00Z",
    readTime: "6 min read",
    featured: false,
    body: `
Property management fees in Kenya are often quoted as a percentage of monthly rent collected, but the headline number rarely tells the full story. Two managers quoting 10 percent may deliver very different scopes of service. This guide breaks down what you should expect to pay, what should be included, and how to evaluate whether you are getting value.

## Standard Fee Structures in Nairobi

**Percentage of rent collected (most common).** Most Nairobi property managers charge between 8 and 15 percent of monthly rent collected. The percentage typically decreases as the size of the managed portfolio grows — a landlord with ten units will often pay a lower rate than one with a single property.

**Flat monthly fee.** Less common but increasingly offered by larger management firms for high-value commercial properties. A flat fee provides cost certainty but may not align the manager's incentive with maximising your rental income.

**Hybrid model.** Some managers charge a lower monthly percentage plus a one-off letting fee (typically one month's rent) each time a new tenant is placed. This is common in markets where tenant turnover is high.

## What Should Be Included at Standard Rates

At the 10 to 12 percent management fee level, you should reasonably expect the following to be included without additional charge:

- Monthly rent collection and disbursement to your designated account
- Arrears management and tenant communication
- Routine property inspections (at least twice per year)
- Coordination of maintenance and repairs up to a pre-agreed threshold
- Monthly financial reporting (statement of income and expenditure)
- Handling of tenant complaints and move-out inspections
- Deposit management and refund processing

## Common Add-On Charges to Watch For

**Tenant placement / letting fee.** When a new tenant is placed, many managers charge a one-off fee of between half a month's and one full month's rent. This is legitimate, but it should be disclosed upfront. A manager who earns a placement fee for every new tenant has a financial incentive for high turnover — ask how they handle this conflict of interest.

**Advertising costs.** Photographs, listing fees on property portals, and social media advertising may be billed separately. Confirm whether these are included in your management agreement.

**Legal and eviction costs.** Court filing fees and advocate costs for contested evictions are typically passed through at cost. This is reasonable — confirm you will be notified and your approval sought before legal action is initiated.

**Maintenance markup.** Some managers add a markup of 10 to 20 percent on top of contractor invoices as a coordination fee. Ask explicitly whether this applies.

## How to Evaluate Value, Not Just Price

A manager charging 12 percent who achieves 97 percent occupancy, collects rent on time, and prevents costly void periods will deliver more net income than one charging 8 percent with 85 percent occupancy and persistent arrears.

When comparing providers, ask for data on their average occupancy rates across managed properties, their average days-to-let for vacant units, and their arrears rate (percentage of managed units with rent overdue by more than 30 days).

## Tax Treatment of Management Fees

Management fees paid to a Kenyan resident property manager are subject to withholding tax at 5 percent for residents. If the management fee is paid to a company, the recipient must issue a receipt inclusive of VAT at 16 percent. Confirm that your manager issues proper Tax Compliance Certificates and VAT receipts — deductible expenses require documentation for your annual returns to the KRA.

Chabrin Agencies Limited publishes a transparent fee schedule and provides every client with a written management agreement and monthly financial statements. Contact us for a no-obligation proposal for your property.
    `,
  },
  {
    title: "First-Time Renter's Guide to Nairobi: How to Find, Vet, and Secure an Apartment",
    slug: "first-time-renters-guide-nairobi",
    category: "Tenant Guide",
    excerpt:
      "Moving to Nairobi for the first time? This step-by-step guide covers everything from setting a budget and choosing a zone to signing a lease and protecting your deposit.",
    publishedAt: "2026-05-01T00:00:00Z",
    readTime: "8 min read",
    featured: false,
    body: `
Renting an apartment in Nairobi for the first time can feel overwhelming. The city is vast, prices vary dramatically by zone, and the rental process — from initial enquiry to key handover — involves steps that are easy to get wrong. This guide walks you through the entire process, from setting a budget to signing your lease.

## Step 1: Set a Realistic Budget

A common rule of thumb is to spend no more than 30 percent of your monthly take-home pay on rent. In Nairobi's current market, this translates roughly as follows:

- Under KES 15,000: Peripheral zones such as Githurai, Kahawa, Zimmerman, Juja, Ruiru
- KES 15,000–30,000: Embakasi, Utawala, Kasarani, South B/C, Thika Road
- KES 30,000–60,000: Westlands, Lavington, Kilimani, Ruaka, Syokimau
- Above KES 60,000: Kileleshwa, Loresho, Karen, Runda, Muthaiga

Remember to budget beyond the monthly rent. Most landlords require a security deposit of one to three months' rent paid upfront, plus the first month's rent before move-in. You will also need to budget for connection fees for water, electricity (KPLC), and internet.

## Step 2: Choose the Right Zone for Your Lifestyle

Before you search for apartments, decide which zone suits your commute, budget, and lifestyle. Nairobi's traffic is severe — a 15-kilometre commute can take 90 minutes during peak hours. Living closer to your workplace or on a reliable matatu route will save you hours each week.

Key factors to consider: distance from your workplace or CBD, access to public transport and matatu routes, proximity to schools if you have children, security reputation of the estate and neighbourhood, and access to amenities (supermarkets, hospitals, pharmacies).

## Step 3: Search Through Verified Channels

The most reliable ways to find legitimate listings in Nairobi are through registered property management companies (such as Chabrin Agencies), established property portals (BuyRentKenya, PropertyCloud), and agent-referred listings where you can verify the agent's registration with the Estate Agents Registration Board (EARB).

Be cautious of listings shared solely on WhatsApp groups or unverified social media pages — advance fee fraud (where a "landlord" collects a deposit and disappears before you view the property) is common.

## Step 4: Know What to Check During a Viewing

When you visit a property, go beyond looking at the finishes. Check: water supply and storage capacity (ask how often the estate relies on water bowsers), electrical installation and backup power situation, security arrangements (guard, perimeter, CCTV), mobile and internet connectivity (check signal from your phone), condition of plumbing (run taps, flush toilets), and evidence of dampness or seepage on walls and ceilings.

## Step 5: Documents You Will Need

To make a successful rental application in Nairobi, have ready: a copy of your national ID or passport, your most recent three months' payslips or proof of income, your most recent three months' bank statements, a reference from your current or previous landlord, and your KRA PIN certificate.

Self-employed applicants should provide their business registration documents and six months of business bank statements.

## Step 6: Review Your Lease Before Signing

Read your lease agreement carefully before signing. Key things to check: the exact monthly rent and due date, the deposit amount and conditions for its refund, the notice period required from both landlord and tenant, what maintenance you are responsible for, any restrictions on visitors, subletting, or pets, and the landlord's right of access to the property.

If anything is unclear, ask for clarification in writing before you sign.

## Step 7: Protect Your Deposit

Before you move in, conduct a thorough move-in inspection with the landlord or property manager and document the condition of every room with photographs and a written schedule. Both parties should sign this document. When you eventually move out, this protects you from being charged for pre-existing damage.

Chabrin Agencies manages properties across Nairobi and can help you find the right apartment for your budget and lifestyle. Browse our current listings or contact us to speak with an agent.
    `,
  },
  {
    title: "Nairobi's Rental Corridors Explained: Which Zone Fits Your Budget and Lifestyle?",
    slug: "nairobi-rental-corridors-guide",
    category: "Market Insights",
    excerpt:
      "From the CBD and Kilimani to Thika Road and Syokimau, Nairobi's rental market splits into distinct corridors. Here's what each one offers, who it suits, and what you can expect to pay.",
    publishedAt: "2026-05-15T00:00:00Z",
    readTime: "9 min read",
    featured: false,
    body: `
Nairobi is not one rental market — it is a collection of distinct corridors, each with its own price range, tenant profile, infrastructure quality, and lifestyle character. Understanding these corridors is essential whether you are a tenant searching for the right neighbourhood or a landlord considering where to invest.

## Corridor 1: CBD and Kilimani

**Who it suits:** Young professionals, single occupants, couples without children, expatriates.

**Price range:** KES 25,000 to KES 120,000+ per month for residential units.

The CBD–Kilimani axis is Nairobi's most densely developed residential corridor and commands the city's highest rents. Kilimani offers excellent walkability, proximity to Yaya Centre and Junction Mall, and easy access to Westlands and Upper Hill. The downside is traffic — the Ngong Road and Argwings Kodhek Road corridors are severely congested during peak hours.

New high-rise developments continue to add supply, keeping rent growth in check for well-appointed units. However, the top end of the market (KES 80,000+) remains strong, sustained by diplomatic and corporate demand.

## Corridor 2: Westlands and Parklands

**Who it suits:** Professionals, expatriates, families, business owners.

**Price range:** KES 30,000 to KES 150,000+ per month.

Westlands has evolved from a commercial hub into a mixed-use residential destination. The concentration of schools, hospitals, restaurants, and entertainment options makes it attractive to families and professionals who value convenience over space. Parklands — historically Nairobi's South Asian residential enclave — offers larger properties and quieter streets at slightly lower rents than Westlands proper.

## Corridor 3: Thika Road and Ruiru

**Who it suits:** Families, mid-income professionals, value-seeking tenants.

**Price range:** KES 12,000 to KES 45,000 per month.

The Thika Superhighway corridor — from Kasarani through Githurai, Roysambu, Ruiru, and Juja — is one of Nairobi's fastest-growing residential markets. Infrastructure investment has been significant, and the highway makes the CBD accessible within 30 to 45 minutes (outside peak hours). New apartment developments in Ruiru and Juja offer modern finishes at prices significantly below comparable units in inner Nairobi.

## Corridor 4: Eastlands and Embakasi

**Who it suits:** Value-conscious tenants, families, logistics and industrial workers.

**Price range:** KES 8,000 to KES 35,000 per month.

Eastlands encompasses Buruburu, Umoja, Embakasi, Utawala, and Pipeline. This is Nairobi's highest-density residential zone and home to the majority of the city's formal workforce. Proximity to JKIA and the industrial belt along Mombasa Road drives demand. Utawala in particular has seen significant middle-income development over the past five years.

## Corridor 5: South B, South C, and South Metro

**Who it suits:** Established families, middle-income professionals.

**Price range:** KES 18,000 to KES 55,000 per month.

South B and South C are Nairobi's most stable residential markets. High owner-occupancy rates, established social infrastructure (schools, hospitals, religious institutions), and low void rates characterise this corridor. The recently completed interchange at Mombasa Road has improved connectivity to both the CBD and Westlands, re-igniting tenant interest in the area.

## Corridor 6: Kasarani and Ruaraka Belt

**Who it suits:** University communities, young families, value-seeking professionals.

**Price range:** KES 10,000 to KES 35,000 per month.

The Kasarani–Ruaraka corridor — stretching from Mwiki through Kasarani, Ruaraka, and Garden Estate — benefits from proximity to the University of Nairobi's Kabete campus and several sports and recreation facilities. Infrastructure has improved considerably since the 2027 infrastructure stimulus, and the zone offers good value for tenants priced out of the Thika Road corridor.

## Choosing the Right Corridor for Your Investment

For landlords, the highest gross yields (above 7 percent) are currently found in the Thika Road, Eastlands, and Kasarani corridors — where land costs are lower relative to achievable rents. The Kilimani–Westlands corridor offers lower yields but stronger capital appreciation and lower vacancy risk.

Chabrin Agencies manages properties across all six corridors. Contact our team for a free rental assessment of your property or guidance on which corridor best suits your investment criteria.
    `,
  },
  {
    title: "The Landlord's Annual Property Maintenance Checklist for Nairobi",
    slug: "landlord-property-maintenance-checklist-nairobi",
    category: "Property Management",
    excerpt:
      "Preventive maintenance protects your Nairobi property's value and reduces costly emergency repairs. This annual checklist covers plumbing, electrical, exterior, security, and documentation.",
    publishedAt: "2026-06-01T00:00:00Z",
    readTime: "7 min read",
    featured: false,
    body: `
The difference between a well-maintained property and a problematic one is rarely one catastrophic event — it is the accumulation of deferred maintenance over months and years. A burst pipe that floods three units, a failed water pump in a building of 20 families, or a security gate that jams during an emergency: these costly events are almost always preventable with regular inspection and maintenance.

This checklist is designed for Nairobi landlords to use as a guide for annual property inspections. Adapt it to your specific property type and age.

## Plumbing and Water Systems

Water is the number one maintenance concern for Nairobi landlords. The city's water supply is intermittent in many zones, making on-site storage and pressure systems critical.

- Inspect all roof tanks and underground tanks for cracks, sediment buildup, and cover integrity
- Test water pump operation and pressure (replace worn impellers proactively — pump failure causes immediate tenant distress)
- Check all visible pipework for corrosion, signs of seepage, and inadequate insulation
- Inspect all tap fittings and washers (leaking taps waste water and suggest worn fixtures)
- Flush and inspect all drainage systems, including stormwater drains around the building perimeter
- Inspect borehole pump (if applicable) and water quality (test for bacteria annually)

## Electrical Systems

Electrical faults are a leading cause of fires in Nairobi apartment buildings. Annual inspections should be conducted by a licensed electrician registered with the Energy and Petroleum Regulatory Authority (EPRA).

- Inspect the main distribution board, circuit breakers, and earthing arrangements
- Test emergency lighting and common-area lighting
- Check all external wiring for UV degradation, particularly service drops and outdoor conduit
- Test any solar installation (panels, inverter, batteries, charge controllers)
- Ensure all electrical rooms are locked and inaccessible to unauthorised persons
- Confirm that all electrical work completed during the year was done by a licensed contractor and documented

## Exterior and Structure

- Inspect the roof for missing or cracked tiles, damaged flashings, and blocked gutters
- Check external walls for cracks, efflorescence (salt deposits indicating moisture ingress), and failed render
- Inspect external staircases, walkways, and balconies for structural integrity and handrail security
- Check all window frames and glazing for integrity (broken panes and failed seals are both security and weather risks)
- Inspect the perimeter fence or wall for breaches, loose coping, and damaged gates

## Security Infrastructure

Security is a primary consideration for tenants across all Nairobi price segments. Annual security reviews should cover:

- CCTV camera operation and recording integrity (test recording, review storage capacity)
- Electric fence energiser operation and perimeter integrity
- Access control systems (gate motors, intercom, fob or card access)
- Lighting of all external areas, particularly car parks, walkways, and entry points
- Security guard deployment review (confirm guard service provider's licence is current)

## Common Areas and Amenities

- Inspect lifts and obtain the annual engineer's inspection certificate (required for multi-storey buildings)
- Check common-area flooring for trip hazards
- Inspect lobby, stairwell, and car park for general condition and cleanliness
- Review refuse storage and collection arrangements

## Documentation and Compliance

- Confirm that all units have valid occupation certificates
- Ensure fire equipment (extinguishers, hose reels, smoke detectors) is serviced and certificates are current
- Review your insurance policy — confirm reinstatement value is current and not underinsured
- File copies of all contractor invoices, inspection reports, and certificates

## Working With a Professional Property Manager

Chabrin Agencies conducts formal property inspections for all managed properties and coordinates maintenance through our panel of approved, licensed contractors. Landlords receive a written inspection report after each visit, with a prioritised list of recommended actions. Contact us to arrange a property inspection or to discuss taking over management of your Nairobi property.
    `,
  },
];

// ─── Patch existing posts ────────────────────────────────────────────────────

async function patchExisting() {
  for (const [slug, bodyMd] of Object.entries(BODIES)) {
    const id = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]._id`,
      { slug }
    );
    if (!id) {
      console.log(`  SKIP  ${slug}  (not found in Sanity)`);
      continue;
    }
    const body = toPortableText(bodyMd);
    await client.patch(id).set({ body }).commit();
    console.log(`  BODY  ${slug}  (${body.length} blocks)`);
  }
}

// ─── Create new posts ────────────────────────────────────────────────────────

async function createNew() {
  for (const post of NEW_POSTS) {
    const existing = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]._id`,
      { slug: post.slug }
    );
    if (existing) {
      console.log(`  SKIP  ${post.slug}  (already exists)`);
      continue;
    }
    const body = toPortableText(post.body);
    const doc = {
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      category: post.category,
      excerpt: post.excerpt,
      publishedAt: post.publishedAt,
      readTime: post.readTime,
      featured: post.featured,
      body,
    };
    const created = await client.create(doc);
    console.log(`  NEW   ${post.slug}  → ${created._id}  (${body.length} blocks)`);
  }
}

async function main() {
  console.log("Patching existing posts with body content...\n");
  await patchExisting();

  console.log("\nCreating new SEO blog posts...\n");
  await createNew();

  console.log("\nAll done.");
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
