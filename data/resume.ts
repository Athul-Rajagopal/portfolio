export const resume = {
    personalInfo: {
        name: process.env.NEXT_PUBLIC_NAME || "Athul Rajagopalan P",
        role: process.env.NEXT_PUBLIC_ROLE || "Freelance Full-Stack Developer & Backend Architect",
        email: process.env.NEXT_PUBLIC_EMAIL || "athulrajagopalanp@gmail.com",
        phone: process.env.NEXT_PUBLIC_PHONE || "#",
        linkedin: process.env.NEXT_PUBLIC_LINKEDIN || "#",
        github: process.env.NEXT_PUBLIC_GITHUB || "#",
        instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "#",
        location: process.env.NEXT_PUBLIC_LOCATION || "India",
        tagline: "Building Scalable Full-Stack Systems & Custom Freelance Solutions",
        bio: "I am a Freelance Full-Stack Developer with a deep focus on Python backends and modern React frontends. I specialize in architecting scalable real-time systems, automating complex business workflows, and building personalized web solutions for clients. From high-performance APIs to sleek user interfaces, I deliver end-to-end products that drive business value.",
        resumeLink: process.env.NEXT_PUBLIC_RESUME_LINK || "/resume.pdf",
    },
    skills: {
        languages: ["Python3", "JavaScript", "SQL"],
        frameworks: ["Django", "Flask", "FastAPI", "Django REST Framework"],
        databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
        tools: ["Docker", "Git", "Selenium", "Celery", "WebSockets", "Django Channels", "Nginx", "Gunicorn", "Daphne", "AWS EC2", "Linux"],
        concepts: ["REST API Design", "Real-time Systems", "Automation", "Data Structures", "System Architecture"],
    },
    experience: [
        {
            company: "ZikraByte Solutions",
            role: "Python Developer",
            period: "June 2024 - Aug 2025",
            location: "Bengaluru, India",
            description: "Backend development, server maintenance, and automation.",
            achievements: [
                "Designed and maintained scalable backend solutions using Django and MongoDB.",
                "Optimized REST APIs, reducing response time by 30%.",
                "Implemented Selenium-based automation for government form filling, reducing manual effort by 80%.",
                "Developed real-time chat and notification features using Django Channels and WebSockets.",
                "Integrated Firebase for push notifications to improve user engagement.",
            ],
        },
        {
            company: "Techolas Technologies",
            role: "Trainee",
            period: "Dec 2020 - Aug 2021",
            location: "Kozhikode, India",
            description: "Training in Machine Learning and Data Science.",
            achievements: [
                "Developed machine learning and deep learning models using TensorFlow and Keras.",
                "Specialized in NLP tasks like spam mail detection.",
                "Gained expertise in Data Pre-processing and Exploratory Data Analysis (EDA).",
            ],
        },
    ],
    projects: [
        {
            title: "Eleganzaan CRM (Freelance)",
            tech: ["React", "TypeScript", "TailwindCSS", "Django REST", "MongoDB", "VPS"],
            description: "A personalized Customer Relationship Management system developed for a fashion brand to streamline sales and purchase operations.",
            highlights: [
                "Developed a custom full-stack solution tailored to specific business logic.",
                "Implemented secure authentication and role-based access control.",
                "Deployed and managed the application on a VPS for complete control and cost-efficiency.",
            ],
            link: "#",
            github: "#",
            // image: "#",
        },
        {
            title: "Enterprise Business Management Platform",
            tech: ["Django REST Framework", "MongoDB", "WebSockets", "Firebase", "Celery"],
            description: "A comprehensive internal business management solution designed for scalability and real-time interaction.",
            highlights: [
                "Architected backend using DRF and MongoDB.",
                "Integrated WebSockets for real-time features and Firebase for push notifications.",
                "Managed AWS-based deployment and scalability.",
            ],
            link: "#", // Confidential
            github: "#", // Confidential
            // image: "#",
        },
        {
            title: "Passport Application CRM",
            tech: ["Selenium", "Flask", "Redis", "Celery"],
            description: "A web application for streamlining U.S. passport application processes with heavy automation.",
            highlights: [
                "Developed automated task flows using Selenium and Flask.",
                "Managed async tasks with Celery and Redis for high-efficiency processing.",
            ],
            link: "#", // Live for U.S. Users
            github: "#",
            // image: "#",
        },
        {
            title: "Real-Time Gaming Platform",
            tech: ["Django", "WebSockets", "MongoDB", "Celery"],
            description: "A real-time multiplayer quiz platform featuring secure logic and instant state synchronization.",
            highlights: [
                "Designed single-player and multiplayer quiz logic with WebSocket integration.",
                "Developed user/game session APIs and optimized real-time flow.",
                "Collaborated on deployment, caching strategies, and system reliability.",
            ],
            link: "#", // Confidential
            github: "#",
            // image: "#",
        },
    ],
    services: [
        {
            title: "Full-Stack Development",
            description: "End-to-end web application development. I build modern, responsive frontends with React/Next.js and powerful backends with Django/FastAPI.",
            icon: "Code",
        },
        {
            title: "Backend Architecture & Automation",
            description: "Designing robust server-side systems with built-in automation. I integrate complex workflows (Selenium/Celery) directly into your backend architecture to save time and reduce errors.",
            icon: "Server",
        },
        {
            title: "API & Real-Time Solutions",
            description: "High-performance RESTful APIs enhanced with real-time capabilities. I implement WebSockets and Django Channels for live chat, notifications, and instant data updates.",
            icon: "Zap",
        },
        {
            title: "Frontend Services",
            description: "Crafting pixel-perfect, responsive user interfaces using React, TypeScript, and TailwindCSS. I ensure your application looks premium and works flawlessly across all devices.",
            icon: "Layout",
        },
    ],
};
