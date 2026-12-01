import egovPhoto from './assets/photos/egov-award-2025.jpg'
import derasatPhoto from './assets/photos/derasat-2025.jpg'
import spacePhoto from './assets/photos/space-hackathon-2025.jpg'

// All content is Faris's own: his experience, projects, awards, reports and memories.

export type Severity = 'Critical' | 'High' | 'Medium'

export type Report = {
  id: string
  title: string
  severity: Severity
  cvss?: number
  program: string
  platform?: string // where it was reported; unknown for older reports
  reported?: string
  weakness?: string
  sector: string
  summary: string
  impact?: string
  chain: string[]
}

export type Project = {
  id: string
  name: string
  tagline: string
  when: string
  what: string[]
  stack: string[]
  recognition?: string
}

export type Role = {
  title: string
  org: string
  type: string
  dates: string
  points: string[]
}

export type Photo = { id: string; file: string; src: string; title: string; caption: string }
export type Award = { year: string; title: string; by: string; note?: string; photo?: string }

// Faris's own photos. Captions name only Faris and the event.
export const photos: Photo[] = [
  {
    id: 'space',
    file: 'Space Cybersecurity Hackathon - 1st place.jpg',
    src: spacePhoto,
    title: 'Space Cybersecurity Hackathon: First Place',
    caption: 'Bahrain Space Agency, November 2025. Our project: Cube Crypt.',
  },
  {
    id: 'egov',
    file: 'eGovernment Excellence Award 2025.jpg',
    src: egovPhoto,
    title: 'eGovernment Excellence Award 2025',
    caption: 'Best Digital Initiative Award (Citizen Sector), for SentinelSecure.',
  },
  {
    id: 'derasat',
    file: 'Derasat Ghabgah 2025.jpg',
    src: derasatPhoto,
    title: 'Derasat Ghabgah 2025',
    caption: 'Recognised for research contributions.',
  },
]

export const profile = {
  name: 'Faris Marhoon',
  headline: 'Product Security & AI Engineer @ DOO',
  location: 'Bahrain',
  linkedin: 'https://www.linkedin.com/in/faris-marhoon-4b3098261/',
  github: 'https://github.com/9faish',
  instagram: 'https://www.instagram.com/_9_f_a/',
}

// Deliberately left out of every report: keys, hostnames, routes and request details.
// The summaries describe what was found, not how to repeat it.
export const reports: Report[] = [
  {
    id: 'nubank-credit-bureau-auth',
    title: 'Unauthenticated access to the Buró de Crédito credit-authorization flow on Nubank Mexico',
    severity: 'Critical',
    program: 'Nubank (Mexico)',
    platform: 'Bugcrowd',
    reported: 'Jun 2026',
    weakness: 'Missing Authentication for Critical Function',
    sector: 'Finance / Credit',
    summary:
      'Nubank Mexico’s credit-bureau (Buró de Crédito) authorization flow could be driven with no account, no app and no token. An anonymous caller could create credit applicants, open credit-bureau authorization requests bound to any identity and phone number, and make Nubank send the authorization code. Sibling endpoints in the same service correctly refused anonymous calls, proving the protection was meant to be there.',
    impact:
      'A regulated credit-bureau authorization, normally gated behind a logged-in session, was left protected only by a 4-digit one-time code anyone on the internet could request.',
    chain: [
      'public app config hands out working links to backend operations (no auth)',
      'create a credit applicant → 200',
      'open a credit-bureau authorization for any identity + phone → 201',
      'trigger the credit-bureau one-time code → 201',
      'sibling endpoints in the same service → 401 (the intended control)',
    ],
  },
  {
    id: 'tfh-airdrop-admin-bypass',
    title: 'Airdrop API admin authentication bypass: admin password header never validated (26 endpoints)',
    severity: 'Critical',
    cvss: 9.3,
    program: 'Tools for Humanity',
    platform: 'HackerOne',
    reported: 'Apr 2026',
    weakness: 'Improper Authentication',
    sector: 'Blockchain / Web3',
    summary:
      'The header that gated 26 administrative API endpoints was never checked on the server. Any unauthenticated request carrying it, with any value, was treated as an admin, including airdrop disbursement, configuration changes and user management.',
    impact: 'Complete takeover of the airdrop distribution pipeline.',
    chain: [
      'attacker → admin endpoints + admin password header: <any value>',
      'auth middleware reads the header but never compares it → always passes',
      'full admin access to 26 endpoints',
      'distribute airdrops · rewrite config · manage users',
    ],
  },
  {
    id: 'robinhood-tradepmr-db-writes',
    title: 'Systemic authentication bypass with confirmed unauthenticated database writes on a financial custodian API',
    severity: 'Critical',
    cvss: 9.1,
    program: 'Robinhood (TradePMR)',
    platform: 'HackerOne',
    reported: 'Apr 2026',
    weakness: 'Missing Authentication for Critical Function',
    sector: 'Finance',
    summary:
      'An internet-facing financial custodian API accepted unauthenticated requests across its surface, including requests that wrote straight to the production database. Confirmed with live database writes.',
    chain: [
      'attacker → custodian API (no auth)',
      'write endpoints → auth middleware missing',
      'unauthenticated database writes confirmed',
      'financial and custodian records at risk',
    ],
  },
  {
    id: 'doordash-geo',
    title: 'Unauthenticated PII leakage, full API exposure and SSRF on the DoorDash GEO Platform backend',
    severity: 'Critical',
    cvss: 8.6,
    program: 'DoorDash',
    platform: 'HackerOne',
    reported: 'Mar 2026',
    weakness: 'Missing Authentication for Critical Function',
    sector: 'Food delivery',
    summary:
      'A geospatial platform backend was reachable with no authentication. It leaked user location and delivery data, exposed its whole API, and could be used for server-side request forgery into internal services.',
    chain: [
      'attacker → geo platform backend (no auth)',
      'PII: user locations + delivery data',
      'entire API surface usable unauthenticated',
      'SSRF → internal services reachable',
    ],
  },
  {
    id: 'doordash-wildcard-scope',
    title: 'User enumeration and account information disclosure via wildcard scope bypass',
    severity: 'Critical',
    cvss: 8.6,
    program: 'DoorDash',
    platform: 'HackerOne',
    reported: 'Mar 2026',
    weakness: 'Observable Response Discrepancy',
    sector: 'Identity',
    summary:
      'The authorization layer accepted a wildcard scope, which skipped the intended access controls and allowed enumerating users and reading their account information at scale.',
    chain: [
      'auth request with scope: "*"',
      'scope validator → pass (no restriction)',
      'enumerate user accounts',
      'account information disclosed at scale',
    ],
  },
  {
    id: 'mercadolibre-datadog-key',
    title: 'Hardcoded live Datadog organisation API key in the MercadoPago and MercadoLibre Android apps',
    severity: 'High',
    cvss: 8.6,
    program: 'MercadoLibre',
    platform: 'HackerOne',
    reported: 'Oct 2026',
    weakness: 'Use of Hard-coded Credentials',
    sector: 'E-commerce / Fintech',
    summary:
      'Both Android apps shipped an organisation-level Datadog API key, the kind Datadog says must never be embedded in client apps, instead of the write-only client token meant for that job. Anyone who downloads either app can extract it, and it was confirmed live with a single non-destructive validation call.',
    impact: 'Write access to the company’s production observability pipeline: an integrity risk to monitoring data.',
    chain: [
      'download the public Android app',
      'read the API key from the app’s compiled strings',
      'key validates against the monitoring provider → live',
      'organisation-level writes possible (not performed)',
    ],
  },
  {
    id: 'expedia-creator-videos',
    title: 'Unauthenticated API route exposes 44,585 Travel Creator records, 6,686 creators’ names and emails, and their private videos',
    severity: 'High',
    cvss: 7.5,
    program: 'Expedia Group',
    platform: 'HackerOne',
    reported: 'Oct 2026',
    weakness: 'Improper Access Control',
    sector: 'Travel',
    summary:
      'One route on an internal content-moderation backend had lost its authentication while every neighbouring route still required it. It returned the full creator-upload dataset: 44,585 records, including 6,686 creators’ names and personal emails, internal moderation notes, and links that led to the creators’ unpublished videos.',
    chain: [
      'attacker → one moderation route (no auth; neighbours return 401)',
      '44,585 upload records returned',
      'creator names, personal emails, moderation notes',
      'video links → unpublished and rejected creator videos',
    ],
  },
  {
    id: 'expedia-ai-chat-bola',
    title: 'Broken object-level authorization in the AeroBuddy AI travel assistant exposes other users’ chats',
    severity: 'High',
    cvss: 7.4,
    program: 'Expedia Group',
    platform: 'HackerOne',
    reported: 'Oct 2026',
    weakness: 'Insecure Direct Object Reference (IDOR)',
    sector: 'Travel / AI',
    summary:
      'The backend of a production AI travel assistant never checked that a chat belonged to the caller. An anonymous user could read another user’s conversation, and add messages attributed to the assistant into it.',
    chain: [
      'anonymous session A and victim session B',
      'victim runs a real flight search in their chat',
      'attacker requests the victim’s chat by its ID → returned',
      'attacker injects a message shown as coming from the assistant',
    ],
  },
  {
    id: 'tmobile-promo-admin',
    title: 'Missing authorization on an internal promotions admin API, reachable anonymously through a public gateway',
    severity: 'High',
    program: 'T-Mobile',
    platform: 'Bugcrowd',
    reported: 'Jul 2026',
    weakness: 'Missing Authentication for Critical Function',
    sector: 'Telecom',
    summary:
      'The public promotions site published a way to mint anonymous guest tokens. With one, an internal-only promotions admin API was reachable from the internet, and some of its operations had no authorization check, returning full admin campaign records, including promo codes and a server-side token.',
    chain: [
      'mint an anonymous guest token from the public site (by design)',
      'call the internal promotions admin API through the public gateway',
      'some admin operations enforce authorization, others do not',
      'anonymous read of full admin campaign records',
    ],
  },
  {
    id: 'launchdarkly-reader-billing',
    title: 'Read-only Reader role can read billing data and invoke billing payment operations (systemic broken access control)',
    severity: 'High',
    program: 'LaunchDarkly',
    platform: 'Bugcrowd',
    reported: 'Jun 2026',
    weakness: 'Broken Access Control (privilege escalation)',
    sector: 'SaaS / Billing',
    summary:
      'The lowest, read-only role was correctly blocked from reading the saved card or editing the subscription, but the same session could read subscription, usage and invoice data and call billing write operations, including creating a live payment-method setup with the payment provider. The check existed on some billing endpoints and was missing on the rest.',
    chain: [
      'log in as a member with the read-only Reader role',
      'read saved card / edit subscription → 403 (correctly gated)',
      'read subscription, usage, invoices → 200',
      'create a live payment-method setup, run pricing changes → 200',
    ],
  },
  {
    id: 'tron-amplification',
    title: 'Unauthenticated response amplification DoS on java-tron block RPC methods (5,054,652× amplification)',
    severity: 'High',
    cvss: 7.5,
    program: 'TRON DAO',
    platform: 'HackerOne',
    reported: 'Mar 2026',
    weakness: 'Uncontrolled Resource Consumption',
    sector: 'Blockchain',
    summary:
      'Two unauthenticated block-range RPC methods returned responses over five million times larger than the request. One crafted request could exhaust a full node’s bandwidth and CPU.',
    chain: [
      'attacker → block-range RPC(0, MAX)',
      'node serializes blocks → 5,054,652× amplification',
      'CPU exhaustion + bandwidth flood',
      'full node denial of service',
    ],
  },
  {
    id: 'tron-shielded-cpu',
    title: 'Unauthenticated CPU exhaustion via java-tron shielded-note scan endpoints (18–60+ s per request)',
    severity: 'High',
    cvss: 7.5,
    program: 'TRON DAO',
    platform: 'HackerOne',
    reported: 'Mar 2026',
    weakness: 'Uncontrolled Resource Consumption',
    sector: 'Blockchain',
    summary:
      'Two shielded-transaction scan endpoints accepted unauthenticated requests that each burned 18–60+ seconds of CPU. A modest request rate could pin every core on a full node.',
    chain: [
      'attacker → shielded-note scan endpoint(params)',
      'node runs zk scan → 18–60 s CPU per call',
      'CPU exhaustion → node offline',
    ],
  },
  {
    id: 'robinhood-bitstamp-internal-api',
    title: 'Undocumented internal API exposes hidden trading pairs, market microstructure data and a 6.4M-user enumeration oracle',
    severity: 'High',
    cvss: 7.5,
    program: 'Robinhood (Bitstamp)',
    platform: 'HackerOne',
    reported: 'Apr 2026',
    weakness: 'Information Disclosure',
    sector: 'Crypto exchange',
    summary:
      'An undocumented internal API, reachable without authentication, leaked hidden trading pairs and market microstructure data, and worked as a user enumeration oracle across about 6.4 million users.',
    chain: [
      'attacker → undocumented internal API (no auth)',
      'hidden trading pairs + microstructure data',
      'user enumeration oracle (~6.4M users)',
    ],
  },
  {
    id: 'robinhood-logscale-cors',
    title: 'CORS misconfiguration on a CrowdStrike LogScale (Humio) instance reflects arbitrary origins with credentials',
    severity: 'High',
    program: 'Robinhood',
    platform: 'HackerOne',
    reported: 'Apr 2026',
    weakness: 'Permissive Cross-domain Policy',
    sector: 'Finance / Security logging',
    summary:
      'An internal LogScale (Humio) log platform reflected any Origin header back with Access-Control-Allow-Credentials: true, so an attacker’s page could make logged-in requests on a victim’s behalf and read security log data.',
    chain: [
      'attacker.site → fetch(log platform, { credentials })',
      'Access-Control-Allow-Origin: attacker.site  (reflected)',
      'Access-Control-Allow-Credentials: true',
      'cross-origin session abuse → access to security logs',
    ],
  },
  {
    id: 'canada-talent-graphql',
    title: 'Unauthenticated GraphQL API exposes government employee PII and recruitment intelligence',
    severity: 'High',
    program: 'Treasury Board of Canada Secretariat',
    platform: 'HackerOne',
    reported: 'Mar 2026',
    weakness: 'Information Disclosure',
    sector: 'Government',
    summary:
      'The GraphQL API behind a federal government talent platform could be queried without authentication, with introspection enabled. The full schema exposed government employee PII and internal recruitment data.',
    chain: [
      'attacker → GraphQL endpoint (no auth)',
      'introspection query → enabled',
      'government employee PII exposed',
      'recruitment intelligence leaked',
    ],
  },
  {
    id: 'skyscanner-config-pii',
    title: 'Unauthenticated PII disclosure: 117 employee & partner emails and an internal relationship graph',
    severity: 'High',
    program: 'Skyscanner',
    sector: 'Travel',
    summary:
      'A public mobile configuration endpoint returned 117 employee and partner email addresses plus an internal organisational relationship graph, with no authentication.',
    chain: [
      'attacker → mobile config bundle endpoint (no auth)',
      'response includes 117 employee/partner emails',
      'internal relationship graph exposed',
      'PII disclosure + social engineering surface',
    ],
  },
  {
    id: 'indrive-prometheus',
    title: 'Unauthenticated Prometheus metrics on an SSO service reveal the complete OAuth service topology',
    severity: 'Medium',
    cvss: 6.1,
    program: 'inDrive',
    platform: 'HackerOne',
    reported: 'Sep 2026',
    weakness: 'Information Disclosure',
    sector: 'Identity',
    summary:
      'An identity provider exposed its Prometheus metrics with no authentication: the internal route table, runtime fingerprint and live traffic histograms. Every route it revealed was tested and correctly protected, so this was reconnaissance only, reported as such.',
    chain: [
      'attacker → metrics endpoint (no auth)',
      'full OAuth route table from metric labels',
      'runtime version + live traffic histograms',
      'tested every route: no auth bypass (honest scope)',
    ],
  },
  {
    id: 'tron-event-filter-memory',
    title: 'Unbounded event filter creation in java-tron JSON-RPC leads to node memory exhaustion',
    severity: 'Medium',
    program: 'TRON DAO',
    platform: 'HackerOne',
    reported: 'Mar 2026',
    weakness: 'Allocation of Resources Without Limits',
    sector: 'Blockchain',
    summary:
      'The JSON-RPC method that creates event log filters stored them with no size limit, unlike its sibling block-filter method, which enforces one. Creating filters in bulk grows node memory until it runs out. Traced to the root cause in the open-source java-tron code.',
    chain: [
      'attacker → create event filters, repeatedly (no auth)',
      'filters kept in an unbounded map (no max)',
      'results accumulate → heap grows',
      'node out of memory → denial of service',
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'ward',
    name: 'WARD',
    tagline: 'Local-first AI security scanner that optimises for precision, not volume.',
    when: '2026',
    what: [
      'Desktop app: code never leaves the machine.',
      'Aggregates Semgrep, Trivy and custom checks into one view.',
      'Reachability analysis, evidence scoring and root-cause dedup to cut noise.',
      'Benchmark on an app with 90+ planted flaws: 29 detected, 24 true positives (83% precision), 1 clear false positive, 2 confirmed exploitable after deeper analysis.',
    ],
    stack: ['Tauri 2', 'Rust', 'React 18', 'TypeScript', 'Semgrep', 'Trivy', 'Ollama', 'Supabase'],
  },
  {
    id: 'sentinelsecure',
    name: 'SentinelSecure',
    tagline: 'AI-powered vulnerability assessment tool with readable reports for engineers and executives.',
    when: '2025',
    what: [
      'Modular scan phases: Nmap, Nikto, ffuf, WPScan, Metasploit and more.',
      'AI analysis with SecureBERT+ for human-readable risk summaries.',
      'React UI with Go backend orchestration; CLI wrappers for Kali.',
      'Works offline on air-gapped systems.',
    ],
    stack: ['Go', 'React', 'SecureBERT+', 'Kali Linux'],
    recognition: 'Best Digital Initiative Award (Citizen Sector), eGovernment Excellence Award 2025',
  },
  {
    id: 'routerpentest',
    name: 'RouterPenTest',
    tagline: 'Automated router security assessment on a Raspberry Pi, for people with no security background.',
    when: '2025 · graduation project',
    what: [
      'Scans the target router, fingerprints it and finds open ports.',
      'Checks for misconfigurations and matches findings against CVE data (OpenCVE, Exploit-DB, Rapid7).',
      'Machine-learning threat prediction.',
      'Writes both technical and non-technical reports.',
    ],
    stack: ['Raspberry Pi', 'Python', 'Nmap', 'Shodan', 'nuclei', 'WhatWeb', 'Wifite'],
    recognition: 'Best Graduation Project + Best Cybersecurity Project, NCST · shown at CYSEC Global 15',
  },
  {
    id: 'airshield',
    name: 'AirShield',
    tagline: 'Detects, alerts on and blocks unauthorised Wi-Fi and Bluetooth devices in real time.',
    when: '2025',
    what: [
      'Wi-Fi adapter in monitor mode plus continuous Bluetooth scanning.',
      'Real-time alerts and activity logs for forensics.',
      'Targeted disconnection of unauthorised devices only.',
    ],
    stack: ['Raspberry Pi', 'Python', 'Wi-Fi monitor mode', 'Bluetooth'],
    recognition: 'Cybersecurity Entrepreneurship Award (high school), Cyber Guards Hackathon 2025 · shown at CYSEC Global 15',
  },
  {
    id: 'cubecrypt',
    name: 'Cube Crypt',
    tagline: 'An extra encryption layer for CubeSat-to-ground communication.',
    when: '2025 · team of four',
    what: [
      'Protects satellite ↔ ground station traffic against man-in-the-middle attacks.',
      'Designed for low power use and an open-source build.',
    ],
    stack: ['Cryptography', 'CubeSat comms'],
    recognition: '1st place, Space Cybersecurity Hackathon at DEF CON (AICS), hosted by Bahrain Space and NCSC',
  },
  {
    id: 'netscan',
    name: 'Network recon script',
    tagline: 'One Python tool for quick network assessments.',
    when: '2024',
    what: [
      'Nmap port, service and version scans on an IP or the active interface.',
      'DNS and WHOIS lookups, traceroute.',
      'Saves a summary report to a text file.',
    ],
    stack: ['Python', 'Nmap'],
  },
  {
    id: 'first-web-pages',
    name: 'First web pages',
    tagline: 'Where building things started.',
    when: 'Apr – Dec 2021',
    what: [
      '28 April 2021: posted my first web page, a recreation built by following a YouTube tutorial.',
      'Kept building and posting more pages until 1 December 2021.',
    ],
    stack: ['HTML', 'CSS'],
  },
]

export const doo = {
  name: 'DOO',
  current: [
    'DOO Security Control Plane: a central platform with a built-in WAF to manage and enforce security controls across DOO’s infrastructure.',
    'Bahraini AI voice agents: voice agents that speak the Bahraini dialect, training and fine-tuning the STT, TTS and LLM layers.',
    'Product security: ongoing assessment, hardening and remediation of DOO’s web platforms.',
  ],
}

export const experience: Role[] = [
  {
    title: 'Product Security & AI Engineer',
    org: 'DOO',
    type: 'Full-time',
    dates: 'Oct 2026 – Present',
    points: ['Moved from intern to full-time, leading DOO’s security and AI initiatives.', ...doo.current],
  },
  {
    title: 'Product Security Engineer',
    org: 'DOO',
    type: 'Internship',
    dates: 'Jun 2026 – Oct 2026',
    points: [
      'Assessed the security of every DOO domain and led remediation of the most critical findings.',
      'Started the DOO Security Control Plane and the Bahraini AI voice agents.',
    ],
  },
  {
    title: 'Software Tester / Penetration Tester',
    org: 'Urbansoft',
    type: 'Internship',
    dates: 'Feb 2026 – Mar 2026',
    points: [
      'Functional and security testing of the company’s applications.',
      'Reported vulnerabilities with severity, reproduction steps and remediation guidance.',
    ],
  },
  {
    title: 'Security Operations Center Analyst',
    org: 'NGN International',
    type: 'Internship',
    dates: 'May 2025 – Jun 2025',
    points: ['Hands-on red team and blue team work in local and external labs.', 'Wrote a findings and vulnerabilities report.'],
  },
]

export const awards: Award[] = [
  { year: '2025', title: 'Best Digital Initiative Award (Citizen Sector)', by: 'eGovernment Excellence Award · Information & eGovernment Authority', note: 'For SentinelSecure', photo: 'egov' },
  { year: '2025', title: '1st Place, Space Cybersecurity Hackathon', by: 'DEF CON at AICS · Bahrain Space & NCSC', note: 'Cube Crypt', photo: 'space' },
  { year: '2025', title: '1st Place, Cisco Cybersecurity Regional CTF (MENA & CIS)', by: 'Cisco Networking Academy' },
  { year: '2025', title: 'Best Graduation Project + Best Cybersecurity Project', by: 'Nasser Centre for Science and Technology', note: 'RouterPenTest' },
  { year: '2025', title: 'Cybersecurity Entrepreneurship Award (high school)', by: 'Cyber Guards Hackathon 2025', note: 'AirShield' },
  { year: '2025', title: 'Research recognition', by: 'Derasat Ghabgah 2025', photo: 'derasat' },
  { year: '2025', title: 'PJPT + PWPA certifications', by: 'TCM Security' },
  { year: '2024', title: 'Flagyard CTF at Black Hat MEA (Guinness record, largest CTF)', by: 'Riyadh', note: 'Youngest participants there; found a couple of flags' },
]

// Faris's own memories of the laptop.
export const memories = {
  jailbreak: 'I played a LOT of Roblox on this laptop. Jailbreak, to be specific.',
  broke:
    'My family used to say I was the one who destroyed this laptop. I was the one trying to fix it.',
  fortnite: 'One day I tried to install Fortnite on it. It was super glitchy.',
}

export const aboutText = `About Me.txt
============

${profile.name}
${profile.headline}
${profile.location}

This was my first laptop: a Sony VAIO, around 2012.
${memories.broke}

In 2021 I started building: on 28 April I posted my first web page, a
recreation from a YouTube tutorial, and I kept making more until December.

I still break things. Now it's on purpose, with permission, and they get fixed.

Today
-----
Product Security & AI Engineer at DOO: building the DOO Security Control
Plane (a central platform with a built-in WAF) and Bahraini-dialect AI voice
agents (STT, TTS and LLM).

Bug bounty
----------
15+ High and Critical vulnerabilities across local and international targets.
A selection is in the "Bug Bounty Reports" folder on the desktop.

Certifications: PJPT, PWPA (TCM Security)
Education: Cybersecurity diploma, Nasser Centre for Science and Technology (NCST)
           ICT student, Bahrain Polytechnic

LinkedIn:  ${profile.linkedin}
GitHub:    ${profile.github}
Instagram: @_9_f_a
`
