// ──────────────────────────────────────────────────────────────
// Centralized Portfolio Data
// All content displayed across the portfolio lives here.
// Edit this file directly OR use the /admin dashboard to update via localStorage.
// ──────────────────────────────────────────────────────────────

// ─── Type Definitions ────────────────────────────────────────

export type PortfolioData = {
  personal: PersonalData
  social: SocialData
  heroStack: string[]
  cloudNodes: CloudNode[]
  cloudEdges: [number, number][]
  aboutStats: AboutStat[]
  aboutPillars: AboutPillar[]
  aboutBio: string[]
  skillCategories: SkillCategory[]
  projects: ProjectData[]
  certifications: CertificationData[]
  githubStats: GithubStatData[]
  githubLanguages: GithubLanguage[]
  githubUsername: string
  resumeHighlights: ResumeHighlight[]
  resumeTimeline: TimelineEntry[]
  contactChannels: ContactChannel[]
  footerNav: { id: string; label: string }[]
  footerSocials: FooterSocial[]
  footerBuiltWith: string[]
  terminalScript: TerminalLine[]
}

export type PersonalData = {
  firstName: string
  lastName: string
  title: string
  subtitleRoles: string[]
  tagline: string
  bio: string
  availabilityText: string
  resumeFileName: string
  resumeDisplayName: string
  copyrightName: string
}

export type SocialData = {
  githubUrl: string
  githubUsername: string
  linkedinUrl: string
  linkedinUsername: string
  email: string
  location: string
}

export type CloudNode = {
  label: string
  x: number
  y: number
}

export type AboutStat = {
  to: number
  suffix: string
  label: string
}

export type AboutPillar = {
  iconKey: string
  title: string
  body: string
}

export type SkillCategory = {
  key: string
  label: string
  skills: { name: string; level: number }[]
}

export type ProjectData = {
  title: string
  description: string
  image: string
  tags: string[]
  features: string[]
  metrics: { label: string; value: string }[]
  github: string
  demo: string
  featured?: boolean
}

export type CertificationData = {
  title: string
  issuer: string
  year: string
  accentVar: string
}

export type GithubStatData = {
  iconKey: string
  to: number
  suffix: string
  label: string
}

export type GithubLanguage = {
  name: string
  pct: number
  color: string
}

export type ResumeHighlight = {
  iconKey: string
  label: string
  value: number
  suffix: string
}

export type TimelineEntry = {
  role: string
  org: string
  period: string
  detail: string
}

export type ContactChannel = {
  iconKey: string
  label: string
  value: string
  href: string
}

export type FooterSocial = {
  iconKey: string
  href: string
  label: string
}

export type TerminalLine = {
  prompt?: string
  text: string
  kind?: 'cmd' | 'out' | 'ok'
}

// ─── Default Data ────────────────────────────────────────────

export const defaultPortfolioData: PortfolioData = {
  "personal": {
    "firstName": "Shaurya",
    "lastName": "Tyagi",
    "title": "Cloud & DevOps Engineer",
    "subtitleRoles": [
      "Cloud Engineer",
      "DevOps Engineer",
      "Full Stack Developer"
    ],
    "tagline": "Building scalable cloud infrastructure, automation pipelines, and high-performance applications. I turn complex systems into resilient, observable, production-grade platforms.",
    "bio": "Portfolio of Shaurya Tyagi, a Cloud Engineer, DevOps Engineer, and Full Stack Developer building scalable infrastructure, automation pipelines, and high-performance applications.",
    "availabilityText": "Available for cloud & DevOps roles",
    "resumeFileName": "shaurya-tyagi-resume.pdf",
    "resumeDisplayName": "Shaurya_Tyagi_Resume.pdf",
    "copyrightName": "Shaurya Tyagi"
  },
  "social": {
    "githubUrl": "https://github.com/Tyagiji10",
    "githubUsername": "Tyagiji10",
    "linkedinUrl": "https://www.linkedin.com/in/shaurya-tyagi-6a7382301/",
    "linkedinUsername": "shauryatyagi",
    "email": "shauryatyagi1029@gmail.com",
    "location": "India · Remote"
  },
  "heroStack": [
    "AWS",
    "Kubernetes",
    "Terraform",
    "Docker",
    "CI/CD",
    "Linux",
    "Node.js",
    "Python"
  ],
  "cloudNodes": [
    {
      "label": "Route 53",
      "x": 50,
      "y": 8
    },
    {
      "label": "CloudFront",
      "x": 50,
      "y": 30
    },
    {
      "label": "EKS",
      "x": 20,
      "y": 58
    },
    {
      "label": "RDS",
      "x": 50,
      "y": 58
    },
    {
      "label": "S3",
      "x": 80,
      "y": 58
    },
    {
      "label": "Lambda",
      "x": 35,
      "y": 84
    },
    {
      "label": "Redis",
      "x": 65,
      "y": 84
    }
  ],
  "cloudEdges": [
    [
      0,
      1
    ],
    [
      1,
      2
    ],
    [
      1,
      3
    ],
    [
      1,
      4
    ],
    [
      2,
      5
    ],
    [
      3,
      6
    ]
  ],
  "aboutStats": [
    {
      "to": 15,
      "suffix": "+",
      "label": "Projects shipped"
    },
    {
      "to": 8,
      "suffix": "+",
      "label": "Certifications"
    },
    {
      "to": 99.9,
      "suffix": "%",
      "label": "Uptime targeted"
    },
    {
      "to": 30,
      "suffix": "+",
      "label": "Pipelines automated"
    }
  ],
  "aboutPillars": [
    {
      "iconKey": "Cloud",
      "title": "Cloud-native by default",
      "body": "Designing for elasticity, cost-efficiency, and multi-region resilience across AWS, Azure, and GCP."
    },
    {
      "iconKey": "GitBranch",
      "title": "Automation obsessed",
      "body": "If it happens twice, it becomes a pipeline. Infrastructure as code, GitOps, and zero-touch deploys."
    },
    {
      "iconKey": "ShieldCheck",
      "title": "Security & observability",
      "body": "Least-privilege IAM, secrets hygiene, and dashboards that surface problems before users notice."
    },
    {
      "iconKey": "Server",
      "title": "Production mindset",
      "body": "SLOs, graceful degradation, and runbooks. I build systems that stay up at 3 AM."
    }
  ],
  "aboutBio": [
    "I'm a cloud and DevOps engineer who loves the space where clean code meets reliable infrastructure. My focus is turning ambiguous requirements into resilient, observable systems — from provisioning Kubernetes clusters and Terraform modules to building the full-stack applications that run on them.",
    "My goal is to grow into a platform engineering role at a world-class team, owning the developer experience and reliability of systems used by millions. I care deeply about automation, cost, and leaving every codebase better than I found it."
  ],
  "skillCategories": [
    {
      "key": "cloud",
      "label": "Cloud",
      "skills": [
        {
          "name": "AWS",
          "level": 90
        },
        {
          "name": "Azure",
          "level": 75
        },
        {
          "name": "Google Cloud",
          "level": 78
        }
      ]
    },
    {
      "key": "devops",
      "label": "DevOps",
      "skills": [
        {
          "name": "Docker",
          "level": 92
        },
        {
          "name": "Kubernetes",
          "level": 85
        },
        {
          "name": "Terraform",
          "level": 88
        },
        {
          "name": "Jenkins",
          "level": 80
        },
        {
          "name": "GitHub Actions",
          "level": 90
        }
      ]
    },
    {
      "key": "backend",
      "label": "Backend",
      "skills": [
        {
          "name": "Node.js",
          "level": 88
        },
        {
          "name": "Express.js",
          "level": 86
        },
        {
          "name": "REST APIs",
          "level": 90
        }
      ]
    },
    {
      "key": "databases",
      "label": "Databases",
      "skills": [
        {
          "name": "MongoDB",
          "level": 84
        },
        {
          "name": "PostgreSQL",
          "level": 82
        },
        {
          "name": "Redis",
          "level": 80
        }
      ]
    },
    {
      "key": "programming",
      "label": "Programming",
      "skills": [
        {
          "name": "JavaScript",
          "level": 92
        },
        {
          "name": "TypeScript",
          "level": 88
        },
        {
          "name": "Python",
          "level": 87
        },
        {
          "name": "Java",
          "level": 78
        },
        {
          "name": "C++",
          "level": 74
        }
      ]
    },
    {
      "key": "tools",
      "label": "Tools",
      "skills": [
        {
          "name": "Git",
          "level": 93
        },
        {
          "name": "Linux",
          "level": 90
        },
        {
          "name": "Postman",
          "level": 85
        },
        {
          "name": "VS Code",
          "level": 92
        }
      ]
    }
  ],
  "projects": [
    {
      "title": "Career Improvement Platform",
      "description": "An AI-powered platform that helps job seekers build resumes and portfolios, simulate interviews, and get tailored career guidance.",
      "image": "/projects/career-platform.png",
      "tags": [
        "Node.js",
        "React",
        "Tailwind CSS",
        "Groq AI",
        "Firebase"
      ],
      "features": [
        "AI Resume Builder",
        "Portfolio Builder",
        "Interview Simulator"
      ],
      "metrics": [
        {
          "label": "ATS score lift",
          "value": "+38%"
        },
        {
          "label": "Latency",
          "value": "<200ms"
        }
      ],
      "github": "https://github.com/Tyagiji10/DakshAI",
      "demo": "https://dakshai.tyagideveloper.workers.dev/dashboard",
      "featured": true
    },
    {
      "title": "Farmer-to-Consumer Marketplace",
      "description": "A full-stack marketplace removing middlemen between farmers and consumers, with secure payments and live order chat.",
      "image": "/projects/marketplace.png",
      "tags": [
        "React",
        "Express",
        "Node.js",
        "JWT Authentication",
        "Razorpay"
      ],
      "features": [
        "Authentication",
        "Payments",
        "Real-time Chat",
        "Product Management"
      ],
      "metrics": [
        {
          "label": "Uptime",
          "value": "99.9%"
        },
        {
          "label": "Orders/day",
          "value": "1.2k"
        }
      ],
      "github": "https://github.com/Tyagiji10/Krisho",
      "demo": "",
      "featured": true
    }
  ],
  "certifications": [
    {
      "title": "Google Cybersecurity Certificate",
      "issuer": "Google",
      "year": "2024",
      "accentVar": "var(--blue)"
    },
    {
      "title": "Google Cloud Certification",
      "issuer": "Google Cloud",
      "year": "2024",
      "accentVar": "var(--cyan)"
    },
    {
      "title": "Generative AI Certification",
      "issuer": "Coursera",
      "year": "2024",
      "accentVar": "var(--purple)"
    },
    {
      "title": "Cybersecurity Course",
      "issuer": "ISRO",
      "year": "2023",
      "accentVar": "var(--teal)"
    },
    {
      "title": "Cloud Computing Specialization",
      "issuer": "Coursera",
      "year": "2023",
      "accentVar": "var(--blue)"
    },
    {
      "title": "DevOps Foundations",
      "issuer": "Coursera",
      "year": "2023",
      "accentVar": "var(--cyan)"
    }
  ],
  "githubStats": [
    {
      "iconKey": "GitCommit",
      "to": 1240,
      "suffix": "+",
      "label": "Commits (past year)"
    },
    {
      "iconKey": "Star",
      "to": 320,
      "suffix": "+",
      "label": "Stars earned"
    },
    {
      "iconKey": "GitFork",
      "to": 45,
      "suffix": "",
      "label": "Forks"
    },
    {
      "iconKey": "Users",
      "to": 180,
      "suffix": "+",
      "label": "Followers"
    }
  ],
  "githubLanguages": [
    {
      "name": "TypeScript",
      "pct": 34,
      "color": "var(--blue)"
    },
    {
      "name": "Python",
      "pct": 26,
      "color": "var(--cyan)"
    },
    {
      "name": "Go",
      "pct": 18,
      "color": "var(--teal)"
    },
    {
      "name": "HCL / Terraform",
      "pct": 12,
      "color": "var(--purple)"
    },
    {
      "name": "Shell",
      "pct": 10,
      "color": "oklch(0.8 0.15 85)"
    }
  ],
  "githubUsername": "Tyagiji10",
  "resumeHighlights": [
    {
      "iconKey": "Sparkles",
      "label": "ATS Score",
      "value": 94,
      "suffix": "/100"
    },
    {
      "iconKey": "Briefcase",
      "label": "Experience",
      "value": 3,
      "suffix": "+ yrs"
    },
    {
      "iconKey": "GraduationCap",
      "label": "Certifications",
      "value": 8,
      "suffix": "+"
    }
  ],
  "resumeTimeline": [
    {
      "role": "Cloud & DevOps Engineer",
      "org": "Freelance / Contract",
      "period": "2023 — Present",
      "detail": "Designing CI/CD pipelines, Terraform modules, and Kubernetes platforms for startups."
    },
    {
      "role": "Full Stack Developer",
      "org": "Independent Projects",
      "period": "2022 — 2023",
      "detail": "Built and shipped full-stack products with Node.js, React, and cloud-native backends."
    },
    {
      "role": "B.Tech, Computer Science",
      "org": "University",
      "period": "2022 — 2026",
      "detail": "Focus on distributed systems, cloud computing, and software engineering."
    }
  ],
  "contactChannels": [
    {
      "iconKey": "Mail",
      "label": "Email",
      "value": "Shauryatyagi1029@gmail.com",
      "href": "Shauryatyagi1029@gmail.com"
    },
    {
      "iconKey": "Linkedin",
      "label": "LinkedIn",
      "value": "/in/shauryatyagi",
      "href": "https://www.linkedin.com/in/shaurya-tyagi-6a7382301/"
    },
    {
      "iconKey": "Github",
      "label": "GitHub",
      "value": "@Tyagiji10",
      "href": "https://github.com/Tyagiji10"
    },
    {
      "iconKey": "MapPin",
      "label": "Location",
      "value": "India · Remote",
      "href": "#"
    }
  ],
  "footerNav": [
    {
      "id": "about",
      "label": "About"
    },
    {
      "id": "skills",
      "label": "Skills"
    },
    {
      "id": "projects",
      "label": "Projects"
    },
    {
      "id": "certifications",
      "label": "Certifications"
    },
    {
      "id": "resume",
      "label": "Resume"
    },
    {
      "id": "contact",
      "label": "Contact"
    }
  ],
  "footerSocials": [
    {
      "iconKey": "Github",
      "href": "https://github.com/shauryatyagi",
      "label": "GitHub"
    },
    {
      "iconKey": "Linkedin",
      "href": "https://linkedin.com/in/shauryatyagi",
      "label": "LinkedIn"
    },
    {
      "iconKey": "Mail",
      "href": "mailto:shaurya.tyagi@example.com",
      "label": "Email"
    }
  ],
  "footerBuiltWith": [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Motion"
  ],
  "terminalScript": [
    {
      "prompt": "$",
      "text": "whoami",
      "kind": "cmd"
    },
    {
      "text": "shaurya.tyagi — cloud & devops engineer",
      "kind": "out"
    },
    {
      "prompt": "$",
      "text": "terraform apply -auto-approve",
      "kind": "cmd"
    },
    {
      "text": "aws_eks_cluster.prod: Creating...",
      "kind": "out"
    },
    {
      "text": "Apply complete! 24 added, 0 changed, 0 destroyed.",
      "kind": "ok"
    },
    {
      "prompt": "$",
      "text": "kubectl get pods -n production",
      "kind": "cmd"
    },
    {
      "text": "api-gateway   3/3   Running   0   12d",
      "kind": "out"
    },
    {
      "text": "worker-pool   6/6   Running   0   12d",
      "kind": "out"
    },
    {
      "prompt": "$",
      "text": "echo \"let's build something great\"",
      "kind": "cmd"
    },
    {
      "text": "let's build something great",
      "kind": "ok"
    }
  ]
}