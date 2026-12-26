export const GUIDES: Record<string, { title: string; points: string[]; faqs: { q: string; a: string }[] }> = {
  rti: {
    title: "RTI Act, 2005 Filing Checklist",
    points: ["Address the application to the designated Public Information Officer (PIO), not by personal name.", "Attach a Rs. 10 Indian Postal Order (IPO), Court Fee Stamp, or e-receipt unless exempt under BPL.", "Keep queries specific and factual; opinion-based questions (why/how) are not covered under Section 2(f)."],
    faqs: [{ q: "What is the time limit for an RTI reply?", a: "Under Section 7(1) of the RTI Act, 2005, the PIO must reply within 30 days (or 48 hours if life or liberty is involved)." }, { q: "What if no reply is received in 30 days?", a: "You can file a First Appeal under Section 19(1) to the First Appellate Authority within 30 days of the expiry period." }]
  },
  consumer: {
    title: "Consumer Protection Act, 2019 & e-Daakhil Guide",
    points: ["Send a 15-day pre-litigation notice by Registered Post AD or official grievance email and keep proof of delivery.", "District Commission covers claims up to Rs. 50 lakh; State Commission covers Rs. 50 lakh to Rs. 2 crore.", "Limitation period to file a consumer complaint is 2 years from the date the cause of action arose (Section 69)."],
    faqs: [{ q: "Do I need a lawyer to file on e-Daakhil?", a: "No, a consumer can file and argue their complaint in person via the e-Daakhil portal." }]
  },
  sec138: {
    title: "Section 138 NI Act Strict Statutory Deadlines",
    points: ["Present the cheque within 3 months from the date written on the cheque.", "Dispatch the Section 138(b) demand notice within 30 days of receiving the Bank Return Memo.", "Wait 15 clear days after notice delivery to the drawer; if unpaid, file the complaint within the next 30 days."],
    faqs: [{ q: "Is WhatsApp/Email notice valid under Section 138?", a: "Courts accept electronic service as supplementary proof, but always dispatch via Registered Post AD / Speed Post to maintain strict statutory compliance." }]
  },
  stamp: {
    title: "Uttar Pradesh & India Stamp Duty Rules",
    points: ["In Uttar Pradesh, women buyers receive a 1% stamp duty concession (subject to the Rs. 10 lakh property value rebate ceiling).", "Pay stamp duty via SHCIL e-Stamping prior to executing the Sale Deed before the Sub-Registrar.", "Always calculate duty on the higher of Circle Rate (DM Rate) or actual agreement value."],
    faqs: [{ q: "Is registration mandatory for property sale deeds?", a: "Yes, under Section 17 of the Registration Act, 1908, any transfer of immovable property worth Rs. 100 or more must be registered." }]
  },
  rent: {
    title: "11-Month Rent Agreement Execution Rules",
    points: ["Under Section 17(1)(d) of the Registration Act, 1908, leases of 12 months or longer require mandatory Sub-Registrar registration.", "11-month residential agreements are typically printed on Rs. 100 or Rs. 500 non-judicial e-Stamp paper (varies by state).", "Complete police tenant verification in cities like Ghaziabad, Noida, Delhi, Mumbai, and Bengaluru."],
    faqs: [{ q: "Why are residential rent agreements made for 11 months?", a: "Keeping the term under 1 year avoids mandatory registration fees while remaining valid as evidence when executed on proper e-Stamp paper." }]
  },
  recovery: {
    title: "Civil Money Recovery Notice & Limitation Guide",
    points: ["Under the Limitation Act, 1963, a civil suit for money recovery must be filed within 3 years from the date of default or last written acknowledgment.", "Attach bank transfer UTR numbers, WhatsApp confirmations, or signed invoices as documentary proof.", "A formal legal notice often prompts pre-suit settlement and establishes bona fide demand for interest."],
    faqs: [{ q: "What is a Summary Suit under Order 37 CPC?", a: "It is an expedited civil procedure for recovering undisputed debts based on written contracts, bills of exchange, or promissory notes." }]
  },
  affidavit: {
    title: "Indian Affidavit Execution & Attestation Rules",
    points: ["Purchase a Non-Judicial e-Stamp paper (typically Rs. 10, Rs. 50, or Rs. 100 depending on state rules) via SHCIL.", "Sign at both the Deponent and Verification clauses only in front of an Oath Commissioner, Notary Public, or Executive Magistrate.", "Filing a false affidavit on oath attracts criminal liability under Section 227/229 of the Bharatiya Nyaya Sanhita (BNS), 2023."],
    faqs: [{ q: "Is Notary attestation mandatory for an affidavit?", a: "Yes, an affidavit becomes legally valid only after the deponent signs on oath before a Notary Public, Oath Commissioner, or Magistrate." }]
  },
  vacate: { title: "Section 106 Transfer of Property Act Eviction Rules", points: ["Serve at least 15 days clear written notice (or the agreed notice period) via Registered Post AD / Speed Post.", "Check state Rent Control laws such as the UP Regulation of Urban Premises Tenancy Act, 2021."], faqs: [{ q: "Can a landlord disconnect electricity without notice?", a: "No, cutting essential utilities without due process is illegal; always serve a formal Section 106 notice first." }] }
};
