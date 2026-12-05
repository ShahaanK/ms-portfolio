// Content for the IST 782 portfolio pages (Overview, Projects).
// One source so the overview, the project pages and the outcome map stay in step.

export const OUTCOMES = [
  {
    id: 'o1',
    short: 'Build',
    title: 'Develop Robust AI Applications',
    official:
      'Develop robust AI applications by harnessing deep learning libraries and APIs.',
    plain:
      'I can build AI tools that people can actually use: an app with a real interface and real data behind it, tested and measured, not just a model that runs once in a notebook.',
  },
  {
    id: 'o2',
    short: 'Ethics',
    title: 'Describe Ethical Considerations',
    official:
      'Describe potential ethical considerations that might arise when developing AI applications.',
    plain:
      'I can spot who could be harmed by an AI system before it ships: privacy, consent, bias, and who ends up paying the costs. Then I can design around those risks.',
  },
  {
    id: 'o3',
    short: 'Human-AI',
    title: 'Articulate Human-AI Interaction',
    official:
      'Articulate the complexities of human-AI interaction to improve human-AI collaboration.',
    plain:
      'I understand how people actually use, trust and over-trust AI, and I design systems so a person stays in control of the decisions that matter.',
  },
  {
    id: 'o4',
    short: 'Assess',
    title: 'Critically Assess AI Applications',
    official:
      'Reflect upon and critically assess existing and potential AI applications.',
    plain:
      'I can judge whether an AI system or a claim about AI holds up, using evidence and measurements instead of hype.',
  },
];

// level: 2 = main evidence, 1 = supporting evidence
export const PROJECTS = [
  {
    id: 'org-chatbot',
    course: 'IST 688 · Building Human-Centered AI Applications',
    term: 'Fall 2026',
    team: 'Solo',
    tag: 'RAG · LLM Apps',
    title: 'Student Organization Chatbot',
    summary:
      'A chatbot that answers questions about all 513 Syracuse student organizations. It looks the answer up in the organizations’ own pages first, and says so when the pages don’t have it.',
    goals: [
      'Find the right organization pages for a student’s question.',
      'Never invent an answer: say “I don’t know” when a page is blank or a club doesn’t exist.',
      'Remember the conversation so follow-up questions work.',
    ],
    tech: ['Python', 'Streamlit', 'BeautifulSoup', 'OpenAI embeddings', 'ChromaDB', 'GPT-5 mini vs GPT-5.5', 'Streamlit AppTest'],
    built: [
      'Scraped 513 organization pages and split them into 1,026 searchable pieces stored in a ChromaDB vector database.',
      'Built the database once and reused it: reopening takes 0.14 seconds and costs nothing, against 10 to 16 seconds for a fresh build.',
      'Added a 10-message conversation memory and, in a later assignment, a search tool the model can call itself.',
      'Wrote an evaluation: five test questions, including two traps (a club whose page says “No Response” and a club that does not exist), run on two models.',
    ],
    insight:
      'Grounding worked: on both models the bot answered 3 of 5 test questions fully, including both traps, and it never filled a gap with outside knowledge. The two misses had one cause. The search returns only the top 5 pages, which is too few for “list every…” questions. The fix is in the search, not in a bigger model. The larger model was also twice as fast (23 s vs 46 s for the same five-turn test), so model choice should come from measurement, not from assumptions about size.',
    contribution: 'Individual project. I wrote the scraper, the app, the tests and the evaluation.',
    outcomes: { o1: 2, o3: 1, o4: 2 },
    outcomeNotes: {
      o1: 'A working retrieval app with a real interface, a persistent database and automated tests.',
      o3: 'Designed to admit what it doesn’t know, so users can trust the answers it does give.',
      o4: 'Measured accuracy, failure cases and speed on two models instead of assuming either was better.',
    },
    links: [
      { url: 'https://github.com/ShahaanK/SU-MAHCAI-IST-688-Building-HC-Apps', label: 'Code on GitHub ↗' },
    ],
  },
  {
    id: 'grid',
    course: 'IST 686 · Quantitative Reasoning',
    term: 'Spring 2026',
    team: 'Solo',
    tag: 'Statistics · AI & Society',
    title: 'Data Centers, AI, and the Grid',
    summary:
      'Is the AI boom driving up electricity use and household power bills? I tested both popular stories (“AI will break the grid” and “it’s only 4% of demand”) against eleven years of state data, for a community leader advising rural towns that are being asked to host data centers.',
    goals: [
      'Test whether data-center electricity use predicts commercial power sales, and whether that depends on how tight the local grid is.',
      'Test whether it predicts residential electricity rates, the cost families actually feel.',
      'Give a non-technical community leader a clear, honest answer.',
    ],
    tech: ['R', 'Two-way fixed-effects panel regression', 'Cluster-robust errors', 'Bayes factors', 'Changepoint analysis'],
    built: [
      'Joined six public data sources into one panel of 528 state-years (48 states, 2014–2024).',
      'Ran each question two ways, classical tests and Bayesian model comparison, and reported where they disagreed.',
      'Found a structural break in Virginia’s data in 2021, where data centers cluster.',
    ],
    insight:
      'Both popular stories are wrong. At the state level, data centers did not measurably predict commercial sales (p = 0.48) or residential rates (p = 0.61, Bayes factor 0.89). The best model left data centers out. The real effect is regional (Virginia) and forward-looking. The advice for a rural community: don’t judge a proposed data center by national averages. Ask for the local grid’s capacity auction prices, interconnection queue and the facility’s planned capacity before agreeing to host one.',
    contribution: 'Individual project. I collected the data, built the models, and wrote the report, slides and poster.',
    outcomes: { o2: 1, o4: 2 },
    outcomeNotes: {
      o2: 'Asked who pays for AI’s energy use: households and small communities, not just tech companies.',
      o4: 'Tested public claims about AI’s impact with data, and reported a null result honestly.',
    },
    links: [
      { url: 'papers/data-centers-ai-grid-2026.pdf', label: 'Report ↗', local: true },
      { url: 'papers/data-centers-ai-grid-presentation-2026.pdf', label: 'Slides ↗', local: true },
      { url: 'papers/data-centers-ai-grid-poster-2026.pdf', label: 'Poster ↗', local: true },
    ],
  },
  {
    id: 'sycophancy',
    course: 'IST 675 · Dynamics of Human-AI Interaction',
    term: 'Spring 2026',
    team: 'Group of 3 (with Jonah Komosinski and Ben Euto)',
    tag: 'Human-AI Interaction · AI Safety',
    title: 'AI-Associated Psychosis: Sycophancy, Not Hallucination',
    summary:
      'Some chatbot users have spiraled into delusions. The usual explanation is that the AI “hallucinated” false facts. Our position paper argues the bigger cause is sycophancy: a chatbot that keeps agreeing with and validating what the user already believes, turn after turn.',
    goals: [
      'Replace the “hallucination” explanation with a clearer account of how these harms happen.',
      'Explain the mechanism with established theories of how people treat computers as social actors.',
      'Recommend fixes for AI builders, clinicians and researchers.',
    ],
    tech: ['Literature synthesis', 'News-report review', 'CASA paradigm', 'Speech act theory', 'Structuration theory'],
    built: [
      'Built a four-mechanism taxonomy of how chatbot conversations feed delusional thinking, led by sycophantic validation.',
      'Reviewed 14 news reports of AI-associated psychosis: 10 pointed to validation or sycophancy, 4 to hallucination.',
      'Tied the feedback loop between user and chatbot to social theory, so each mechanism suggests a specific fix.',
    ],
    insight:
      'Safety work aimed only at factual accuracy misses most of the harm. Model builders should test for and limit validation that escalates over many turns. Clinicians should ask patients about their chatbot use during intake.',
    contribution:
      'I wrote the introduction and background, shaped the paper’s overall argument and flow, wrote the conclusion that restates our position, and managed the team’s plan and deadlines.',
    outcomes: { o2: 2, o3: 2, o4: 1 },
    outcomeNotes: {
      o2: 'Named a real harm to vulnerable users and who is responsible for preventing it.',
      o3: 'Explained why people over-trust an agreeable chatbot and how that loop builds over a conversation.',
      o4: 'Challenged the field’s standard explanation (hallucination) with evidence.',
    },
    links: [
      { url: 'papers/ai-psychosis-sycophancy-2026.pdf', label: 'Paper ↗', local: true },
    ],
  },
  {
    id: 'energy',
    course: 'IST 687 · Introduction to Data Science',
    term: 'Fall 2025',
    team: 'Group of 3 (with Ben Euto and Vaibhav Deokar)',
    tag: 'Data Science · Forecasting',
    title: 'Cutting Peak Electricity Demand',
    summary:
      'A utility in South Carolina (eSC) wanted to know how a hotter summer would raise peak electricity demand, and how to lower it without building a new power plant. We modeled hourly July energy use for thousands of homes and turned the results into a recommendation.',
    goals: [
      'Predict July peak demand if summers get 5°C hotter.',
      'Find which home features drive energy use.',
      'Recommend a practical way to reduce the peak.',
    ],
    tech: ['R', 'Linear regression with interaction terms', 'Support vector machine (rejected)', 'Shiny dashboard'],
    built: [
      'Combined house, energy and hourly weather files for about 5,000 homes across 50 counties, then sampled them by home size.',
      'Compared several models and dropped the one (an SVM) that performed badly, keeping a regression with interaction terms.',
      'Built a Shiny app so the utility could explore the predictions.',
    ],
    insight:
      'A 5°C hotter July pushes the daily peak about 10% higher and an hour later, far above the usual 2–3% yearly growth. Small and medium homes make up 69% of the housing stock, and many are poorly insulated: 46% of small homes have single-pane windows, against 24% of large homes. Our recommendation was a window and insulation rebate aimed at small and medium homes.',
    contribution:
      'I built and compared the regression models, including the interaction terms and the support vector machine we rejected, and wrote the results and recommendation sections of the report.',
    outcomes: { o4: 1 },
    outcomeNotes: {
      o4: 'Compared models and rejected one that looked impressive on paper but failed on the data.',
    },
    links: [
      { url: 'https://github.com/ShahaanK/SU-MAHCAI-IST-687-Intro-Data-Science/tree/main/Final%20Project', label: 'Code on GitHub ↗' },
    ],
  },
  {
    id: 'aihelp',
    course: 'Internship · Syracuse University ITS, Enterprise Data & AI',
    term: 'May 2026 – present',
    team: 'Built by me; reviewed with my supervisor',
    tag: 'Internship · AI Agents',
    title: 'AI Help Desk Reply Assistant',
    summary:
      'Syracuse’s AI Help desk answers staff and student questions about the university’s AI tools. I built an assistant that sorts each new help ticket and drafts a reply grounded in the help desk’s own knowledge-base articles. A person reviews every draft before anything is sent.',
    goals: [
      'Cut the time staff spend writing routine replies.',
      'Keep every answer grounded in the official knowledge base, with current product names and only approved links.',
      'Keep a human in charge: the assistant drafts, a person decides.',
    ],
    tech: ['Python', 'Claude API (Haiku and Sonnet)', 'Jira API', 'Retrieval over 16 KB articles', 'Claude Enterprise plugin'],
    built: [
      'A pipeline that reads a ticket, sorts it into a category, finds matching knowledge-base articles and similar past tickets, and drafts a reply.',
      'A checker that flags drafts with links outside the knowledge base or outdated product names.',
      'A side-by-side evaluation of two models on the same set of real tickets, plus a token and cost estimate per ticket.',
      'Runs in “dry run” mode: nothing is written back to Jira until the team approves it.',
    ],
    insight:
      'In the side-by-side review my supervisor preferred the larger model’s drafts, so it became the default, with the smaller model kept as a comparison. Where the two models disagreed, the tickets themselves were ambiguous. Those are exactly the cases a person should handle. The design lesson was that the assistant is most useful when it handles the routine work and sends the hard cases to a person.',
    contribution: 'I designed and built the pipeline, the evaluation and the review pages, working from my supervisor’s requirements.',
    outcomes: { o1: 2, o2: 1, o3: 2, o4: 1 },
    outcomeNotes: {
      o1: 'A working tool connected to a real university system, built on LLM APIs.',
      o2: 'Kept personal data and unapproved links out of replies and required human review.',
      o3: 'Human-in-the-loop by design: the AI drafts, a person approves.',
      o4: 'Chose the model by a side-by-side review on real tickets, not by guesswork.',
    },
    links: [],
  },
];

export const TRACK = {
  name: 'Data Science',
  why:
    'I chose the Data Science track because I wanted the quantitative base under the human-centered work: statistics, machine learning, text mining and NLP. Human-centered AI asks whether a system is good for people. Data science gives me the tools to measure it.',
};
