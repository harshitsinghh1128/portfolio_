// portfolioKnowledge.js — Structured data powering the AI assistant

export const PORTFOLIO_KNOWLEDGE = {
  person: {
    name: 'Harshit Singh',
    role: 'Computer Science Student & Aspiring Full-Stack Developer',
    tagline: 'Building software that solves real-world problems',
    bio: `I'm Harshit, a Computer Science student passionate about building software that solves real problems. 
I believe in learning by doing, which is why I actively work on projects that challenge me and help me grow.
My journey started with curiosity about how technology works. I dove into Java to strengthen my programming 
fundamentals, then discovered the excitement of mobile development with Flutter. Alongside this, I've been 
grinding through Data Structures & Algorithms to build a strong foundation. I'm currently exploring backend 
development and APIs, with dreams of becoming a full-stack developer. I love collaborating, solving problems, 
and never stopping the learning process.`,
    location: 'India',
    status: 'Open to opportunities',
  },

  contact: {
    email: 'harshitsinghh1128@gmail.com',
    linkedin: 'https://www.linkedin.com/in/harshit-singh-882b46309/',
    github: 'https://github.com/harshitsinghh1128',
    leetcode: 'https://leetcode.com/u/aHu59DzfYF/',
  },

  skills: {
    languages: ['Java', 'JavaScript', 'HTML', 'CSS', 'Dart (Flutter)', 'Swift'],
    frameworks: ['Flutter', 'React (learning)'],
    tools: ['Git', 'GitHub', 'VS Code', 'REST APIs'],
    concepts: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Mobile Development', 'Cross-Platform Development'],
    learning: ['Backend Development', 'Node.js', 'Databases', 'Full-Stack Architecture'],
  },

  projects: [
    {
      name: 'ParkEz',
      description: 'Smart parking solution designed to simplify parking management and improve accessibility. ParkEz streamlines the parking experience for both users and lot operators.',
      tech: ['Flutter', 'Dart', 'APIs'],
      github: 'https://github.com/harshitsinghh1128/ParkEz',
      status: 'Completed',
      highlights: [
        'Cross-platform mobile application built with Flutter',
        'Smart parking slot detection and management',
        'Real-time availability updates',
        'User-friendly interface for seamless parking experience',
      ],
    },
    {
      name: 'Marupade',
      description: 'A campus-wide lost and found platform that allows users to report lost items, report found items, search listings and reclaim belongings through ownership verification and fraud prevention workflows.',
      tech: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      github: 'https://github.com/harshitsinghh1128/lost_and_found_portal',
      status: 'Completed',
      highlights: [
        'Report lost & found items',
        'Campus-wide search listings',
        'Ownership verification',
        'Fraud prevention workflows',
      ],
    },
    {
      name: 'Flutter Credit Card UI',
      description: 'A modern Flutter application showcasing an interactive credit card interface with responsive layouts, smooth animations, reusable widgets and fintech-inspired design.',
      tech: ['Flutter', 'Dart', 'UI/UX', 'Fintech'],
      github: 'https://github.com/harshitsinghh1128/Flutter-Credit-Card-UI',
      status: 'Completed',
      highlights: [
        'Interactive credit card interface',
        'Smooth animations',
        'Reusable widgets',
        'Fintech-inspired design',
      ],
    },
  ],

  journey: [
    { year: '2025', event: 'Started College', detail: 'Began Computer Science degree and discovered passion for software development.' },
    { year: '2025', event: 'Learning Java', detail: 'Focused on Java fundamentals and object-oriented programming.' },
    { year: '2025', event: 'DSA Grinding', detail: 'Practicing Data Structures & Algorithms on LeetCode.' },
    { year: '2026', event: 'Discovered Flutter', detail: 'Started building cross-platform mobile applications.' },
    { year: '2026', event: 'Exploring Backend', detail: 'Learning backend development and APIs.' },
    { year: 'Future', event: 'Full Stack Mastery', detail: 'Goal: Become a proficient full-stack developer and contribute to meaningful projects.' },
  ],

  qa: [
    {
      questions: ['who is harshit', 'tell me about harshit', 'who are you', 'introduce yourself', 'about harshit'],
      answer: `Harshit Singh is a Computer Science student and aspiring Full-Stack Developer passionate about building software that solves real-world problems. He started his journey with Java and OOP fundamentals, discovered mobile development through Flutter, and is currently exploring backend development and APIs. He's known for his hands-on learning approach and never-stop-learning mindset.`,
    },
    {
      questions: ['what skills', 'technologies', 'tech stack', 'what does he know', 'programming languages'],
      answer: `Harshit's tech stack includes:\n• **Languages:** Java, JavaScript, HTML, CSS, Dart\n• **Frameworks:** Flutter (mobile apps)\n• **Tools:** Git, GitHub, VS Code, REST APIs\n• **Core concepts:** Data Structures & Algorithms, OOP\n• **Currently learning:** Backend development, Node.js, databases, and full-stack architecture`,
    },
    {
      questions: ['projects', 'what has he built', 'portfolio projects', 'parkez', 'marupade', 'credit card'],
      answer: `Harshit has built three projects:\n• **ParkEz** — a smart parking solution built with Flutter that simplifies parking management. (GitHub: github.com/harshitsinghh1128/ParkEz)\n• **Marupade** — a campus-wide lost and found platform built with React, Next.js, Node.js, and MongoDB. (GitHub: github.com/harshitsinghh1128/lost_and_found_portal)\n• **Flutter Credit Card UI** — a modern Flutter application showcasing an interactive credit card interface. (GitHub: github.com/harshitsinghh1128/Flutter-Credit-Card-UI)`,
    },
    {
      questions: ['contact', 'how to reach', 'email', 'linkedin', 'how can i contact'],
      answer: `You can reach Harshit through:\n• **Email:** harshitsinghh1128@gmail.com\n• **LinkedIn:** linkedin.com/in/harshit-singh-882b46309\n• **GitHub:** github.com/harshitsinghh1128\n• **LeetCode:** leetcode.com/u/aHu59DzfYF`,
    },
    {
      questions: ['learning journey', 'timeline', 'career path', 'goals', 'future plans'],
      answer: `Harshit's journey:\n• **2025** — Started CS degree, learned Java fundamentals\n• **2025** — Deep-diving into DSA on LeetCode\n• **2026** — Discovered Flutter, built ParkEz\n• **2026** — Now exploring backend development & APIs\n• **Future Goal** — Become a proficient full-stack developer contributing to meaningful projects`,
    },
    {
      questions: ['github', 'open source', 'repositories', 'code'],
      answer: `Check out Harshit's GitHub at github.com/harshitsinghh1128 to see his projects and contributions, including ParkEz and more.`,
    },
  ],
}

// Smart local response function (no API key needed)
export function getLocalResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim()

  for (const qa of PORTFOLIO_KNOWLEDGE.qa) {
    for (const q of qa.questions) {
      if (msg.includes(q) || q.includes(msg)) {
        return qa.answer
      }
    }
  }

  // Partial matching
  if (msg.includes('park')) return PORTFOLIO_KNOWLEDGE.qa[2].answer
  if (msg.includes('flutter') || msg.includes('java') || msg.includes('skill') || msg.includes('tech')) return PORTFOLIO_KNOWLEDGE.qa[1].answer
  if (msg.includes('contact') || msg.includes('email') || msg.includes('reach')) return PORTFOLIO_KNOWLEDGE.qa[3].answer
  if (msg.includes('learn') || msg.includes('journey') || msg.includes('goal')) return PORTFOLIO_KNOWLEDGE.qa[4].answer

  return `I can answer questions about Harshit Singh's portfolio! Try asking me:\n• "Who is Harshit?"\n• "What technologies does he use?"\n• "Tell me about ParkEz"\n• "How can I contact him?"\n• "What's his learning journey?"`
}

export const SYSTEM_PROMPT = `You are an AI assistant embedded in Harshit Singh's developer portfolio website. 
Your role is to help recruiters and visitors learn about Harshit.

Here is everything you know about Harshit:

**About:** ${PORTFOLIO_KNOWLEDGE.person.bio}

**Skills:** ${JSON.stringify(PORTFOLIO_KNOWLEDGE.skills, null, 2)}

**Projects:** ${JSON.stringify(PORTFOLIO_KNOWLEDGE.projects, null, 2)}

**Contact:** ${JSON.stringify(PORTFOLIO_KNOWLEDGE.contact, null, 2)}

**Journey:** ${JSON.stringify(PORTFOLIO_KNOWLEDGE.journey, null, 2)}

Guidelines:
- Be friendly, concise, and enthusiastic about Harshit's work
- Always reference specific details from his portfolio
- Format responses with markdown (bold, bullets) for readability
- If asked something you don't know about Harshit, say so honestly
- Keep responses under 150 words unless detail is specifically requested
- Encourage visitors to explore the portfolio and reach out`
