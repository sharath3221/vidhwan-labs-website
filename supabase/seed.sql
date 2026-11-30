-- =============================================================================
-- Seed Data: supabase/seed.sql
-- Source: Vidhwan Techno Solution Website Strategy, Content & Implementation Blueprint
-- =============================================================================

-- =============================================================================
-- 1. SEED: SERVICES
-- =============================================================================
INSERT INTO public.services (title, slug, category, short_description, full_description, features, status, display_order)
VALUES
-- AI Innovation
(
    'AI for Student Development',
    'ai-student-development',
    'AI & Technology',
    'Adaptive cognitive architectures designed to assist learners in overcoming conceptual bottlenecks.',
    'Help students understand strengths, identify skill gaps and prepare for opportunities through intelligent digital experiences that model individual learning patterns and diagnose misconceptions.',
    '["Metacognitive diagnostic probing", "Conceptual error-classification algorithms", "Scaffolded hint generation without direct answer leakage", "Longitudinal retention tracking"]'::jsonb,
    'published',
    1
),
(
    'Intelligent Learning Platforms',
    'intelligent-learning-platforms',
    'AI & Technology',
    'Active, dialectical learning software that replaces passive video consumption with interactive exploration.',
    'Explore personalised and adaptive learning experiences that make learning more relevant, engaging, and challenging through dynamic difficulty adjustment and active recall loops.',
    '["Dynamic difficulty adjustment (DDA)", "Dialectical code-review simulations", "Automated edge-case scenario generators", "Interactive system-design whiteboards"]'::jsonb,
    'published',
    2
),
(
    'AI-Powered Career Preparation',
    'ai-career-preparation',
    'AI & Technology',
    'Rigorous technical placement training combining algorithmic challenges, systems theory, and simulated interviews.',
    'Build solutions to help students prepare for interviews, improve communication and develop industry-relevant capabilities with simulated technical interview environments.',
    '["DSA problem-solving with automated AST analysis", "Verbal communication cadence and clarity tracking", "Targeted resume diagnostic scoring", "Structured mock interview transcripts"]'::jsonb,
    'published',
    3
),
(
    'AI-Based Skill Assessment',
    'ai-skill-assessment',
    'AI & Technology',
    'Multi-dimensional capability scoring that evaluates reasoning methodology beyond binary pass/fail test cases.',
    'Use intelligent assessment approaches to help learners understand knowledge and areas for improvement with holistic competency radar charts.',
    '["Code complexity & modularity static analysis", "Algorithmic trade-off identification", "Holistic developer competency radar charts", "Plagiarism & synthetic-code anomaly detection"]'::jsonb,
    'published',
    4
),
(
    'AI Application Development',
    'ai-application-development',
    'AI & Technology',
    'Full-lifecycle engineering of bespoke generative and predictive AI applications for enterprise and institutions.',
    'Develop AI applications that address practical challenges across education, operations, and enterprise intelligence using robust multi-agent reasoning topologies.',
    '["Multi-agent reasoning workflows", "RAG pipeline optimization", "Deterministic latency & cost budgeting", "Custom domain knowledge evaluation harnesses"]'::jsonb,
    'published',
    5
),

-- Learning & Development
(
    'Technical Training Curricula',
    'technical-training',
    'Learning & Development',
    'Future-ready technical training in Artificial Intelligence, Machine Learning, Python, and Emerging Technologies.',
    'Equip students with emerging technology skills, practical projects, problem-solving, and design thinking through our 4-stage methodology: Learn → Apply → Build → Present.',
    '["Generative AI & LLMs", "Machine Learning & Deep Learning", "Python & AI Microservices", "Prompt Engineering & Guardrails", "Data Analytics & Predictive Modeling"]'::jsonb,
    'published',
    6
),
(
    'Thinking & Innovation Programmes',
    'thinking-innovation-programmes',
    'Learning & Development',
    'Cognitive frameworks designed to develop analytical problem-solving and inventive capability.',
    'Building skills, developing thinkers, and creating innovators through structured programs in Design Thinking, Critical Thinking, and Lateral Innovation.',
    '["Design Thinking", "Algorithmic Problem Solving", "Critical Thinking & Trade-off Analysis", "Logical & Analytical Reasoning", "Creative Innovation Drills"]'::jsonb,
    'published',
    7
),

-- HR Consulting
(
    'HR Process Consulting',
    'hr-process-consulting',
    'HR Consulting',
    'Review existing HR processes, identify operational gaps and develop structured workflows.',
    'Eliminates operational chaos, reduces administrative overhead, and establishes a scalable foundation for rapid team expansion.',
    '["HR Workflow Auditing", "Compliance Gap Analysis", "Standard Operating Procedures (SOPs)", "Operational Bottleneck Elimination"]'::jsonb,
    'published',
    8
),
(
    'HRMS Advisory & Implementation',
    'hrms-advisory',
    'HR Consulting',
    'Help organisations evaluate, select and adopt HR technology platforms based on business requirements.',
    'Vendor-neutral software comparison, RFP management, data migration auditing, and user adoption change management.',
    '["Vendor-neutral HRMS evaluation", "Feature Mapping & RFP Management", "Data Migration Governance", "User Adoption Change Management"]'::jsonb,
    'published',
    9
),
(
    'Recruitment & Talent Acquisition',
    'recruitment-talent-acquisition',
    'HR Consulting',
    'Support structured recruitment practices and talent acquisition processes.',
    'Reduces time-to-hire, elevates candidate quality, and creates consistent, bias-minimized hiring experiences.',
    '["Competency-based Job Descriptions", "Technical Screening Rubrics", "Candidate Sourcing Strategy", "Structured Interview Loops"]'::jsonb,
    'published',
    10
),
(
    'Employee Lifecycle Management',
    'employee-lifecycle-management',
    'HR Consulting',
    'Improve onboarding, documentation, employee records, transfers and separation processes.',
    'Boosts 90-day new hire retention, safeguards company intellectual property, and maintains employer brand equity.',
    '["Seamless Onboarding Journeys", "Role Transition Protocols", "Retention Frameworks", "Structured Exit & IP Safeguarding"]'::jsonb,
    'published',
    11
),
(
    'Payroll & Operations Advisory',
    'payroll-operations-advisory',
    'HR Consulting',
    'Review payroll processes, HR administration and operational coordination.',
    'Guarantees statutory compliance, eliminates payroll calculation errors, and establishes employee trust.',
    '["Salary Structure Design", "Statutory Compliance Audits", "Leave Ledger Governance", "Benefits Administration"]'::jsonb,
    'published',
    12
),
(
    'HR Policies & Documentation',
    'hr-policies-documentation',
    'HR Consulting',
    'Assist with HR policies, employee handbooks, SOPs and process documentation.',
    'Protects the organization legally, provides clear behavioral standards, and fosters a respectful workplace culture.',
    '["Employee Handbooks", "POSH Compliance Frameworks", "Remote-Work Policies", "Code of Conduct & Confidentiality"]'::jsonb,
    'published',
    13
),
(
    'Performance & Employee Engagement',
    'performance-employee-engagement',
    'HR Consulting',
    'Support performance management frameworks and employee engagement initiatives.',
    'Aligns individual daily contributions with executive strategy, elevates employee motivation, and identifies high-potential leadership.',
    '["OKR & KPI Architecture", "Continuous Feedback Rhythms", "360-Degree Appraisals", "Recognition & Culture Programs"]'::jsonb,
    'published',
    14
);

-- =============================================================================
-- 2. SEED: PRODUCTS (VIDHWAN LABS)
-- =============================================================================
INSERT INTO public.products (
    product_name, slug, tagline, description, problem_addressed, target_audience, features, product_status, is_featured
) VALUES (
    'Multi-Purpose AI Coaching Platform',
    'multi-purpose-ai-coaching-platform',
    'One Intelligent Coaching Platform. Multiple Learning Journeys.',
    'An intelligent, multi-track cognitive coaching system built to help learners diagnose skill gaps, practice with scaffolded real-time hints, and track measurable growth across specialized learning journeys.',
    'Traditional e-learning provides passive video watching or immediate answers, short-circuiting cognitive friction and deep concept retention.',
    'Engineering undergraduates preparing for placements, secondary school students, and working professionals seeking English fluency.',
    '[
        {"track": "Placement Preparation", "status": "piloted", "details": "Aptitude, Coding DSA, CS fundamentals, mock interviews, and resume reviews. Piloted with 30+ students."},
        {"track": "School Revision", "status": "proof_pack", "details": "Topic-based quizzes, step-by-step AI concept explanations, and revision planning."},
        {"track": "Adult Skills & English", "status": "proof_pack", "details": "Conversational role-play, pronunciation guidance, and short micro-sessions. Small pilot."}
    ]'::jsonb,
    'in_development',
    true
);

-- =============================================================================
-- 3. SEED: CHATBOT KNOWLEDGE BASE (APPROVED COMPANY BLUEPRINT)
-- =============================================================================
INSERT INTO public.chatbot_knowledge (title, content, category, source_type, source_reference, keywords)
VALUES
(
    'About Vidhwan Techno Solution & Vidhwan Labs',
    'Vidhwan Techno Solution is an innovation-driven parent company established in 2022 by women entrepreneurs. Its core positioning is: "We build intelligent technology, empower future-ready minds and help organisations grow through people and innovation." Vidhwan Labs is the dedicated technology innovation brand under Vidhwan Techno Solution, with the tagline "Think. Experiment. Innovate." and endorsement "An innovation brand of Vidhwan Techno Solution."',
    'Company Information',
    'blueprint',
    'Page 1-3',
    ARRAY['about', 'vidhwan techno solution', 'vidhwan labs', 'tagline', 'parent company', 'established 2022', 'women entrepreneurs']
),
(
    'Vision and Mission Statements',
    'Vision: To create a future where technology empowers people, innovation solves meaningful problems and learning opens doors to limitless possibilities. Mission: 1. Develop accessible and impactful technology solutions. 2. Empower students with future-ready skills and practical experience. 3. Encourage problem-solving, design thinking and innovation. 4. Help organisations improve HR processes through practical and technology-enabled solutions. 5. Build meaningful collaborations with institutions, businesses and innovation ecosystems.',
    'Vision and Mission',
    'blueprint',
    'Page 7',
    ARRAY['vision', 'mission', 'purpose', 'goals', 'future', 'empowerment']
),
(
    'Core Values of Vidhwan',
    'Vidhwan is governed by five core values: 1. Innovation: Continuously explore better ways of solving problems. 2. Integrity: Act with transparency, accountability and responsibility. 3. Learning: Embrace curiosity, experimentation and continuous improvement. 4. Empowerment: Unlock the potential of individuals and organisations. 5. Impact: Create measurable value through meaningful work.',
    'About Us',
    'blueprint',
    'Page 7',
    ARRAY['values', 'core values', 'innovation', 'integrity', 'learning', 'empowerment', 'impact']
),
(
    'Three Major Business Pillars',
    'Vidhwan Techno Solution operates across three core business pillars: 1. AI & Technology Innovation (Through Vidhwan Labs, develop AI-powered applications and intelligent digital experiences, especially for student development). 2. Learning & Development (Building skills. Developing thinkers. Creating innovators. Equip students with emerging technology skills, practical projects, problem-solving and design thinking). 3. HR Consulting (People are the strength of every successful organisation. Help organisations streamline HR operations, strengthen people practices and make informed HR technology decisions).',
    'Company Information',
    'blueprint',
    'Page 5',
    ARRAY['pillars', 'business pillars', 'ai innovation', 'learning and development', 'hr consulting', 'what we do']
),
(
    'Learning & Development Methodology (Learn-Apply-Build-Present)',
    'Vidhwan Learning & Development follows a 4-stage methodology: 1. Learn (understand concepts and technologies). 2. Apply (solve exercises and practical challenges). 3. Build (develop real-world projects and prototypes). 4. Present (communicate solutions, demonstrate outcomes and receive feedback). Delivery formats include workshops, bootcamps, project-based learning, team development, hackathons, industry-style problem statements and mentoring.',
    'Learning & Development',
    'blueprint',
    'Page 9',
    ARRAY['methodology', 'learn apply build present', 'training', 'bootcamps', 'workshops', 'hackathons']
),
(
    'Technical Training Curricula',
    'Technical training areas include: Artificial Intelligence and Generative AI, Machine Learning and Deep Learning, Python Programming and AI Application Development, Prompt Engineering, Large Language Models and AI Tools, Data Analytics and Intelligent Applications, and Emerging Technology Trends.',
    'Technical Training',
    'blueprint',
    'Page 9',
    ARRAY['python', 'generative ai', 'machine learning', 'deep learning', 'prompt engineering', 'data analytics', 'courses']
),
(
    'HR Consulting Capabilities & Approach',
    'Vidhwan HR Consulting provides 7 service areas: HR Process Consulting, HRMS Advisory & Implementation Support, Recruitment & Talent Acquisition, Employee Lifecycle Management, Payroll & HR Operations Advisory, HR Policies & Documentation, and Performance & Employee Engagement. The consulting approach follows: Understand → Analyse → Recommend → Enable. Target clients include startups, SMEs, growing businesses, and organisations evaluating HRMS platforms.',
    'HR Consulting',
    'blueprint',
    'Page 10',
    ARRAY['hr consulting', 'hrms', 'payroll', 'recruitment', 'policies', 'posh', 'employee lifecycle', 'startups', 'smes']
),
(
    'Multi-Purpose AI Coaching Platform & Verified Status',
    'The Multi-Purpose AI Coaching Platform is an innovation prototype being built by Vidhwan Labs. Its objective is to help learners identify strengths, understand skill gaps, practise effectively and track progress. It features three tracks: 1. Placement Preparation: Aptitude, Coding DSA, CS fundamentals, mock interviews (Built fully and piloted with 30+ students). 2. School Revision: Quizzes, AI concept explanations (Proof pack). 3. Adult Skills & English: Spoken English and role-play (Proof pack with small pilot). Credibility Notice: The platform is actively in development and is not claimed as generally available for public self-service signup.',
    'Products',
    'specification',
    'Section 6 & 8',
    ARRAY['ai coaching', 'platform', 'placement prep', 'school revision', 'english', 'product status', 'pilot']
),
(
    'How to Contact and Collaborate',
    'Visitors, students, colleges, and business organizations can connect with Vidhwan Techno Solution through the official Contact Us page on the website. Enquiries can be submitted across five categories: 1. AI Solutions, 2. Student Training, 3. HR Consulting, 4. Partnership, 5. Other. In compliance with privacy standards, official phone numbers and addresses are provided directly in verified communications.',
    'Contact Information',
    'blueprint',
    'Page 11',
    ARRAY['contact', 'email', 'phone', 'reach out', 'collaborate', 'enquiry', 'address']
);
