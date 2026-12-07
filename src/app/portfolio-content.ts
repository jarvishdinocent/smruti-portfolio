export const email = "smrutiranjanpradhan.info@gmail.com";
export const heroLandscape = "/hero-landscape.webp";

export const medium = "https://medium.com/@sforsmruti";
const github = "https://github.com/jarvishdinocent";

export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/smruti-ranjan-pradhan-7b878514a" },
  { label: "GitHub", href: github },
  { label: "Medium", href: medium },
];

export const incidentArticle = {
  category: "Incident investigation",
  title: "When the Attacker Turned Our Own Systems Against Us",
  href: medium + "/when-the-attacker-turned-our-own-systems-against-us-59c3d19e94c3",
  description: "Follow how login records and network activity helped connect suspicious behavior across systems during an intrusion.",
};

export const articles = [
  {
    category: "Threat intelligence experiment",
    title: "How Long Should You Trust an IOC? A Practical OpenCTI Decay Experiment",
    date: "2026-09-28",
    href: medium + "/how-long-should-you-trust-an-ioc-a-practical-opencti-decay-experiment-0bf16c4050cb",
    description: "Follow a test indicator from its initial score through revocation under a custom OpenCTI decay rule.",
  },
  {
    category: "SOC engineering",
    title: "Building a Daily SOC Dashboard in OpenCTI",
    date: "2026-08-28",
    href: medium + "/building-a-daily-soc-dashboard-in-opencti-e8809dde8bee",
    description: "See how a daily view brings indicators, sightings, reports, and vulnerabilities together for SOC review.",
  },
  {
    category: "Threat hunting",
    title: "Why I Spend More Time Proving Myself Wrong Than Hunting Threats",
    date: "2026-07-08",
    href: medium + "/why-i-spend-more-time-proving-myself-wrong-than-hunting-threats-a8ce2c843d91",
    description: "See how testing a benign explanation can change the decision to escalate a suspicious lead.",
  },
];

export const projects = [
  {
    title: "Hypothesis-driven threat hunting",
    kind: "Threat hunting",
    icon: "timeline",
    description: "Hunting methods and detection references for turning an unusual event into a testable lead.",
    links: [{ label: "Browse the hunting resources", href: github + "/OpenSource-ThreatHunting" }],
  },
  {
    title: "From CERT-In feeds to MISP",
    kind: "Threat intelligence · Automation",
    icon: "network",
    description: "Bring CERT-In indicators into MISP and put incoming intelligence in front of the analysts who review it.",
    links: [
      { label: "View the CERT-In pipeline", href: github + "/Threat-Intel-Feed-CERTIN-to-MISP" },
    ],
  },
  {
    title: "Validate the web finding",
    kind: "Web security · Illustrative example",
    icon: "shield",
    description: "A framing-policy example shows how a retest can verify the fix while preserving approved embeds.",
    links: [{
      label: "Read my take on the OWASP Top 10",
      href: medium + "/the-owasp-top-10-isnt-a-list-of-bugs-it-s-a-list-of-human-habits-e7d40aaf5735",
    }],
  },
  {
    title: "Public-source indicators in MISP",
    kind: "OSINT · Python",
    icon: "search",
    description: "A prototype that checks publicly sourced indicators with VirusTotal and routes qualifying results to MISP.",
    links: [{ label: "View the Python project", href: github + "/socialmedia-to-misp" }],
  },
] as const;

export const investigationExample = [
  { title: "Observe", description: "An account signs in outside its usual hours." },
  { title: "Corroborate", description: "Compare the sign-in with endpoint records and the change window." },
  { title: "Assess", description: "Check whether the source, device, and timing fit an expected task." },
  { title: "Decide", description: "Record what the evidence supports and whether the lead warrants escalation." },
];
