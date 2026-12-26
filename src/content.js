// All page text lives here so it can be edited without touching the layout.
// Brand name, contact email and copy are placeholders: replace before going live.

// Bangla text is in content.bn.js: keep the same exports, keys and order in both files.

// Menu labels, headings, buttons and page metadata.
export const ui = {
  locale: 'en',
  pageTitle: 'ADAPT | AI-Driven Automation & Productivity Training',
  pageDescription: 'Practical AI training and workflow design for experienced professionals who are new to AI.',
  skip: 'Skip to content',
  motionLabels: { pause: 'Pause animations', play: 'Play animations' },
  menu: 'Menu',
  close: 'Close',
  language: 'Language',
  talk: 'Talk to us',
  bookCall: 'Book a discovery call',
  seeHow: 'See how it works',
  nav: [
    ['what', 'What we do'],
    ['how', 'How we work'],
    ['teams', 'Use cases'],
    ['safe', 'Safe use'],
    ['packages', 'Packages'],
    ['about', 'About us'],
    ['faq', 'FAQ'],
  ],
  basicsNav: 'What is AI?',
  basicsLink: 'New to AI? Read our 5-minute plain-English guide',
  sections: {
    problem: { eyebrow: 'The problem' },
    what: {
      eyebrow: 'What we do',
      title: 'We don’t just teach ChatGPT. We change how the work gets done.',
      intro: 'Engineers who understand both the tools and the people using them. Three parts, always together:',
    },
    how: {
      eyebrow: 'How we work',
      title: 'A simple, repeatable method',
      intro: 'Every engagement follows the same seven steps, starting with the work, not the tool.',
    },
    teams: {
      eyebrow: 'Use cases',
      title: 'Built around each team’s real work',
      intro: 'Every department practises on its own documents, reports and emails. Pick a team:',
    },
    skills: {
      eyebrow: 'Skills we teach',
      title: 'Better prompts, better results',
      intro: 'One easy formula, used in every session.',
    },
    automation: {
      eyebrow: 'Automation',
      title: 'From a saved prompt to a workflow that runs itself',
      intro: 'We move teams up one level at a time, and only when the level below works. The more sensitive the data, the more the work stays in your own tools.',
    },
    safe: {
      eyebrow: 'Safe use',
      title: 'Responsible AI is part of every session',
      intro: 'Staff learn not to rely on AI blindly, not to share confidential information, and to check everything before it goes out.',
    },
    results: { eyebrow: 'Results', title: 'We measure the work, not just the usage' },
    packages: { eyebrow: 'Packages', title: 'Start small or go company-wide' },
    about: { eyebrow: 'About us' },
    faq: { eyebrow: 'FAQ', title: 'Common questions' },
  },
  resultsIntro: (kpis) =>
    `We track ${kpis.join(', ').toLowerCase()}, before the programme, at week 8 and at day 90.`,
  programmeTitle: 'The full programme at a glance',
  programmeNote:
    'Two 90-minute sessions a week, mostly hands-on. Groups of 12–20. Short sessions for leadership.',
  departments: 'Departments',
  departmentHeading: (name) => `What ${name.toLowerCase()} teams use AI for`,
  watchOut: 'Watch out',
  promptExample: 'Prompt example',
  weakPrompt: 'Weak prompt',
  strongPrompt: 'Strong prompt',
  weakNote: 'Too vague. The AI has to guess, and guesses are where mistakes come from.',
  strongNote: 'Clear role, task, audience, format and limits. Usable on the first or second try.',
  before: 'Before',
  withAi: 'With AI',
  minutes: 'min',
  level: 'Level',
  exampleTitle: 'Example: monthly salary process.',
  exampleText:
    'AI helps build the salary sheet formulas, the automatic mistake checks and a Word mail merge for payslips, all tested on made-up rows. Each month, Excel and Word do the work on the payroll officer’s own computer. The AI never sees a real name or salary.',
  mostComplete: 'Most complete',
  toolkitTitle: 'Every client keeps the toolkit',
  teamTitle: 'Meet the team',
  teamMember: (n, total) => `Team member ${n} of ${total}`,
  ctaTitle: 'Find the two hours a week your team could get back',
  ctaText:
    'A free 30-minute discovery call. We look at one real task together and show you what an AI-assisted version could look like.',
  mailSubject: 'Discovery call',
}

export const brand = {
  name: 'ADAPT',
  fullName: 'AI-Driven Automation & Productivity Training',
  tagline: 'Practical AI for experienced teams',
  email: 'hello@example.com',
}

export const about = {
  title: 'Engineers who speak plain English',
  paragraphs: [
    'ADAPT stands for AI-Driven Automation & Productivity Training. We are a small team of engineers who build with AI every day, and we started ADAPT because we kept seeing the same thing: experienced professionals, brilliant at their work, being left behind by tools nobody had shown them how to use.',
    'We don’t believe in replacing people’s judgement. We believe in giving it more time. Our job is to find the hours lost to repetitive work, build simple, safe ways to win them back, and stay until the new habits stick.',
  ],
  values: [
    { title: 'Practical first', text: 'Every session uses real tasks from the client’s own work.' },
    { title: 'Safe by default', text: 'Data protection and checking AI output are taught from day one.' },
    { title: 'Respect for experience', text: 'Your people are the experts. AI drafts; they decide.' },
    { title: 'Measured results', text: 'We time the work before and after, and report honestly.' },
  ],
}

// Placeholder names: replace with the real team before going live.
export const team = [
  {
    name: 'Saadman Sakib',
    role: 'Consultant',
    bio: 'Software Engineer with 2+ yrs of Experience',
    focus: ['Discovery', 'Workflow design'],
  },
  {
    name: 'Sifat Ullah',
    role: 'Training lead',
    bio: 'Software Engineer with 2+ yrs of Experience',
    focus: ['Workshops', 'Prompting'],
  },
  {
    name: 'Tanveer Mahmood',
    role: 'AI engineer',
    bio: 'Teaching sessions from basic to advanced',
    focus: ['LLM', 'Training'],
  },
  {
    name: 'MD Ali Shams',
    role: 'AI Trainer',
    bio: 'Drafts the AI use policy, supports the AI Champions and tracks adoption and time saved.',
    focus: ['Safe use', 'Measurement'],
  },
]

export const hero = {
  story: {
    chapters: [
      { title: 'AI takes the first pass', text: 'Repetitive work goes into the tools your company has approved. They draft, summarise and sort.' },
      { title: 'Everything lands in order', text: 'Drafts come back organised and ready to review. Your people check every result and make the decisions.' },
      { title: 'Your team gets its time back', text: 'We time real tasks before and after, so you can see exactly what changed.' },
    ],
    nav: 'Story chapters',
    names: ['The pile-up', 'AI helps', 'In order', 'Time back'],
    scroll: 'Scroll to see it happen',
  },
  eyebrow: 'AI adoption and enablement',
  title: 'Your people know the work. We help them do it faster with AI, safely.',
  lead:
    'We train experienced, non-technical professionals to use tools like ChatGPT, Gemini and Copilot on the tasks they already do every day: reports, emails, spreadsheets and documents. They stay in control and check every result.',
  stats: [
    { value: 'Real tasks', label: 'practice on their own work, not toy examples' },
    { value: '10–15 min', label: 'first demo on a task they already dislike' },
    { value: '90 days', label: 'of follow-up so the habit sticks' },
  ],
}

export const problem = {
  title: 'Most companies have AI licences. Few people use them well.',
  points: [
    {
      title: 'Experienced, but new to AI',
      text: 'Senior staff are experts in their field. They are not sure what to ask AI, or whether to trust what it says.',
    },
    {
      title: 'Afraid of doing it wrong',
      text: 'Worries about confidential data, mistakes and looking inexperienced keep people from starting.',
    },
    {
      title: 'Generic training does not stick',
      text: '“How ChatGPT works” lectures fade within weeks. People need help with their own tasks.',
    },
  ],
}

export const pillars = [
  {
    key: 'Identify',
    text: 'We interview teams to find repetitive, time-consuming tasks where AI can genuinely help.',
  },
  {
    key: 'Implement',
    text: 'We design practical AI-assisted workflows, prompts and templates for those exact tasks.',
  },
  {
    key: 'Enable',
    text: 'We train people hands-on, on their own work, and measure the time and quality gained.',
  },
]

export const method = [
  { step: 'Discover', text: 'Understand each role and its day-to-day responsibilities.' },
  { step: 'Observe', text: 'Find the repetitive work: “I spend two hours on this every week.”' },
  { step: 'Analyse', text: 'Decide where AI can help, and where it should not.' },
  { step: 'Design', text: 'Build a reusable AI-assisted workflow, not one-off prompts.' },
  { step: 'Test', text: 'Try it on approved or made-up material and compare with the old way.' },
  { step: 'Train', text: 'Teach the workflow in short, practical sessions.' },
  { step: 'Measure', text: 'Track time saved, quality, adoption and risk.' },
]

export const programme = [
  {
    phase: 'Prepare',
    when: 'Week 0',
    items: ['Interview department heads', 'Agree a one-page AI use policy', 'Pick an AI Champion per team', 'Baseline survey'],
  },
  {
    phase: 'Foundations',
    when: 'Weeks 1–2',
    items: ['What AI is and is not', 'Safe use and data rules', 'Prompting with a simple formula'],
  },
  {
    phase: 'Core skills',
    when: 'Weeks 3–4',
    items: ['Files, voice and meeting recordings', 'Projects that remember context', 'Research and spreadsheets'],
  },
  {
    phase: 'Department labs',
    when: 'Weeks 5–6',
    items: ['Labs on each team’s real tasks', 'Shared prompt library', 'Time a “before” workflow'],
  },
  {
    phase: 'Automate',
    when: 'Week 7',
    items: ['Templates, formulas and mail merge', 'Custom assistants for repeat tasks', 'Run the new workflow for a week'],
  },
  {
    phase: 'Show results',
    when: 'Week 8',
    items: ['Each team presents before and after', 'Skills check and certificates', 'Agree the rollout plan'],
  },
  {
    phase: 'Sustain',
    when: 'Days 30–90',
    items: ['Weekly office hours', 'Champions network', 'Re-measure at 30, 60 and 90 days'],
  },
]

export const departments = [
  {
    name: 'Sales',
    tasks: ['Reply to new leads quickly', 'Follow-ups after a site visit or meeting', 'Compare options for a client', 'Practise objections by voice', 'Weekly pipeline summary'],
    watch: 'Never let AI invent prices, discounts or dates. Paste the official price list.',
  },
  {
    name: 'Marketing',
    tasks: ['Listings and posts from one fact sheet', 'Content calendars', 'Ad copy variations', 'Analyse customer feedback', 'Competitor research with sources'],
    watch: 'No fake reviews. Label concept images. Check every claim against approved facts.',
  },
  {
    name: 'Customer service',
    tasks: ['Calm replies to complaints', 'Reminder and update templates', 'Call recordings into tickets', 'FAQ assistant from approved answers'],
    watch: 'AI drafts, a person approves and sends. No promises without written approval.',
  },
  {
    name: 'Finance',
    tasks: ['Write and fix Excel formulas', 'Overdue and collections analysis', 'Budget-vs-actual commentary', 'Turn PDF reports into tables'],
    watch: 'Re-check every key number in Excel. No account numbers or IDs in prompts.',
  },
  {
    name: 'HR',
    tasks: ['Job descriptions and interview guides', 'Onboarding plans', 'Policy FAQs and announcements', 'Salary sheet formulas and checks (no real data)'],
    watch: 'People make hiring decisions, not AI. Salary and medical records never go into AI.',
  },
  {
    name: 'Legal & documents',
    tasks: ['Plain-language summaries with clause numbers', 'Compare two contract drafts', 'Document checklists', 'First drafts for lawyer review'],
    watch: 'AI is not a lawyer. A qualified person approves anything legal.',
  },
  {
    name: 'Operations',
    tasks: ['Write SOPs and checklists', 'Meeting notes into actions', 'Daily reports from voice notes', 'Compare supplier quotations'],
    watch: 'Safety, structural and design decisions stay with qualified people.',
  },
  {
    name: 'Leadership',
    tasks: ['Summarise long reports', 'Decision memos with options', 'Board and management decks', 'Market briefs with cited sources'],
    watch: 'Strategy and financials stay in the company workspace. Check the source of every figure.',
  },
]

export const craft = [
  { letter: 'C', word: 'Context', text: 'The background: who it is for and what happened.' },
  { letter: 'R', word: 'Role', text: 'Who the AI should act as.' },
  { letter: 'A', word: 'Ask', text: 'The exact task, with one clear verb.' },
  { letter: 'F', word: 'Format', text: 'Table, bullets, email, word limit.' },
  { letter: 'T', word: 'Tone', text: 'Formal, warm or simple, plus limits like “use only my facts”.' },
]

export const prompts = {
  weak: 'Write a report about our sales.',
  strong:
    'Act as an experienced sales analyst. Analyse the sales data I provide and prepare a monthly report for senior management. Sections: executive summary, performance, trends, challenges, recommendations. Use only the data I provide. Do not invent numbers. Clearly list anything missing.',
}

export const automation = [
  { level: 1, title: 'Saved prompts', text: 'Tested prompts people copy, fill in and reuse every week.' },
  { level: 2, title: 'Projects & custom assistants', text: 'A Project, Gem or custom GPT that already knows the rules, files and format.' },
  { level: 3, title: 'AI builds it, your tools run it', text: 'AI writes the formulas, templates and macros. Excel and Word do the monthly work, so sensitive data never goes to AI.' },
  { level: 4, title: 'Scheduled & connected', text: 'Timed tasks and connected apps for non-sensitive work, with IT approval.' },
]

export const safety = {
  lights: [
    { tone: 'green', label: 'Green: allowed', text: 'Public listings, approved fact sheets, general writing help, your own notes without personal data.' },
    { tone: 'amber', label: 'Amber: mask first', text: 'Client emails, internal reports, sales sheets. Replace names and numbers with tags like [CLIENT-01].' },
    { tone: 'red', label: 'Red: never paste', text: 'ID and passport numbers, bank details, passwords, salary and medical records, confidential deals.' },
  ],
  rules: [
    'AI drafts, people decide.',
    'Check every price, date, number and name against the source.',
    'Use the company workspace, not personal accounts.',
    'People make decisions about clients, tenants and staff, never AI alone.',
    'You are responsible for anything you send, even if AI wrote it.',
  ],
}

export const results = {
  note: 'Illustrative examples, not measured results. We measure real before-and-after times with every client.',
  rows: [
    { task: 'Prepare a report', before: 120, after: 45 },
    { task: 'Prepare a presentation', before: 180, after: 90 },
    { task: 'Summarise a meeting', before: 30, after: 10 },
    { task: 'Draft an email', before: 15, after: 5 },
  ],
  kpis: ['Time saved', 'Adoption', 'Quality', 'Confidence', 'Safety incidents'],
}

export const packages = [
  {
    name: 'Essentials',
    length: '4 sessions',
    for: 'A first step for one team',
    items: ['AI basics and safe use', 'Prompting on real tasks', 'Files, voice and meetings', 'Personal prompt library'],
  },
  {
    name: 'Full programme',
    length: '8 weeks + 90 days',
    for: 'Company-wide adoption',
    featured: true,
    items: ['Everything in Essentials', 'Department labs on real work', 'One measured workflow per team', 'AI Champions and follow-up'],
  },
  {
    name: 'Workflow & automation',
    length: 'Project-based',
    for: 'Teams ready to automate',
    items: ['Task discovery and scoring', 'Templates, formulas and macros', 'Custom assistants', 'Documented, owned workflows'],
  },
]

export const toolkit = [
  'AI Basics guide in plain English',
  'Prompt library by department',
  'Workflow and automation playbook',
  'One-page AI use policy draft',
  'Use-case inventory',
  'Adoption and time-saved tracker',
]

export const faqs = [
  {
    q: 'Do our people need technical skills?',
    a: 'No. The programme is built for experienced professionals who have never used AI. If you can write an email, you can learn this.',
  },
  {
    q: 'Which AI tool do you teach?',
    a: 'Whichever your company has approved: ChatGPT, Gemini, Copilot or Claude. The skills (clear prompts, checking results, protecting data) work in all of them.',
  },
  {
    q: 'Is our data safe?',
    a: 'Safe use is taught in every session. Staff learn what can be shared, what must be masked and what must never be pasted. We use made-up practice documents, not your real records.',
  },
  {
    q: 'Will people start relying on AI blindly?',
    a: 'The opposite. We teach that AI can be confidently wrong, and practise spotting its mistakes. Their experience is the safety net.',
  },
  {
    q: 'How do we know it worked?',
    a: 'We time real tasks before and after, and track adoption, quality and confidence at week 8 and day 90.',
  },
]

// The separate "What is AI?" page (/ai-basics/).
export const basics = {
  pageTitle: 'What is AI? A plain-English guide | ADAPT',
  pageDescription: 'What AI and large language models are, how they work, and what to trust them with. A short guide for non-technical people.',
  eyebrow: 'AI basics · 5-minute read',
  title: 'What is AI, and how does it work?',
  lead: 'A short guide for people who are experts in their own work but new to AI. No technical background needed.',
  ruleTitle: 'The one rule to remember',
  rule: 'AI is a fast, helpful assistant that can be confidently wrong. It drafts, you decide.',
  network: {
    // [start of a sentence, the word the AI adds]
    prompts: [['The sky is', 'blue.'], ['Happy birthday to', 'you!'], ['Please find the file', 'attached.'], ['Once upon a', 'time']],
    ask: 'Try another',
    caption: 'Your words go in on the left, pass through layers of simple calculations, and a likely next word comes out on the right.',
  },
  wordMap: {
    title: 'See it: a map of words',
    text: 'Inside the model, words with related meanings sit close together. Pick a word to see its neighbours, or drag to turn the map.',
    // The order matters: positions are in wordmap.js.
    words: ['meeting', 'report', 'email', 'manager', 'price', 'salary', 'bank', 'invoice', 'rice', 'tea', 'fish', 'bread', 'rain', 'sun', 'storm', 'cloud'],
    closest: (word, near) => `Closest to “${word}”: ${near.join(', ')}.`,
    note: 'A simplified picture with 16 words. Real models learn the positions of many thousands of pieces of text on their own, in far more than three dimensions.',
  },
  tokens: {
    title: 'Try it: cut text into tokens',
    label: 'Type anything and watch it split:',
    sample: 'Please summarise yesterday’s meeting.',
    count: (n, value) => `${n} ${value === 1 ? 'piece' : 'pieces'}`,
    note: 'A rough picture. Each AI tool cuts text in its own way.',
  },
  ai: {
    eyebrow: 'Start here',
    title: 'What is AI?',
    intro: 'Artificial Intelligence (AI) is software that does tasks that normally need human thinking, such as understanding language, recognising pictures or spotting patterns. You already use it: spam filters, map routes and face unlock are all AI.',
    layersTitle: 'How the words fit together',
    layers: [
      { name: 'Artificial intelligence', text: 'Any software that does “thinking” tasks.' },
      { name: 'Machine learning', text: 'AI that learns from examples instead of following hand-written rules. Example: a spam filter.' },
      { name: 'Generative AI', text: 'Machine learning that creates new things: text, images, audio.' },
      { name: 'Large language models (LLMs)', text: 'Generative AI that works with language. This is what powers ChatGPT.' },
    ],
  },
  llm: {
    eyebrow: 'The engine',
    title: 'What is an LLM?',
    intro: 'LLM stands for Large Language Model. Think of a car: ChatGPT is the car you drive, and the LLM is the engine inside it.',
    words: [
      { word: 'Large', text: 'It has learned from a huge amount of text: books, websites and articles. More than anyone could read in a lifetime.' },
      { word: 'Language', text: 'It works with words: reading, writing, summarising, explaining and translating.' },
      { word: 'Model', text: 'It is a mathematical picture of how words and ideas usually fit together. It is not a library of stored answers.' },
    ],
    toolsTitle: 'Popular tools built on LLMs',
    tools: ['ChatGPT (OpenAI)', 'Gemini (Google)', 'Copilot (Microsoft)', 'Claude (Anthropic)'],
  },
  how: {
    eyebrow: 'How it works',
    title: 'It predicts the next word, again and again',
    intro: 'Your phone keyboard suggests the next word as you type. An LLM does the same job, but with far more practice, and it takes your whole request into account.',
    trainTitle: 'First, it is trained (before you ever use it)',
    train: [
      { step: 'It reads', text: 'It goes through a huge amount of text, guessing the next word each time.' },
      { step: 'It adjusts', text: 'Each wrong guess changes it slightly. After billions of tries, it guesses very well.' },
      { step: 'People coach it', text: 'People rate its answers, so it learns to be helpful, polite and safer.' },
    ],
    answerTitle: 'Then, it answers you',
    answer: [
      { step: 'You ask', text: 'Your request is called a prompt.' },
      { step: 'It splits the text', text: 'Your words are cut into small pieces called tokens.' },
      { step: 'It predicts', text: 'It works out which piece is likely to come next, and adds it.' },
      { step: 'It repeats', text: 'It does this until the answer is complete, usually in seconds.' },
    ],
  },
  demo: {
    title: 'Try it: be the AI',
    text: 'Press the button to add the most likely next word.',
    start: 'Thank you for',
    // Made-up likelihoods. The first option in each step is the one added.
    steps: [
      [['your', 0.88], ['the', 0.08], ['being', 0.04]],
      [['email', 0.46], ['patience', 0.31], ['order', 0.12]],
      [['about', 0.52], ['and', 0.27], ['yesterday', 0.09]],
      [['the', 0.64], ['your', 0.18], ['our', 0.1]],
      [['meeting.', 0.41], ['invoice.', 0.33], ['delay.', 0.15]],
    ],
    options: 'Likely next words',
    next: 'Add next word',
    restart: 'Start again',
    done: 'Done. Every word was a likely guess. Nothing was looked up, so the AI does not know whether there really was a meeting.',
    note: 'Simplified, with made-up percentages. Real tools choose from many thousands of pieces, and do not always pick the top one. That is why the same question can get different answers.',
  },
  wrong: {
    title: 'Why it can sound sure and still be wrong',
    text: 'An LLM aims for an answer that sounds right, which is not the same as checking that it is right. When it fills a gap with something made up, that is called a hallucination. Some tools can search the web or read your files, which helps, but you still need to check.',
  },
  terms: {
    eyebrow: 'Key words',
    title: 'Four words you will hear a lot',
    items: [
      { word: 'Prompt', text: 'What you type or say to the AI. Clear instructions get better answers.' },
      { word: 'Token', text: 'A small piece of text. 100 English words are about 130 tokens. Usage limits and costs are often counted in tokens.' },
      { word: 'Context', text: 'Everything the AI can see in this chat: your messages, its replies and your files. It has a size limit, so very long chats can drift.' },
      { word: 'Hallucination', text: 'A confident answer that is made up. Always check facts, numbers and names.' },
    ],
  },
  trust: {
    eyebrow: 'Strengths and limits',
    title: 'What to use it for, and what to check',
    goodTitle: 'Usually good at',
    good: ['Drafting and rewriting emails and reports', 'Summarising long documents', 'Explaining things simply', 'Translating', 'Ideas, outlines and checklists', 'Writing spreadsheet formulas'],
    checkTitle: 'Always check',
    check: ['Exact calculations', 'Recent news and events', 'Facts about your company it has not been given', 'Names, dates, quotes and sources', 'Legal, medical and financial points'],
  },
  myths: {
    eyebrow: 'Myths',
    title: 'Four common misunderstandings',
    mythLabel: 'Myth',
    factLabel: 'Fact',
    show: 'What’s the truth?',
    hide: 'Hide the answer',
    items: [
      { myth: '“It thinks like a person.”', fact: 'It finds patterns in language. It has no feelings, life experience or responsibility for the result.' },
      { myth: '“It is a search engine.”', fact: 'It writes new text. It only looks things up when web search is switched on.' },
      { myth: '“It remembers everything I say.”', fact: 'A new chat usually starts fresh, unless the tool has a memory or project feature switched on.' },
      { myth: '“What I type is always private.”', fact: 'On many personal accounts, chats may be used to improve the product unless you switch that off. Never paste private information about people.' },
    ],
  },
  cta: {
    title: 'Now you know the basics. Ready to use it at work?',
    text: 'We teach teams to use AI safely on the tasks they already do every day.',
    button: 'See how we help',
  },
}
