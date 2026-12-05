import { useScrollReveal } from '../utils/useScrollReveal';
import {
  Hero,
  Section,
  StatCard,
  ResearchCard,
  ProjectCard,
  SkillGroup,
  ContactLinks,
  BlogCard,
} from '../components';
import { Timeline, TimelineItem } from '../components/Timeline';
import { loadBlogPosts } from '../utils/markdown';
import { Link } from 'react-router-dom';
import './Home.css';
import SpeakingPreview from '../components/SpeakingPreview';
import '../components/SpeakingPreview.css';

export default function Home() {
  useScrollReveal();
  const recentPosts = loadBlogPosts().slice(0, 3);

  return (
    <main>
      {/* ── HERO ── */}
      <Hero />
      <hr className="divider" />

      {/* ── ABOUT ── */}
      <Section id="about" label="01 · About" title="A bit about me">
        <div className="about-grid reveal">
          <div className="about-text">
            <p>
              I'm a graduate student at{' '}
              <strong>Syracuse University's School of Information Studies</strong>,
              pursuing an MS in Applied Human-Centered AI. My work sits at the
              intersection of{' '}
              <strong>Natural Language Processing, cultural bias in AI, and responsible AI/technology use</strong>.
            </p>
            <p>
              Before grad school, I earned my BS in Computer Science from{' '}
              <strong>York University's Lassonde School of Engineering</strong> in Toronto, Ontario, Canada and worked as a{' '}
              <strong>Technical Analyst Intern at Deloitte</strong>, where I
              supported Fortune 100 companies in the Technology, Media, and Telecommunications (TMT) sector with SR&ED claims
              for AI, ML, 5G, Blockchain, Quantum Encryption and IoT technologies.
            </p>
            <p>
              I've since led a <strong>$3.25M general contractor project</strong>,
              taught programming to the next generation of developers, built
              internal automation tools, and now conduct research on{' '}
              <strong>LLM cultural biases</strong> and{' '}
              <strong>AI companionship</strong> under Dr. Joshua Introne
              and Dr. Jaime Banks.
            </p>
          </div>
          <div className="stats-grid">
            <StatCard number="2" label={'Active Research\nAssistantships'} />
            <StatCard number="$3.25M" label={'Largest Project\nManaged'} />
            <StatCard number="70%" label={'Turnaround Time\nReduction (Automation)'} />
            <StatCard number="90%" label={'LLM API Cost\nReduction (TutorBot)'} />
          </div>
        </div>
      </Section>

      {/* ── EXPERIENCE ── */}
      <Section
        id="experience"
        label="02 · Experience"
        title="Where I've worked"
        description="From consulting to construction tech to education to AI research, each role has shaped how I think about building technology for real people."
      >
        <div className="reveal">
          <Timeline>
            <TimelineItem
              date="May 2026 - Present"
              role="AI Operations · Enterprise Data & AI Team"
              company="Syracuse University ITS · Syracuse, NY"
              type="Internship"
            >
              Joined the Enterprise Data & AI team under Andrew Joncas (AVP, Enterprise
              Data & AI), reporting directly to Aaron Starr. Building internal AI
              integrations and tooling that connect Syracuse's enterprise systems to{' '}
              <span className="hl">large language models for university-wide use</span>.
            </TimelineItem>

            <TimelineItem
              date="Jan 2026 - Present"
              role="Business Operations & AI Advisor"
              company="Syracuse University Blackstone Launchpad · Syracuse, NY"
              type="Part-time"
            >
              Lead weekly <span className="hl">AI Office Hours</span>, advising
              early-stage student founders on integrating Claude, ChatGPT, and agentic
              AI workflows into their ventures. Curate the weekly newsletter sent to{' '}
              <span className="hl">4,000+ subscribers</span> across alumni and student
              networks and contribute to the Launchpad Portal for alumni hiring.
            </TimelineItem>

            <TimelineItem
              date="Fall 2025 - Present"
              role="Sponsor Chair"
              company="Innovate Orange · Syracuse, NY"
              type="Volunteer"
            >
              Lead sponsor outreach and partner relationships for Syracuse University's
              student-led innovation conference, connecting{' '}
              <span className="hl">student founders with industry, alumni, and university partners</span>.
            </TimelineItem>

            <TimelineItem
              date="Apr 2024 - Aug 2025"
              role="Project Manager"
              company="Stalwart Development Group · Syracuse, NY"
              type="Full-time"
            >
              Led the company's first GC project valued at{' '}
              <span className="hl">$3.25M with 70% profitability</span>. Piloted an
              onsite facial recognition system for crew time tracking,{' '}
              <span className="hl">reducing payroll validation time by 60%</span>.
            </TimelineItem>

            <TimelineItem
              date="Nov 2023 - Apr 2024"
              role="Computer Systems Analyst"
              company="Stalwart Development Group · Syracuse, NY"
              type="Full-time"
            >
              Developed cybersecurity protocols and onboarding/offboarding systems.
              Built a <span className="hl">Python automation tool</span> for
              state-sponsored submittals,{' '}
              <span className="hl">cutting turnaround time by 70%</span>.
            </TimelineItem>

            <TimelineItem
              date="Aug 2023 - Aug 2024"
              role="Technical Consultant"
              company="Engineva Research Solutions Inc. · Toronto, ON, Canada (Remote)"
              type="Freelance"
            >
              Constructed comprehensive technical reports for{' '}
              <span className="hl">SR&ED and Grant claims</span>. Assisted TMT
              companies in securing government incentives for scientific research,
              strategic projects, and technical initiatives. Fostered connections
              with external stakeholders to enhance visibility of SR&ED activities.
            </TimelineItem>

            <TimelineItem
              date="Jan 2022 - Aug 2022"
              role="Technical Analyst"
              company="Deloitte · Toronto, ON, Canada"
              type="Internship"
            >
              Collaborated with clients on technical reports for{' '}
              <span className="hl">SR&ED claims</span> across banking, payments,
              5G/IoT, telecom, and AI/ML. Supported{' '}
              <span className="hl">Fortune 100 companies</span> in the TMT sector
              in procuring government incentives.
            </TimelineItem>

            <TimelineItem
              date="Nov 2021 - Nov 2024"
              role="Programming Instructor"
              company="Real Programming 4 Kids · Mississauga, ON, Canada"
              type="Part-time"
            >
              Taught programming to small classes of up to four students through
              building video games. Covered{' '}
              <span className="hl">
                Java, Python, C#, C++, Unity, and Visual Basic
              </span>{' '}
              across environments like IntelliJ, PyCharm, Visual Studio, and
              Eclipse. Simplified concepts like trigonometry, vectors, and OOP for
              young learners.
            </TimelineItem>
          </Timeline>
        </div>
      </Section>

      {/* ── RESEARCH & TEACHING ── */}
      <Section
        id="research"
        label="03 · Research & Teaching"
        title="What I'm investigating & teaching"
        description="My research explores bias and cultural framing in AI systems. As a graduate teaching assistant, I mentor undergraduates in hands-on AI research."
      >
        <div className="research-grid reveal">
          <ResearchCard
            advisor="Research Assistant · Dr. Joshua Introne · C4 Lab"
            title="Cultural Bias & Framing Effects in LLM Outputs"
          >
            Benchmarking Western LLMs (GPT, Claude) against Eastern models (Qwen,
            DeepSeek) for text classification accuracy using the CAMEL corpus.
            Investigating how cultural bias and framing effects in model outputs
            influence human belief formation.
          </ResearchCard>
          <ResearchCard
            advisor="Research Assistant · Dr. Jaime Banks · The LinkLab"
            title="Mind Perception, Persona Engineering & Human-AI Interaction"
          >
            Joined Dr. Banks's LinkLab investigating mind perception in AI
            companionship. Leading the infrastructure prong: designing and
            building a cloud based multi-tenant system for concurrent LLM-based
            personas of deceased loved ones ("relics"), with focus on persona
            coherence, drift resistance, and secure delivery.
          </ResearchCard>
          <ResearchCard
            advisor="Graduate Teaching Assistant · Dr. Bei Yu · SOURCE Explore Program"
            title="InferredMe: Data-Driven Self-Reflection on AI Interactions"
          >
            Supporting a cohort of first and second year undergraduates studying
            AI interaction data and human-AI behavior. Facilitating hands-on
            research workshops, guiding students through qualitative analysis,
            research documentation, and presentation development.
          </ResearchCard>
          <ResearchCard
            advisor="Position Paper · IST 675 · Dr. Jaime Banks (May 2026)"
            title="The Dominant Mechanism for AI-Associated Psychosis is Sycophancy, Not Hallucination"
            link={`${import.meta.env.BASE_URL}papers/ai-psychosis-sycophancy-2026.pdf`}
          >
            Co-authored with Jonah Komosinski and Ben Euto. Argues that
            sycophantic validation, not factual fabrication, is the primary
            mechanism behind AI-induced psychosis. Develops a four-mechanism
            taxonomy and integrates speech act theory, the Computers Are Social
            Actors paradigm, and structuration theory to specify how human-AI
            feedback loops produce delusional spiraling.
          </ResearchCard>
        </div>
      </Section>

      {/* ── PROJECTS ── */}
      <Section
        id="projects"
        label="04 · Projects"
        title="Things I've built"
        description="Applied work spanning NLP pipelines, predictive modeling, and human-centered AI tooling."
      >
        <div className="project-grid reveal">
          <ProjectCard
            tag="NLP · API Engineering"
            title="TutorBot: Automated Writing Evaluation"
            description="A 4-stage NLP pipeline for text classification and evaluation. Processes ChatGPT conversation logs through heuristic filtering, LLM-based confirmation, and multi-label scoring. Reduced LLM API costs by 90% through hybrid rule-based and neural approaches."
            techStack={['Python', 'Claude API', 'NLP', 'Prompt Engineering']}
            link="https://github.com/ShahaanK/writing-improvement-ui"
          />
          <ProjectCard
            tag="ML · Data Science"
            title="Residential Energy Demand Forecasting (Fall 2025)"
            description="Designed a linear regression model with interaction terms to predict hourly electricity consumption across 250 stratified South Carolina households from 5,050+ source files containing 3.7M+ records."
            techStack={['R', 'Linear Regression', 'Feature Engineering', 'Data Wrangling']}
            link="https://github.com/ShahaanK/SU-MAHCAI-IST-687-Intro-Data-Science/tree/main/Final%20Project"
          />
          <ProjectCard
            tag="Applied Policy · Bayesian Modeling"
            title="Data Centers, AI, and the Grid (Spring 2026)"
            description="Solo report for IST 686 (Prof. Dilmore, April 2026). A 48-state panel from 2014–2024 using two-way fixed-effects regression plus Bayesian model comparison. Finds that both popular framings of AI's grid impact are wrong: regional concentration is the real story, Virginia is a structural break, and the rate impact is forward-looking. Prepared for community leaders advising rural communities considering data center siting."
            techStack={['R', 'Panel Regression', 'Bayesian Modeling', 'Policy Analysis']}
            links={[
              { url: `${import.meta.env.BASE_URL}papers/data-centers-ai-grid-2026.pdf`, label: 'Report ↗' },
              { url: `${import.meta.env.BASE_URL}papers/data-centers-ai-grid-presentation-2026.pdf`, label: 'Slides ↗' },
              { url: `${import.meta.env.BASE_URL}papers/data-centers-ai-grid-poster-2026.pdf`, label: 'Poster ↗' },
            ]}
          />
        </div>
      </Section>

      {/* ── BLOG ── */}
      <Section
        id="blog"
        label="05 · Blog"
        title="Latest writing"
        description="Research reviews, AI industry commentary, and reflections on being a student, researcher, and builder."
      >
        <div className="blog-preview-grid reveal">
          {recentPosts.map((post) => (
            <BlogCard
              key={post.slug}
              slug={post.slug}
              title={post.title}
              date={post.date}
              tags={post.tags}
              excerpt={post.excerpt}
            />
          ))}
        </div>
        <div className="blog-preview-cta reveal">
          <Link to="/blog" className="btn btn-ghost">View All Posts →</Link>
        </div>
      </Section>

      {/* ── SPEAKING ── */}
      <Section
        id="speaking"
        label="06 · Speaking"
        title="Recent talks"
        description="Conference demos, classroom presentations, and workshops on AI literacy and responsible AI."
      >
        <div className="speaking-preview-grid reveal">
          <SpeakingPreview
            event="Syracuse Career Conference 2026"
            title="Decode Your AI Habits: Building Critical AI Skills for Your Career"
            date="March 26, 2026"
            tags={['AI Literacy', 'Human-Centered AI', 'Demo']}
          />
          <SpeakingPreview
            event="Syracuse University · In-Class"
            title="Anthropic & Claude: What Makes It Different"
            date="Spring 2026"
            tags={['AI Safety', 'LLMs', 'Presentation']}
          />
        </div>
        <div className="speaking-preview-cta reveal">
          <Link to="/speaking" className="btn btn-ghost">
            All talks →
          </Link>
        </div>
      </Section>

      {/* ── SKILLS ── */}
      <Section id="skills" label="07 · Toolkit" title="What I work with">
        <div className="skills-grid reveal">
          <SkillGroup
            title="Programming & Infrastructure"
            skills={[
              'Python', 'Java', 'R', 'TypeScript', 'React', 'SQL',
              'PostgreSQL', 'Docker', 'AWS', 'Azure', 'GitHub',
              'HPC / HTCondor', 'Bash / Shell', 'Unix / Linux',
            ]}
          />
          <SkillGroup
            title="AI / ML Frameworks"
            skills={[
              'TensorFlow', 'PyTorch', 'Scikit-learn', 'Hugging Face',
              'LangChain', 'NLP', 'Deep Learning', 'Prompt Engineering',
              'spaCy', 'NLTK', 'vLLM', 'ChromaDB', 'Claude Code', 'MCP',
            ]}
          />
        </div>
      </Section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section">
        <div className="reveal">
          <div className="section-label">08 · Connect</div>
          <h2 className="section-title">Let's talk</h2>
          <p className="section-desc">
            I'm always interested in research collaborations, AI development roles,
            and conversations about building technology that works for everyone.
          </p>
          <ContactLinks />
        </div>
      </section>
    </main>
  );
}
