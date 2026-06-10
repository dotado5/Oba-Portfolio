import type { Project, OtherProject, AboutItem, NavItem } from "@/lib/types";

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: "Portfolio", href: "/#projects" },
  { label: "About me", href: "/#about" },
  { label: "CV/Resume", href: "#" },
  { label: "Contact me", href: "/#contact" },
];

// ─── Skills Ticker ────────────────────────────────────────────────────────────

export const SKILLS: string[] = [
  "UX Design",
  "UI Design",
  "User Research",
  "Prototyping",
  "Figma",
  "Wireframing",
  "Design Systems",
  "Interaction Design",
  "Product Strategy",
  "Information Architecture",
];

// ─── Main Projects (homepage cards) ──────────────────────────────────────────

export const MAIN_PROJECTS: Project[] = [
  {
    id: "quings",
    title: "Quings",
    category: "A christian dating app",
    description:
      "Quings is a Christian dating app designed to help individuals build meaningful, faith-centered relationships through a simple and intentional user experience. The platform guides users through discovering like-minded profiles, forming mutual matches, and engaging in purposeful conversations rooted in shared values and beliefs.",
    image: "/images/quings_mockup.png",
  },
  {
    id: "yungdoyen",
    title: "Yungdoyen",
    category: "A children-focused EdTech webapp",
    description:
      "YungDoyen introduces young learners to practical, future-ready technology skills in a fun and engaging way. The platform teaches areas such as UI/UX design, programming, and digital creativity through structured, easy-to-follow lessons tailored specifically for children.",
    image: "/images/yungdoyen_mockup.png",
  },
  {
    id: "aicv",
    title: "AICV jobs",
    category: "An AI-powered career platform",
    description:
      "AICV is a platform designed to help job seekers navigate every stage of the job application process with ease. The platform enables users to create professional CVs and cover letters, prepare for interviews, discover job opportunities, and receive personalized job matches all in one place.",
    image: "/images/aicv_mockup.png",
  },
  {
    id: "palwager",
    title: "Pal Wager",
    category: "A social wagering app",
    description:
      "Pal Wager is an app designed to make friendly bets and challenges more engaging, transparent, and fun among friends. The app allows users to create, join, and track wagers in real time, turning everyday activities into interactive experiences.",
    image: "/images/palwager_mockup1.png",
  },
];

// ─── Other Projects ───────────────────────────────────────────────────────────

export const OTHER_PROJECTS: OtherProject[] = [
  {
    id: "careflow",
    title: "Careflow",
    description:
      "A streamlined healthcare app that guides users from symptom input to consultation, treatment, and follow-up in one seamless care journey.",
    image: "/images/careflow_mockup.png",
  },
  {
    id: "astacity",
    title: "Astacity",
    description:
      "An online learning platform that delivers accessible, skill-based courses taught by industry experts.",
    image: "/images/astacity_mockup.png",
  },
  {
    id: "neighborly",
    title: "Neighborly",
    description:
      "An app that bridges the gap between customers and skilled artisans, making hiring simple and reliable.",
    image: "/images/neighborly_mockup.png",
  },
];

// ─── About Section ────────────────────────────────────────────────────────────

export const ABOUT_ITEMS: AboutItem[] = [
  {
    label: "WHAT I DO",
    content:
      "I design intuitive, user-centered digital products that help businesses deliver seamless and engaging experiences across web and mobile platforms.",
  },
  {
    label: "MY BACKGROUND",
    content:
      "I'm a product designer with 2+ years of experience working across EdTech, AI, and platform-based solutions. I've led end-to-end design processes from user research and wireframing to high-fidelity UI and developer handoff, collaborating with cross-functional teams to improve usability, onboarding, and overall product performance.",
  },
  {
    label: "MY APPROACH",
    content:
      "My design process is rooted in understanding users and solving real problems. I start with research to uncover user needs and pain points, then define clear flows and structure through wireframing. From there, I design intuitive, high-fidelity interfaces and iterate through usability testing and feedback. I also focus on building scalable design systems and collaborating closely with developers to ensure seamless implementation and consistent user experiences.",
  },
];

// ─── Contact / Social ─────────────────────────────────────────────────────────

export const CONTACT_EMAIL = "bankolerichard@email.com";

export const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "Twitter", href: "https://twitter.com" },
  { name: "Behance", href: "https://behance.net" },
  { name: "Dribbble", href: "https://dribbble.com" },
] as const;

export type SocialName = (typeof SOCIAL_LINKS)[number]["name"];

// ─── Project Detail Data (case studies) ──────────────────────────────────────

import type { ProjectDetail } from "@/lib/types";

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  quings: {
    id: "quings",
    title: "Quings dating app",
    category: "A christian dating app",
    heroImage: "/images/quings_mockup.png",
    heroAccent: "#17131d",
    client: "Quings",
    duration: "2025 – Present",
    roles: ["UX Designer", "UX Researcher", "Interaction Designer", "UI Designer"],
    introduction:
      "Quings is a Christian dating app focused on helping people build meaningful and faith-centered relationships through intentional connections. The goal of the platform was to create a calm and purposeful experience where users could meet like-minded individuals, form genuine connections, and engage in conversations rooted in shared values and beliefs.",
    challenges:
      "One of the major challenges during the project was managing the continuous addition of new features from key stakeholders while trying to maintain a focused and intuitive user experience. As the product evolved, more ideas and feature requests were introduced, which began increasing the complexity of the platform and risked delaying the launch of the MVP. Concerns were raised by me about the potential impact this could have on usability, development timelines, and the overall product direction. To help keep the project on track, I advocated for a more streamlined MVP approach focused on the platform's core experience — profile discovery, matching, and intentional conversations. I also helped identify features that could be postponed and introduced later as part of future product iterations.",
    process:
      "I started by conducting competitive analysis on other dating platforms to understand common user behaviors, frustrations, and expectations. From there, I identified opportunities to create a more intentional and less overwhelming experience. After defining the core user journey, I mapped out user flows for onboarding, profile discovery, matching, and conversations. Low-fidelity wireframes were created first to focus on structure and usability before moving into high-fidelity designs.",
    outcome:
      "Quings was designed to provide a more intentional dating experience centered around shared beliefs, meaningful connections, and purposeful conversations. The platform allows users to discover compatible profiles, form mutual matches, and communicate in a space that encourages authenticity and emotional connection. The experience was simplified to reduce distractions and create a calmer environment where users could focus more on compatibility and shared values rather than endless swiping.",
    keyTakeaway: {
      intro: "This project taught me how to:",
      bullets: [
        "Balance stakeholder expectations with product clarity, especially when new feature requests could potentially dilute the core user experience.",
        "Advocate for a focused MVP approach while still maintaining alignment with business goals and long-term product vision.",
        "Communicate design decisions effectively, especially when pushing back on feature expansion that could impact usability, timelines, and overall product direction.",
        "Prioritize essential user flows (matching, discovery, and conversations) to ensure the product launched with a strong and usable foundation."
      ],
      conclusion: "Ultimately, the experience reinforced the importance of protecting the core product vision early on. By focusing on a lean MVP, we were able to maintain clarity in the user experience and set a strong foundation for future feature expansion."
    },
    hifiImages: [
      [
        "/images/quings_screen1.png",
        "/images/quings_screen2.png",
        "/images/quings_screen3.png",
        "/images/quings_screen4.png",
      ],
      [
        "/images/quings_screen5.png",
        "/images/quings_screen6.png",
        "/images/quings_screen7.png",
        "/images/quings_screen8.png",
      ],
      [
        "/images/quings_screen9.png",
        "/images/quings_screen10.png",
        "/images/quings_screen11.png",
        "/images/quings_screen12.png",
      ],
    ],
    relatedProjects: ["yungdoyen", "palwager"],
  },

  yungdoyen: {
    id: "yungdoyen",
    title: "Yungdoyen",
    category: "A children-focused EdTech webapp",
    heroImage: "/images/yungdoyen_mockup.png",
    heroAccent: "#24140e",
    client: "Doyenify",
    duration: "2024 – Present",
    roles: ["UX Designer", "UX Researcher", "Interaction Designer", "UI Designer"],
    introduction:
      "YungDoyen is an EdTech learning platform designed to help children learn valuable tech skills through a personalized one-on-one tutoring experience. The platform focuses on making tech education more engaging, accessible, and interactive for kids by combining structured learning with individualized mentorship. From UI/UX design and coding to other digital skills, YungDoyen creates a learning environment where children can grow confidently at their own pace.",
    challenges:
      "One of the biggest challenges during the project was designing an experience that could effectively serve both children and parents without making the platform feel too childish or too complicated. Since the primary users were kids learning tech skills, the interface needed to feel engaging, simple, and easy to navigate. At the same time, parents also needed to trust the platform enough to enroll their children and manage learning activities confidently. Another challenge was structuring the one-on-one tutoring experience in a way that felt seamless and organized. Features like class scheduling, tutor selection, and progress tracking needed to be easy to understand while still supporting a smooth learning journey for both students and tutors.",
    process:
      "The design process began with user research, including interviews and surveys with parents and educators to understand expectations for a children's EdTech platform. I created user personas for both children (primary users) and parents (secondary users), then mapped out their respective user journeys. After establishing the information architecture, I produced wireframes for the core flows — onboarding, tutor discovery, session scheduling, and the learning dashboard — before iterating through to high-fidelity UI.",
    outcome:
      "The final design delivered a platform that successfully balanced the needs of two very different user groups. Children found the experience fun and easy to navigate, while parents appreciated the transparency and control the platform gave them over their child's learning journey. The structured yet flexible course system and clear tutor profiles helped build trust and increased enrollment confidence.",
    keyTakeaway: {
      intro: "Working on YungDoyen deepened my understanding of designing for dual audiences — children and parents — with very different mental models and needs.",
      bullets: [
        "It reinforced how important it is to create layered experiences where simplicity for one group doesn't compromise functionality for another.",
        "I also learned the value of involving real users (children and parents) early in the process to validate assumptions and avoid designing based on assumptions alone."
      ]
    },
    hifiImages: [
      ["/images/yungdoyen_mockup.png"],
    ],
    relatedProjects: ["quings", "aicv"],
  },

  aicv: {
    id: "aicv",
    title: "AICV Jobs",
    category: "An AI-powered career platform",
    heroImage: "/images/aicv_mockup.png",
    heroAccent: "#181d19",
    client: "AICV",
    duration: "2024 – Present",
    roles: ["UX Designer", "UI Designer", "Product Strategist"],
    introduction:
      "AICV is a platform designed to help job seekers navigate every stage of the job application process with ease. The platform enables users to create professional CVs and cover letters, prepare for interviews, discover job opportunities, and receive personalized job matches — all in one place. By leveraging AI, AICV removes the friction that typically makes job hunting overwhelming and time-consuming.",
    challenges:
      "The primary challenge was designing a platform that felt intelligent and personalized without overwhelming users with complexity. AI-powered tools can easily feel opaque or unpredictable, so the UI needed to communicate confidence and clarity at every step. Additionally, the wide range of features — from CV building to interview prep to job matching — required careful information architecture to ensure users could navigate the platform intuitively without feeling lost.",
    process:
      "I began by conducting competitive research into existing job-hunting platforms and AI-powered career tools. After identifying key pain points — such as fragmented workflows and generic advice — I defined the core user journey: a seamless flow from profile creation through CV generation, job discovery, and interview preparation. I built wireframes for each major flow before moving into high-fidelity designs, ensuring consistency across the platform through a unified design system.",
    outcome:
      "The resulting design creates a cohesive, end-to-end career assistance experience. Users can build a professional profile once and have the AI use it to generate tailored CVs, prepare personalized interview questions, and surface relevant job listings. The streamlined onboarding and intuitive navigation significantly reduced cognitive load compared to existing tools in the market.",
    keyTakeaway: {
      intro: "Designing AICV taught me how to make AI feel human and trustworthy.",
      bullets: [
        "The key insight was that AI features need to be transparent — users need to feel in control even when intelligent automation is doing heavy lifting behind the scenes.",
        "I also refined my skills in designing complex multi-step flows that maintain clarity and momentum throughout the user journey."
      ]
    },
    hifiImages: [
      ["/images/aicv_mockup.png"],
    ],
    relatedProjects: ["yungdoyen", "palwager"],
  },

  palwager: {
    id: "palwager",
    title: "Pal Wager",
    category: "A social wagering app",
    heroImage: "/images/palwager_mockup1.png",
    heroAccent: "#111c27",
    client: "Pal Wager",
    duration: "2024 – Present",
    roles: ["UX Designer", "UI Designer", "UX Researcher"],
    introduction:
      "Pal Wager is an app designed to make friendly bets and challenges more engaging, transparent, and fun among friends. The app allows users to create, join, and track wagers in real time, turning everyday activities into interactive experiences. With a focus on simplicity and trust, Pal Wager streamlines the process of setting terms, confirming outcomes, and managing stakes — all within a clean and user-friendly interface.",
    challenges:
      "The core challenge was designing an experience around wagering that felt fun and social without feeling risky or intimidating. Trust was a critical design concern — users needed to feel confident that outcomes would be fairly recorded and that their stakes were secure. Designing the wager creation flow was also complex, as it needed to be flexible enough to support a wide variety of bet types while still remaining simple and quick to use.",
    process:
      "Research began with understanding how people currently make and track friendly bets — most used informal methods like texts or notes, leading to disputes over terms and outcomes. I identified the need for a structured but lightweight system. After mapping core user journeys (creating, joining, tracking, and resolving wagers), I designed wireframes focused on clarity and speed. The UI was kept playful yet trustworthy to reflect the social and competitive nature of the app.",
    outcome:
      "Pal Wager successfully transforms informal bet-making into a structured, transparent, and enjoyable experience. The final design enables users to set up wagers in seconds, invite friends, track progress in real time, and resolve outcomes with clear records — eliminating the ambiguity that typically causes conflict in friendly challenges.",
    keyTakeaway: {
      intro: "Pal Wager reinforced the importance of designing for trust in social and financial contexts.",
      bullets: [
        "Even in a lighthearted app, users need to feel that the system is fair, transparent, and reliable.",
        "I learned to balance a playful visual tone with serious UX considerations around clarity, accountability, and ease of use."
      ]
    },
    hifiImages: [
      ["/images/palwager_mockup1.png", "/images/palwager_mockup2.png"],
    ],
    relatedProjects: ["quings", "aicv"],
  },

  careflow: {
    id: "careflow",
    title: "Careflow",
    category: "Healthcare App",
    heroImage: "/images/careflow_mockup.png",
    heroAccent: "rgba(0, 200, 150, 0.08)",
    client: "Careflow",
    duration: "2023",
    roles: ["Product Designer"],
    introduction: "A streamlined healthcare app that guides users from symptom input to consultation, treatment, and follow-up in one seamless care journey.",
    challenges: "Simplifying the complex patient journey into an intuitive digital experience without losing critical medical details.",
    process: "Conducted user research with patients and healthcare providers to map out pain points in existing tele-health solutions.",
    outcome: "A cohesive platform that significantly reduces the time from symptom discovery to medical consultation.",
    keyTakeaway: {
      intro: "Designing for healthcare requires a deep focus on empathy, clarity, and accessibility."
    },
    hifiImages: [["/images/careflow_mockup.png"]],
    relatedProjects: ["neighborly", "astacity"],
  },

  astacity: {
    id: "astacity",
    title: "Astacity",
    category: "Online Learning",
    heroImage: "/images/astacity_mockup.png",
    heroAccent: "rgba(100, 50, 255, 0.08)",
    client: "Astacity",
    duration: "2023",
    roles: ["UI/UX Designer"],
    introduction: "An online learning platform that delivers accessible, skill-based courses taught by industry experts.",
    challenges: "Creating an engaging learning environment that encourages course completion and student interaction.",
    process: "Designed a modular course structure with progress tracking, interactive quizzes, and a clean learning dashboard.",
    outcome: "A platform that increases student retention through clear navigation and gamified learning milestones.",
    keyTakeaway: {
      intro: "Clear progression indicators and rewarding feedback loops are crucial in EdTech."
    },
    hifiImages: [["/images/astacity_mockup.png"]],
    relatedProjects: ["yungdoyen", "careflow"],
  },

  neighborly: {
    id: "neighborly",
    title: "Neighborly",
    category: "Service Marketplace",
    heroImage: "/images/neighborly_mockup.png",
    heroAccent: "rgba(255, 100, 50, 0.08)",
    client: "Neighborly",
    duration: "2023",
    roles: ["Product Designer"],
    introduction: "An app that bridges the gap between customers and skilled artisans, making hiring simple and reliable.",
    challenges: "Building trust between unknown parties and streamlining the booking and payment process.",
    process: "Developed a robust verification system for artisans and an intuitive search and booking flow for customers.",
    outcome: "A trusted marketplace that connects users with reliable local services quickly.",
    keyTakeaway: {
      intro: "Trust and transparency are the foundational pillars of any successful peer-to-peer marketplace."
    },
    hifiImages: [["/images/neighborly_mockup.png"]],
    relatedProjects: ["careflow", "astacity"],
  },
};

// Helper to get a project detail by id
export function getProjectDetail(id: string): ProjectDetail | undefined {
  return PROJECT_DETAILS[id];
}

// All project IDs for static params generation
export function getAllProjectIds(): string[] {
  return Object.keys(PROJECT_DETAILS);
}
