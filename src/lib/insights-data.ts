import { InsightArticle } from "./types";

export const INSIGHT_CATEGORIES = [
  "All",
  "AI & Technology",
  "Student Development",
  "Problem Solving & Innovation",
  "HR & Workplace",
  "Projects & Events",
] as const;

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "engineering-responsible-ai-coaching-systems",
    title: "Engineering Responsible AI Systems for Personalised Student Coaching",
    summary:
      "How cognitive task modeling, adaptive feedback loops, and guardrails combine to transform raw LLM capabilities into pedagogical instruments.",
    category: "AI & Technology",
    author: "Vidhwan Labs Research Team",
    role: "AI Architecture Group",
    publishedDate: "November 18, 2024",
    readTime: "6 min read",
    featured: true,
    content: [
      "The promise of artificial intelligence in education has often been undermined by generic chatbot experiences that provide immediate answers without stimulating deep critical thinking. At Vidhwan Labs, our exploration focuses on shifting the paradigm from 'answering engines' to 'cognitive coaches'.",
      "True learning occurs in the struggle between a learner's current mental model and a challenging problem statement. When an AI tool immediately generates a solution, it short-circuits this cognitive friction. An intelligent coaching system must instead diagnose misconceptions, provide scaffolded hints, and encourage the learner to synthesize their own understanding.",
      "In our experimental Multi-Purpose AI Coaching Platform, we structured a multi-agent feedback pipeline. Instead of a single generative prompt, the system separates reasoning into three distinct phases: Diagnosis, Scaffolded Questioning, and Metacognitive Reflection.",
      "The result is a learning interface where students practice Data Structures, Aptitude, or System Design not by consuming static explanations, but by participating in an active, guided dialogue that adapts in real-time to their demonstrated mastery."
    ],
    keyTakeaways: [
      "Direct answers short-circuit learning; cognitive coaching requires structured friction and scaffolded hints.",
      "Multi-agent feedback architectures allow separating diagnostic evaluation from empathetic learner guidance.",
      "Pilot observations with 30+ students demonstrate increased problem-solving retention when feedback focuses on methodology over syntax."
    ],
  },
  {
    slug: "closing-the-engineering-employability-chasm",
    title: "Bridging the Chasm Between Degree Curricula and Real-World Technical Readiness",
    summary:
      "Why theoretical academic syllabi require reinforcement through practical problem-solving, project-based engineering, and systematic placement preparation.",
    category: "Student Development",
    author: "Vidhwan Learning & Development",
    role: "Academic Programs Group",
    publishedDate: "November 10, 2024",
    readTime: "5 min read",
    featured: false,
    content: [
      "Every year, thousands of engineering and technical graduates transition from universities into a fast-evolving technology job market. Despite completing accredited four-year degrees, a significant proportion encounter hurdles during technical assessments and system design evaluations.",
      "The core cause is not a lack of student capability, but the structural gap between classroom examinations—which reward memorization—and modern tech evaluations, which assess algorithmic trade-offs, clean architectural abstractions, and practical debugging under pressure.",
      "Our methodology at Vidhwan Techno Solution is grounded in a four-stage progression: Learn → Apply → Build → Present. By confronting real-world problem statements, participating in structured hackathons, and undergoing rigorous peer code reviews, students cultivate true engineering intuition.",
      "When combined with targeted placement packs focusing on DSA, CS fundamentals, and technical interview simulations, learners develop the poise and competence demanded by industry-leading engineering teams."
    ],
    keyTakeaways: [
      "Academic syllabi often prioritize theory over algorithmic trade-offs and real-world system debugging.",
      "The 4-stage model (Learn → Apply → Build → Present) builds genuine engineering confidence.",
      "Targeted placement practice must integrate coding, communication, and technical interview simulations."
    ],
  },
  {
    slug: "design-thinking-as-catalyst-for-sustainable-innovation",
    title: "Design Thinking as a Pragmatic Catalyst for Technology Innovation",
    summary:
      "Demystifying innovation: How structured empathy, problem reframing, and rapid prototyping prevent companies from building solutions in search of problems.",
    category: "Problem Solving & Innovation",
    author: "Vidhwan Labs Innovation Group",
    role: "Product Strategy",
    publishedDate: "October 28, 2024",
    readTime: "7 min read",
    featured: false,
    content: [
      "Technology innovation is frequently romanticized as a lightning bolt of serendipitous inspiration. In reality, the most impactful software and digital systems emerge from disciplined, systematic processes of observation and iteration.",
      "At Vidhwan Labs, our innovation philosophy follows five explicit steps: Identify → Understand → Experiment → Build → Improve. Design thinking provides the foundational lens for this journey.",
      "Before writing a line of code or deploying a neural network, teams must achieve visceral clarity on the user's operational bottleneck. Reframing the problem prevents teams from falling in love with a technical architecture that fails to solve the underlying human pain point.",
      "Through structured workshops and experiential bootcamps, we train aspiring technologists to embrace constraints, test low-fidelity prototypes rapidly, and refine software based on empirical user feedback."
    ],
    keyTakeaways: [
      "Innovation is a disciplined methodology, not random serendipity.",
      "The 5-stage framework (Identify → Understand → Experiment → Build → Improve) ensures customer-centricity.",
      "Rapid prototyping with real users surfaces flaws before expensive engineering commitments are made."
    ],
  },
  {
    slug: "modern-hrms-advisory-for-growing-enterprises",
    title: "Navigating HR Digital Transformation: Process First, Software Second",
    summary:
      "A strategic guide for growing SMEs and startups evaluating HRMS platforms and digitising the employee lifecycle.",
    category: "HR & Workplace",
    author: "Vidhwan HR Consulting Practice",
    role: "Advisory & Implementation",
    publishedDate: "October 15, 2024",
    readTime: "6 min read",
    featured: false,
    content: [
      "As startups and small-to-medium enterprises (SMEs) scale from 20 to 200+ team members, their initial ad-hoc spreadsheets and disparate communication channels inevitably buckle under compliance requirements, onboarding complexity, and payroll tracking.",
      "The most common mistake leadership teams make at this juncture is procuring enterprise software platforms before clarifying their internal policies and workflow definitions.",
      "Software does not fix broken processes; it merely accelerates and amplifies them. At Vidhwan Techno Solution's HR Consulting practice, our advisory approach follows four disciplined stages: Understand → Analyse → Recommend → Enable.",
      "By establishing clear recruitment workflows, transparent performance appraisal frameworks, and standardized employee documentation beforehand, organizations can select and deploy an HRMS with measurable return on investment and minimal operational disruption."
    ],
    keyTakeaways: [
      "Digitizing an undefined process leads to friction, poor adoption, and operational debt.",
      "The 4-step approach (Understand → Analyse → Recommend → Enable) establishes solid governance prior to vendor selection.",
      "A successful HRMS rollout hinges on change management, clear documentation, and employee lifecycle transparency."
    ],
  },
  {
    slug: "hackathons-and-collaborative-tech-incubators",
    title: "Collaborative Tech Incubators: Cultivating Future Innovators in Action",
    summary:
      "Insights and reflections from industry-style hackathons, intensive bootcamps, and project-based engineering sprints.",
    category: "Projects & Events",
    author: "Vidhwan Community & Events",
    role: "Ecosystem Partnerships",
    publishedDate: "September 30, 2024",
    readTime: "4 min read",
    featured: false,
    content: [
      "In an era where remote work and AI-augmented coding have become mainstream, collaborative problem-solving and rapid team synchronization are among the highest-leverage skills an engineer can master.",
      "Hackathons hosted within Vidhwan Labs are deliberately structured around industry-realistic problem statements rather than trivial toy projects. Participants are presented with messy datasets, ambiguous constraints, and real user personas.",
      "Observing multidisciplinary student teams brainstorm, pivot, decompose architectures, and pitch working prototypes within 48 hours offers compelling proof of experiential learning's power.",
      "These collaborative sprints forge resilience, hone technical presentation capabilities, and reveal the emerging talent destined to engineer tomorrow's intelligent systems."
    ],
    keyTakeaways: [
      "Industry-realistic problem statements bridge the gap between classroom theory and team engineering.",
      "Time-constrained hackathons cultivate rapid architectural decision-making and collaborative poise.",
      "Presenting technical deliverables to mentors builds critical communication skills often missed in academic curricula."
    ],
  },
];
