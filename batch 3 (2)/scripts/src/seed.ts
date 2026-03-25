import { db } from "@workspace/db";
import {
  sectorsTable,
  incidentsTable,
  reputationScoresTable,
  alertsTable,
} from "@workspace/db/schema";

async function seed() {
  console.log("Seeding Gomez AI Quantum-OERMS database...");

  // Sectors
  const sectorData = [
    // Public - Zambia Government Ministries
    { name: "Ministry of Finance & National Planning", type: "public", description: "National fiscal policy and financial management", country: "Zambia", reputationScore: 68, incidentCount: 4 },
    { name: "Ministry of Health", type: "public", description: "Public health policy and healthcare delivery", country: "Zambia", reputationScore: 72, incidentCount: 3 },
    { name: "Ministry of Education", type: "public", description: "Education policy and STEM development", country: "Zambia", reputationScore: 65, incidentCount: 5 },
    { name: "Ministry of Justice", type: "public", description: "Legal affairs and judicial oversight", country: "Zambia", reputationScore: 60, incidentCount: 6 },
    { name: "Ministry of Home Affairs", type: "public", description: "Internal security and immigration", country: "Zambia", reputationScore: 55, incidentCount: 8 },
    { name: "Ministry of Defence", type: "public", description: "National security and military affairs", country: "Zambia", reputationScore: 78, incidentCount: 2 },
    { name: "Ministry of Agriculture", type: "public", description: "Agricultural policy and food security", country: "Zambia", reputationScore: 70, incidentCount: 3 },
    { name: "Ministry of Energy", type: "public", description: "Energy policy and power infrastructure", country: "Zambia", reputationScore: 63, incidentCount: 5 },
    { name: "Ministry of Transport", type: "public", description: "Transport infrastructure and logistics", country: "Zambia", reputationScore: 58, incidentCount: 7 },
    { name: "Ministry of Science & Technology", type: "public", description: "Science, technology, and innovation policy", country: "Zambia", reputationScore: 74, incidentCount: 2 },
    { name: "Ministry of Foreign Affairs", type: "public", description: "International relations and diplomacy", country: "Zambia", reputationScore: 80, incidentCount: 1 },
    { name: "Ministry of Lands", type: "public", description: "Land administration and natural resources", country: "Zambia", reputationScore: 45, incidentCount: 12 },
    { name: "Ministry of Mines", type: "public", description: "Mining regulation and mineral resources", country: "Zambia", reputationScore: 50, incidentCount: 9 },
    { name: "Ministry of Gender", type: "public", description: "Gender equality and women empowerment", country: "Zambia", reputationScore: 76, incidentCount: 2 },
    { name: "Ministry of Tourism", type: "public", description: "Tourism promotion and wildlife management", country: "Zambia", reputationScore: 82, incidentCount: 1 },
    // Private sectors
    { name: "Mining & Extractives", type: "private", description: "Copper, cobalt, and mineral extraction companies", country: "Zambia", reputationScore: 52, incidentCount: 10 },
    { name: "Banking & Financial Services", type: "private", description: "Commercial banks and financial institutions", country: "Zambia", reputationScore: 66, incidentCount: 5 },
    { name: "Telecommunications", type: "private", description: "Mobile and internet service providers", country: "Zambia", reputationScore: 71, incidentCount: 4 },
    { name: "Healthcare & Pharmaceuticals", type: "private", description: "Private hospitals and pharmaceutical companies", country: "Zambia", reputationScore: 73, incidentCount: 3 },
    { name: "Technology & AI", type: "private", description: "Tech startups and AI companies", country: "Global", reputationScore: 68, incidentCount: 6 },
    // Global organisations
    { name: "United Nations (UN)", type: "global", description: "International peace, security, and human rights", country: "Global", reputationScore: 77, incidentCount: 3 },
    { name: "African Union (AU)", type: "global", description: "Pan-African political and economic union", country: "Global", reputationScore: 70, incidentCount: 4 },
    { name: "World Bank", type: "global", description: "International financial institution", country: "Global", reputationScore: 72, incidentCount: 3 },
    { name: "SADC", type: "global", description: "Southern African Development Community", country: "Global", reputationScore: 74, incidentCount: 2 },
    { name: "INTERPOL", type: "global", description: "International Criminal Police Organization", country: "Global", reputationScore: 85, incidentCount: 1 },
  ];

  await db.delete(sectorsTable);
  const insertedSectors = await db.insert(sectorsTable).values(sectorData).returning();
  console.log(`Inserted ${insertedSectors.length} sectors`);

  // Incidents
  const incidentData = [
    {
      title: "Data Breach at Ministry of Finance Systems",
      description: "Unauthorized access to taxpayer financial records was detected in the ministry's legacy database systems. Personal and financial data of over 50,000 citizens may have been exposed.",
      category: "cybersecurity",
      sector: "Ministry of Finance & National Planning",
      severity: "critical",
      status: "investigating",
      reportedBy: "IT Security Team",
      affectedEntity: "Ministry of Finance",
    },
    {
      title: "Procurement Fraud in Ministry of Health",
      description: "Allegations of bid-rigging and inflated medical supply contracts. Three senior officials are under investigation for accepting bribes from pharmaceutical suppliers.",
      category: "corruption",
      sector: "Ministry of Health",
      severity: "critical",
      status: "investigating",
      reportedBy: "Anti-Corruption Commission",
      affectedEntity: "Ministry of Health Procurement Unit",
    },
    {
      title: "AI System Bias in Education Grading Algorithm",
      description: "The AI-powered examination grading system has shown systemic bias against rural students, resulting in lower scores for equally performing learners from underserved communities.",
      category: "ai_ethics",
      sector: "Ministry of Education",
      severity: "high",
      status: "open",
      reportedBy: "Education Ethics Board",
      affectedEntity: "National Examination Council",
    },
    {
      title: "Quantum Encryption Vulnerability Discovered",
      description: "A critical vulnerability has been found in the quantum cryptography protocols used by government communication systems. Post-quantum cryptographic solutions are being evaluated.",
      category: "quantum_risk",
      sector: "Ministry of Defence",
      severity: "high",
      status: "investigating",
      reportedBy: "Cybersecurity Response Team",
      affectedEntity: "Defence Intelligence Unit",
    },
    {
      title: "Land Corruption Scandal in Lusaka",
      description: "Multiple government officials implicated in illegal allocation of state land to private developers. Affected communities in Chongwe and surrounding areas have filed formal complaints.",
      category: "corruption",
      sector: "Ministry of Lands",
      severity: "critical",
      status: "open",
      reportedBy: "Citizens Land Rights Coalition",
      affectedEntity: "Lands Commission Office",
    },
    {
      title: "Blockchain Smart Contract Exploit in Mining Royalties",
      description: "A vulnerability in the blockchain-based royalty payment system for copper mining has been exploited, resulting in underpayment of government revenues estimated at $2.3M.",
      category: "blockchain",
      sector: "Ministry of Mines",
      severity: "high",
      status: "open",
      reportedBy: "Revenue Authority",
      affectedEntity: "Mining Royalty Payment System",
    },
    {
      title: "Drone Surveillance Privacy Violation",
      description: "Unauthorized drone surveillance operations conducted over civilian residential areas without proper legal authorization or public disclosure, violating privacy rights.",
      category: "drones",
      sector: "Ministry of Home Affairs",
      severity: "medium",
      status: "investigating",
      reportedBy: "Civil Liberties Organization",
      affectedEntity: "Police Drone Unit",
    },
    {
      title: "Robotic Automation Job Displacement Without Compensation",
      description: "A major copper mining company replaced 800 workers with automated robots without providing adequate redundancy packages or retraining programs as required by law.",
      category: "robotics",
      sector: "Mining & Extractives",
      severity: "high",
      status: "open",
      reportedBy: "Mineworkers Union",
      affectedEntity: "KCM Mining Corporation",
    },
    {
      title: "Generative AI Misinformation Campaign Detected",
      description: "A coordinated GenAI-powered disinformation campaign targeting election processes has been identified. Deepfake videos of government officials have been circulated on social media.",
      category: "gen_ai",
      sector: "Ministry of Information",
      severity: "critical",
      status: "open",
      reportedBy: "ZICTA Cybersecurity Unit",
      affectedEntity: "Electoral Commission",
    },
    {
      title: "Cloud Infrastructure Outage - Government Services Down",
      description: "A major cloud infrastructure failure brought down critical e-government services for 72 hours, affecting passport applications, tax submissions, and business registrations.",
      category: "cloud",
      sector: "Ministry of Science & Technology",
      severity: "high",
      status: "resolved",
      reportedBy: "ZICTA",
      affectedEntity: "Smart Zambia Institute",
      resolutionNotes: "Services restored after emergency failover to secondary cloud provider. Root cause: insufficient redundancy in primary data center.",
    },
    {
      title: "Ethical Hacking Incident - Banking Sector",
      description: "An ethical hacker discovered and reported critical SQL injection vulnerabilities in four major commercial banks' online banking platforms.",
      category: "cybersecurity",
      sector: "Banking & Financial Services",
      severity: "medium",
      status: "resolved",
      reportedBy: "Independent Security Researcher",
      affectedEntity: "Multiple Commercial Banks",
      resolutionNotes: "All identified vulnerabilities patched within 48 hours. Banks commended researcher and offered bug bounties.",
    },
    {
      title: "STEM Education Funding Misallocation",
      description: "Audit reveals that K45 million allocated for STEM laboratory equipment was diverted to non-educational expenses. Rural schools remain without science laboratories.",
      category: "ethical_scandal",
      sector: "Ministry of Education",
      severity: "high",
      status: "investigating",
      reportedBy: "Auditor General",
      affectedEntity: "Education Facilities Department",
    },
    {
      title: "Cryptographic Key Management Failure - Telecoms",
      description: "A major telecom provider failed to properly manage encryption keys for customer data, exposing communications metadata of millions of subscribers.",
      category: "cryptography",
      sector: "Telecommunications",
      severity: "high",
      status: "open",
      reportedBy: "ZICTA",
      affectedEntity: "Mobile Network Operator",
    },
    {
      title: "Public Mistrust Over Health Data Sharing",
      description: "Citizens have expressed strong opposition to government plans to share personal health data with private pharmaceutical companies without explicit consent.",
      category: "public_mistrust",
      sector: "Ministry of Health",
      severity: "medium",
      status: "open",
      reportedBy: "Health Rights Advocacy Group",
      affectedEntity: "Health Information System",
    },
    {
      title: "UN Agency Supply Chain Integrity Breach",
      description: "Counterfeit humanitarian supplies discovered in UN aid shipments to Zambia, indicating a breach in the supply chain verification process.",
      category: "ethical_scandal",
      sector: "United Nations (UN)",
      severity: "high",
      status: "investigating",
      reportedBy: "UN Internal Audit Service",
      affectedEntity: "UNICEF Zambia Office",
    },
  ];

  await db.delete(incidentsTable);
  const insertedIncidents = await db.insert(incidentsTable).values(incidentData).returning();
  console.log(`Inserted ${insertedIncidents.length} incidents`);

  // Reputation Scores
  const reputationData = [
    { entityName: "Ministry of Foreign Affairs", sector: "public", score: 80, trend: "stable", activeIncidents: 1, resolvedIncidents: 2 },
    { entityName: "Ministry of Tourism", sector: "public", score: 82, trend: "improving", activeIncidents: 1, resolvedIncidents: 3 },
    { entityName: "Ministry of Defence", sector: "public", score: 76, trend: "stable", activeIncidents: 2, resolvedIncidents: 1 },
    { entityName: "Ministry of Gender", sector: "public", score: 76, trend: "improving", activeIncidents: 1, resolvedIncidents: 2 },
    { entityName: "Ministry of Science & Technology", sector: "public", score: 74, trend: "improving", activeIncidents: 2, resolvedIncidents: 4 },
    { entityName: "Ministry of Agriculture", sector: "public", score: 70, trend: "stable", activeIncidents: 3, resolvedIncidents: 3 },
    { entityName: "Ministry of Health", sector: "public", score: 60, trend: "declining", activeIncidents: 5, resolvedIncidents: 2 },
    { entityName: "Ministry of Finance", sector: "public", score: 58, trend: "declining", activeIncidents: 4, resolvedIncidents: 3 },
    { entityName: "Ministry of Transport", sector: "public", score: 55, trend: "stable", activeIncidents: 7, resolvedIncidents: 5 },
    { entityName: "Ministry of Home Affairs", sector: "public", score: 50, trend: "declining", activeIncidents: 8, resolvedIncidents: 4 },
    { entityName: "Ministry of Mines", sector: "public", score: 45, trend: "declining", activeIncidents: 9, resolvedIncidents: 3 },
    { entityName: "Ministry of Lands", sector: "public", score: 38, trend: "declining", activeIncidents: 12, resolvedIncidents: 2 },
    { entityName: "Telecommunications Sector", sector: "private", score: 68, trend: "stable", activeIncidents: 4, resolvedIncidents: 5 },
    { entityName: "Banking & Financial Services", sector: "private", score: 72, trend: "improving", activeIncidents: 3, resolvedIncidents: 8 },
    { entityName: "Healthcare (Private)", sector: "private", score: 75, trend: "stable", activeIncidents: 2, resolvedIncidents: 5 },
    { entityName: "Mining & Extractives", sector: "private", score: 48, trend: "declining", activeIncidents: 10, resolvedIncidents: 4 },
    { entityName: "Technology & AI Sector", sector: "private", score: 70, trend: "improving", activeIncidents: 4, resolvedIncidents: 6 },
    { entityName: "INTERPOL", sector: "global", score: 88, trend: "stable", activeIncidents: 1, resolvedIncidents: 5 },
    { entityName: "United Nations (UN)", sector: "global", score: 76, trend: "stable", activeIncidents: 3, resolvedIncidents: 8 },
    { entityName: "SADC", sector: "global", score: 74, trend: "improving", activeIncidents: 2, resolvedIncidents: 4 },
    { entityName: "African Union (AU)", sector: "global", score: 70, trend: "stable", activeIncidents: 4, resolvedIncidents: 6 },
    { entityName: "World Bank", sector: "global", score: 72, trend: "stable", activeIncidents: 3, resolvedIncidents: 7 },
  ];

  await db.delete(reputationScoresTable);
  const insertedRep = await db.insert(reputationScoresTable).values(reputationData).returning();
  console.log(`Inserted ${insertedRep.length} reputation scores`);

  // Alerts
  const alertData = [
    { title: "CRITICAL: Active Ransomware Attack Detected", message: "A ransomware attack targeting government network infrastructure has been detected. Emergency response protocols activated. All ministries advised to isolate critical systems immediately.", type: "cybersecurity", priority: "critical" },
    { title: "Quantum Computing Threat Advisory", message: "New research indicates that current RSA-2048 encryption may be vulnerable to quantum computing attacks within 3-5 years. All agencies should begin post-quantum cryptography migration planning.", type: "quantum", priority: "high" },
    { title: "AI Ethics Violation Flagged", message: "An AI decision-making system used in social welfare distribution has been found to have discriminatory patterns affecting rural populations. Immediate audit recommended.", type: "ai", priority: "high" },
    { title: "Blockchain Integrity Alert - Mining Royalties", message: "Anomalous transactions detected in the blockchain-based mining royalty payment system. Possible smart contract exploit in progress. Investigation underway.", type: "blockchain", priority: "critical" },
    { title: "Reputational Risk - Social Media Escalation", message: "A viral social media campaign is gaining traction regarding corruption allegations in the Lands Ministry. Estimated reach: 2.3M users. Immediate communications response recommended.", type: "reputational", priority: "high" },
    { title: "Drone Airspace Violation Alert", message: "Unauthorized drones detected operating near sensitive government facilities. Drone detection systems have flagged 3 suspicious UAVs in restricted zones.", type: "ethics", priority: "medium" },
    { title: "GenAI Deepfake Alert", message: "Multiple deepfake videos of senior government officials making false statements have been detected across social media platforms. Verification and takedown requests in progress.", type: "ai", priority: "critical" },
    { title: "Data Protection Compliance Review Due", message: "Quarterly data protection compliance review for all government agencies is due in 7 days. 8 agencies have not yet submitted their compliance reports.", type: "general", priority: "medium" },
    { title: "Cybersecurity Training Reminder", message: "Annual mandatory cybersecurity awareness training deadline approaching. 34% of government employees have not yet completed the required modules.", type: "cybersecurity", priority: "low" },
    { title: "Ethics Reporting System Maintenance", message: "The Gomez AI Quantum-OERMS reporting portal will undergo scheduled maintenance on Saturday 28 March 2026 from 02:00-06:00 CAT. Plan accordingly.", type: "general", priority: "low" },
  ];

  await db.delete(alertsTable);
  const insertedAlerts = await db.insert(alertsTable).values(alertData).returning();
  console.log(`Inserted ${insertedAlerts.length} alerts`);

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
