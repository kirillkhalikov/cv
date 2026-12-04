const data = {
  name: 'Kirill Khalikov',
  email: 'kirillkhalikov@vk.com',
  location: 'Almaty, Kazakhstan',
  headline: 'Consumer Researcher | UX/CX Research | Applied Social Science',
  interests: [
    'Consumer behaviour and customer experience',
    'Quantitative and mixed-methods research design',
    'Survey methodology and data quality',
    'Social capital and social networks',
    'Post-Soviet and Eastern European societies',
    'Digital products and service research'
  ],
  experience: [
    { dates: 'April 2026 – present', title: 'Middle Consumer Researcher', org: 'inDrive', place: 'Almaty, Kazakhstan · APAC and global markets', description: 'Consumer research for a global ride-hailing and urban mobility platform, working across APAC and other international markets in English.', bullets: ['Conduct end-to-end quantitative research, including ad-hoc studies and recurring tracking such as Brand Health Tracking.', 'Coordinate research agency work and cross-functional communication.', 'Contribute to the creation of a research data repository to increase the accessibility and value of research within the company.', 'Work on survey design, quantitative research and market intelligence.'] },
    { dates: 'December 2024 – March 2026', title: 'Middle CX Researcher', org: 'X5 Retail Group', place: 'Russia', description: 'Customer experience research for the Pyaterochka mobile application.', bullets: ['Conducted 40 quantitative and 30 qualitative studies; findings informed redesign of key customer journeys and reprioritisation of the development backlog.', 'Relaunched recurring NPS and CSAT tracking for core in-app scenarios.', 'Introduced post-analysis data weighting to improve quantitative research tooling.', 'Delivered an internal lecture on data-collection platforms, including Pathway and Fastuna.'] },
    { dates: 'April 2022 – December 2024', title: 'Junior / Middle CX Researcher', org: 'T-Bank', place: 'Moscow, Russia', description: 'Customer experience research across product and design teams at a fully digital bank.', bullets: ['Conducted 80+ quantitative studies end-to-end, from initial scoping to reporting and recommendations.', 'Reviewed research backlogs and prioritised research across three product teams and two design teams.', 'Relaunched more than eight NPS, CSI and CSAT tracking studies.', 'Owned dashboards and metric interpretation; updated Brand Health Tracking methodology and tested advertising creatives.', 'Creative testing informed campaigns with reported CTR uplift of 7–16%.', 'Applied MaxDiff analysis to subscription content research.'] }
  ],
  education: [
    { dates: '2023 – 2025', title: 'M.A. · Applied Methods of Social Market Analysis', org: 'HSE University', description: 'Master’s thesis: “The Relationship Between Non-Cognitive Skills and Social Capital Among Russians”. Unified Master’s–PhD Track Scholarship.' },
    { dates: '2019 – 2023', title: 'B.A. · Sociology', org: 'HSE University', description: 'Bachelor’s thesis: “The Influence of Social Capital on Labour Market Mobility in Modern Russia”. Third place, HSE Best Student Research Paper Competition (2023).' }
  ],
  projects: [
    { dates: '2026 – present', title: 'APAC Consumer Research', org: 'inDrive', description: 'Multi-market product and brand research across APAC and other global markets, including brand health tracking and market intelligence. Research agency coordination, survey design and development of an internal research data repository.' },
    { dates: '2024 – 2026', title: 'Pyaterochka Mobile App CX Research', org: 'X5 Retail Group', description: 'A programme of 40 quantitative and 30 qualitative studies focused on the Pyaterochka mobile app. Findings informed customer journey redesign and development backlog reprioritisation; relaunched recurring NPS and CSAT tracking.' },
    { dates: '2022 – 2024', title: 'Customer Experience Tracking', org: 'T-Bank', description: 'More than 80 quantitative studies and over eight recurring NPS, CSI and CSAT tracking programmes. Included dashboard ownership, metric interpretation, Brand Health Tracking and advertising creative testing.' },
    { dates: 'October – November 2021', title: 'Joint Kick-Sharing Study', org: 'Yandex · Qualitative Data Analyst Intern', description: 'Prepared an interview guide, conducted expert and non-expert in-depth interviews, coded transcripts and presented findings. Study outcomes informed a public communications campaign on safe scooter use.' }
  ],
  publications: [
    'Khalikov, K. (2026). “The Influence of Social Capital on Labour Market Mobility in Modern Russia.” Journal of Economic Sociology. Published 21 January 2026. DOI: 10.17323/1726-3247-2026-1-43-78.',
    'Khalikov, K. (in press). “Comparison of Two Data Collection Methods: Online Survey versus Telephone Survey.” Sociology 4M: Methodology, Methods, Mathematical Modelling, Russian Academy of Sciences.',
    'Khalikov, K. (2024). “Social Capital in Russia in 2016 and 2018.” RMES Bulletin, HSE Moscow. Published 19 November 2024. DOI: 10.19181/rlms-hse.2024.8.'
  ],
  talks: ['Khalikov, K. (2022). “Internship as a Source of Precarious Employment: An Analysis of the Social Position of Interns.” Kovalevsky Readings, Saint Petersburg State University.'],
  teaching: [
    { dates: '2023 – 2025', title: 'Course Instructor, Economic Sociology', org: 'HSE University', description: 'Taught first-year B.A. World Economy students; designed lectures and seminars and assessed coursework and examinations. Instructor rating: 4.6/5.0.' },
    { dates: '2022', title: 'Teaching Assistant, Practicum in Economic Sociology', org: 'HSE University', description: 'Supported third-year B.A. Sociology students in qualitative research design, fieldwork protocols, coding and academic report writing.' }
  ],
  methods: ['NPS / CSI / CSAT tracking', 'A/B testing', 'Regression analysis', 'Cluster analysis', 'MaxDiff', 'Conjoint analysis', 'Price Sensitivity Meter (PSM)', 'Kano model', 'Segmentation', 'First Click Test', 'In-depth interviews', 'Usability testing', 'JTBD interviews', 'Thematic coding', 'Customer journey mapping', 'Personas', 'Service blueprint'],
  tools: ['SPSS', 'Stata', 'R', 'Python (pandas, SciPy, scikit-learn)', 'SQL', 'MS Office', 'DataTile', 'QuestionPro', 'SurveyMonkey', 'ChatGPT', 'Claude'],
  languages: ['Russian — Native', 'English — C1 (IELTS 6.5)', 'German — A2 (Goethe-Institut certificate)'],
  identifiers: ['ORCID: 0000-0003-3665-6004', 'Web of Science ResearcherID: GSI-6554-2022', 'Scopus Author ID: 60549928600']
};

const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text !== undefined) node.textContent = text; return node; };
const addRows = (id, rows) => { const root = document.getElementById(id); rows.forEach(row => { const item = el('div', 'entry'); item.append(el('div', 'entry-date', row.dates)); const body = el('div', 'entry-body'); body.append(el('h3', '', row.title)); if (row.org) body.append(el('div', 'entry-subtitle', row.org)); if (row.place) body.append(el('div', 'entry-subtitle', row.place)); if (row.description) body.append(el('p', '', row.description)); if (row.bullets) { const ul = el('ul'); row.bullets.forEach(b => ul.append(el('li', '', b))); body.append(ul); } item.append(body); root.append(item); }); };
const addList = (id, values, ordered=false) => { const root = document.getElementById(id); values.forEach(value => root.append(el('div', '', value))); };

document.title = `CV | ${data.name}`;
const basics = document.getElementById('basics');
[['Name', data.name], ['Email', data.email], ['Location', data.location], ['Profile', data.headline], ['ORCID', data.identifiers[0].replace('ORCID: ', '')]].forEach(([label, value]) => { basics.append(el('dt', '', label), el('dd', '', value)); });
addList('interests', data.interests);
addRows('experience', data.experience);
addRows('education', data.education);
addRows('projects', data.projects);
const skills = document.getElementById('skills');
[['Research methods', data.methods], ['Software and tools', data.tools]].forEach(([label, values]) => { const row = el('div', 'skills-grid'); row.append(el('div', 'skill-label', label)); row.append(el('div', '', values.join(' · '))); skills.append(row); });
const addOrdered = (id, values) => { const root = document.getElementById(id); values.forEach(value => root.append(el('li', '', value))); };
addOrdered('publications', data.publications);
addOrdered('talks', data.talks);
addRows('teaching', data.teaching);
addList('languages', data.languages);
addList('identifiers', data.identifiers);
document.getElementById('printBtn').addEventListener('click', () => window.print());
