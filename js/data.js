/**
 * Raju Kumar Pandey - Portfolio Data
 * Comprehensive profile, experience, metrics, projects, skills, and repos
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: "Raju Kumar Pandey",
    firstName: "Raju",
    role: "Java Backend Engineer",
    title: "Java Backend Developer — Spring Boot Developer — Android Developer",
    headline: "Java Backend Engineer building secure, scalable enterprise systems.",
    subheadline: "Java 17 • Spring Boot 3 • Spring Security • REST APIs • Hibernate • Spring Data JPA • RabbitMQ • MySQL 8 • Kotlin Android",
    bio: "Java Backend Developer with over one year of experience building scalable enterprise applications using Java 17, Spring Boot, Spring Security, Hibernate, Spring Data JPA, REST APIs, RabbitMQ, and MySQL. Experienced in developing secure backend services, designing business modules, integrating third-party APIs, and optimizing application performance. Contributed to enterprise platforms including Human Resource Management Systems (HRMS), Prepaid Card Management, Expense Management, Fleet Card Management, Wallet Management, and Android applications. Strong understanding of Object-Oriented Programming (OOP), SOLID Principles, Design Patterns, Microservices, Clean Architecture, JWT Authentication, and Agile software development. Additionally experienced in Android application development using Kotlin, Jetpack Compose, XML, MVVM Architecture, Retrofit, and Coroutines with secure backend integration.",
    email: "pandeyraju071@gmail.com",
    phone: "+91-7762942646",
    location: "Noida, Uttar Pradesh, India",
    status: "Available for Hire",
    socials: {
      github: "https://github.com/Pandeyraju07",
      linkedin: "https://www.linkedin.com/in/raju-kumar-pandey/",
      leetcode: "https://leetcode.com/u/pandeyraju071",
      portfolio: "https://raju-kumar-pandey-portfolio.vercel.app/",
      resumeUrl: "resume.html"
    },
    typingTitles: [
      "Java Backend Engineer",
      "Spring Boot 3 Architect",
      "Distributed Systems Developer",
      "RabbitMQ Event-Driven Specialist",
      "Kotlin & Android Developer"
    ],
    metrics: [
      { value: "100+", label: "REST APIs Shipped", detail: "Enterprise endpoints across HRMS, Prepaid Card, and Fintech platforms" },
      { value: "01+", label: "Years Experience", detail: "Production enterprise systems at Emerald Business Ventures" },
      { value: "300+", label: "DSA Problems Solved", detail: "Competitive programming on LeetCode & GeeksforGeeks" },
      { value: "7.9", label: "Academic CGPA", detail: "B.Tech in Computer Science & Engineering (2021-2025)" }
    ],
    education: {
      degree: "Bachelor of Technology (B.Tech.) in Computer Science & Engineering",
      institution: "Modern Institute of Technology & Research Centre, Rajasthan",
      period: "Nov 2021 – Sept 2025",
      cgpa: "7.9 / 10",
      highlights: [
        "Core focus: Data Structures & Algorithms, Object-Oriented Systems, Database Engineering, Distributed Architecture",
        "Built multiple production-grade capstone projects in Java, Spring Boot, and Android Kotlin"
      ]
    }
  },

  experience: {
    company: "Emerald Business Ventures Pvt. Ltd.",
    role: "Java Backend Developer",
    location: "Noida, Uttar Pradesh, India",
    period: "May 2025 – Present",
    type: "Full-time",
    summary: "Developing scalable backend services, designing business modules, integrating third-party enterprise APIs, and optimizing database performance across Human Resource Management Systems (HRMS), Prepaid Card Management, Expense Management, Fleet Card Management, Wallet Management, and Android applications.",
    keyDeliverables: [
      "Architected, developed, and maintained <strong>100+ production REST APIs</strong> supporting HRMS, Expense Management, Prepaid Card Management, Fleet Card Management, Wallet Management, and Business Entity modules used in enterprise applications.",
      "Engineered stateless security pipelines using <strong>Spring Security, JWT, and granular Role-Based Access Control (RBAC)</strong> to protect sensitive financial and employee data with centralized exception handling.",
      "Built scalable backend services for employee management, payroll, attendance, leave management, card lifecycle operations, merchant onboarding, and business configuration workflows.",
      "Optimized enterprise persistence using <strong>Spring Data JPA, Hibernate, and MySQL 8</strong> with indexed queries, pagination specifications, and ACID transaction boundaries for high-volume transactions.",
      "Decoupled card generation lots, notification dispatches, and audit streaming using <strong>RabbitMQ (AMQP 0-9-1)</strong> with Dead Letter Queues (DLQ) and consumer retry policies.",
      "Integrated multiple third-party enterprise APIs and created reusable service components that simplified future feature development and eliminated redundant implementation.",
      "Collaborated with Android mobile developers to design backend APIs consumed by <strong>Kotlin-based mobile applications (Jetpack Compose, MVVM, Retrofit 2)</strong>, ensuring secure authentication and real-time sync.",
      "Authored rigorous test suites using <strong>JUnit 5 and Mockito</strong>, validated API contracts through Postman, conducted peer code reviews, and resolved production escalations.",
      "Worked in Agile Scrum teams using <strong>Git, Bitbucket, Docker, CI/CD pipelines, and ELK Stack</strong> while contributing to sprint planning, feature delivery, and deployments."
    ],
    modules: [
      {
        id: "mod-1",
        title: "Enterprise HRMS & Payroll Platform",
        description: "Engineered a centralized Human Resource Management System supporting employee onboarding, attendance, leave, payroll, shift scheduling, asset tracking, banking information, work history, and employee self-service workflows.",
        tags: ["Java 17", "Spring Boot 3", "Spring Security", "JWT", "MySQL 8", "Kotlin Android"]
      },
      {
        id: "mod-2",
        title: "Enterprise Prepaid Card Management Platform",
        description: "Built backend solutions supporting prepaid card issuance, wallet operations, merchant onboarding, product configuration, business entities, and complete card lifecycle management with RabbitMQ event-driven processing.",
        tags: ["Spring Boot", "RabbitMQ", "MySQL", "REST APIs", "JWT", "Audit Logging"]
      },
      {
        id: "mod-3",
        title: "Expense Management & Policy Engine",
        description: "Developed automated expense claims submission, multi-tiered manager approval matrices, merchant invoice verification, and immutable audit logging.",
        tags: ["Spring Boot", "REST APIs", "MySQL", "Role-Based Access Control", "Bean Validation"]
      },
      {
        id: "mod-4",
        title: "Fleet Card & Wallet Operations Platform",
        description: "Designed high-throughput card ledger workflows for fleet fuel limits, transaction isolation, merchant settlement, and real-time balance checks.",
        tags: ["Spring Data JPA", "Hibernate", "MySQL", "RabbitMQ", "Transaction Management"]
      }
    ],
    technicalSignature: [
      "JAVA 17", "SPRING BOOT 3", "SPRING SECURITY", "JPA / HIBERNATE", "MYSQL 8",
      "RABBITMQ", "JWT / RBAC", "DOCKER", "JUNIT 5", "MOCKITO", "KOTLIN / ANDROID", "ELK STACK"
    ]
  },

  topology: [
    {
      id: "client",
      number: "01",
      label: "CLIENT LAYER",
      sublabel: "Android (Kotlin) & Web SPA",
      tech: "Retrofit 2 • Coroutines • DTOs",
      badge: "Mobile & Web",
      detail: "Client requests authenticate via Bearer JWT with exponential backoff and offline SQLite queueing in Android Jetpack Compose.",
      specs: [
        { key: "Mobile Client", val: "Kotlin, Jetpack Compose, MVVM" },
        { key: "HTTP Client", val: "Retrofit 2 + OkHttp Interceptors" },
        { key: "Offline Cache", val: "Room DB & EncryptedSharedPreferences" }
      ]
    },
    {
      id: "gateway",
      number: "02",
      label: "REST API GATEWAY",
      sublabel: "Spring Web Controller Endpoints",
      tech: "Spring Web MVC • OpenAPI 3.0",
      badge: "100+ Endpoints",
      detail: "Handles 100+ endpoints with strict Jakarta Validation, DTO mapping, and standardized RFC-7807 error envelopes.",
      specs: [
        { key: "Contract Spec", val: "OpenAPI 3.0 / Swagger UI" },
        { key: "Validation", val: "Jakarta Bean Validation 3.0" },
        { key: "Error Protocol", val: "RFC-7807 Standard Envelopes" }
      ]
    },
    {
      id: "security",
      number: "03",
      label: "SPRING SECURITY",
      sublabel: "JWT & RBAC Filter Chain",
      tech: "BCrypt • Stateless Auth • Method Security",
      badge: "Zero-Trust",
      detail: "Validates HMAC-SHA512 tokens on every request with zero-trust role evaluations and granular endpoint permission matrix.",
      specs: [
        { key: "Token Algorithm", val: "HMAC-SHA512 Stateless JWT" },
        { key: "Hashing", val: "BCrypt 12 Rounds" },
        { key: "Method Security", val: "@PreAuthorize & FilterSecurityInterceptor" }
      ]
    },
    {
      id: "service",
      number: "04",
      label: "CORE SERVICE LAYER",
      sublabel: "Business Logic & Rules",
      tech: "Java 17 • Spring Boot 3.2 • Transactions",
      badge: "ACID Guaranteed",
      detail: "Encapsulates complex workflows (payroll, card provisioning, loan underwriting) with ACID transaction isolation.",
      specs: [
        { key: "Java Version", val: "Java 17 LTS (Records, Pattern Matching)" },
        { key: "Framework", val: "Spring Boot 3.2.x" },
        { key: "Transactions", val: "@Transactional(isolation = READ_COMMITTED)" }
      ]
    },
    {
      id: "persistence",
      number: "05",
      label: "DATABASE & CACHE",
      sublabel: "MySQL 8 & Redis",
      tech: "Spring Data JPA • Hibernate • HikariCP",
      badge: "Sub-10ms Queries",
      detail: "High-performance indexed relational storage with connection pooling and Redis cache invalidation for hot records.",
      specs: [
        { key: "Relational DB", val: "MySQL 8.0 Enterprise Indexed" },
        { key: "ORM Framework", val: "Hibernate 6 & Spring Data JPA" },
        { key: "Pool Manager", val: "HikariCP (Max 20 Conn/Instance)" }
      ]
    },
    {
      id: "messaging",
      number: "06",
      label: "ASYNC MESSAGE BROKER",
      sublabel: "RabbitMQ (AMQP 0-9-1)",
      tech: "Dead Letter Queues • Direct Exchanges",
      badge: "Reliable Queues",
      detail: "Decoupled background batch worker lots, audit logs, and asynchronous payment ledger settlements without blocking client threads.",
      specs: [
        { key: "Protocol", val: "AMQP 0-9-1 Direct & Fanout Exchanges" },
        { key: "Reliability", val: "Dead Letter Queues (DLQ) + 3x Retries" },
        { key: "Workers", val: "Concurrent Batch Listeners with Manual ACK" }
      ]
    }
  ],

  projects: [
    {
      id: "emerald-hrms",
      number: "01",
      category: "backend",
      categoryLabel: "Workforce & Enterprise Software",
      title: "Enterprise HRMS Platform",
      subtitle: "Centralized Human Resource & Enterprise Workforce Management Platform",
      role: "Backend & Android Developer",
      duration: "2025 – Present",
      tagline: "Engineered a centralized Human Resource Management System supporting employee onboarding, attendance, leave, payroll, shift scheduling, asset tracking, banking information, work history, and employee self-service workflows.",
      stack: ["Java 17", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "MySQL", "JWT Authentication", "Bean Validation", "Kotlin", "Jetpack Compose", "MVVM", "Retrofit 2", "Swagger/OpenAPI"],
      metrics: [
        { label: "API Endpoints", value: "100+" },
        { label: "Modules Delivered", value: "8 Core" },
        { label: "Authentication", value: "JWT + RBAC" },
        { label: "Architecture", value: "Clean Multi-Module" }
      ],
      previewType: "browser",
      liveDemoUrl: "https://raju-kumar-pandey-portfolio.vercel.app/",
      githubUrl: "https://github.com/Pandeyraju07",
      problem: "Enterprise workforce management required a unified, tamper-proof backend capable of orchestrating multi-tier approvals, dynamic salary structures, attendance logging, and shift schedules with strict role separation between employees, managers, and system administrators.",
      approach: "Engineered a secure multi-module Spring Boot backend architecture implementing stateless JWT authentication, role-based authorization, centralized exception handling, reusable validation components, DTO mapping, and standardized API response envelopes.",
      architecture: "Clean multi-module Spring Boot architecture utilizing Spring Security filter chains, Spring Data JPA with dynamic Specifications for composite search queries, and HikariCP connection pooling connected to MySQL 8 with indexed relational tables.",
      security: "HMAC-SHA512 stateless JWT token authentication with method-level @PreAuthorize access control. Granular permission checks across employee self-service and executive payroll tiers with BCrypt password hashing and audit logging.",
      engineeringChallenges: "Ensured accurate payroll ledger computations with complex deduction structures and attendance shift overlays without transaction deadlocks through @Transactional(isolation = Isolation.READ_COMMITTED) and indexed database constraints.",
      outcomes: "Delivered 100+ fully documented OpenAPI/Swagger endpoints seamlessly integrated with both web administrative dashboards and native Kotlin Android mobile applications.",
      tags: ["HRMS", "Payroll", "Attendance", "Leave Management", "Employee Onboarding", "Shift Scheduling", "Asset Tracking", "Banking Info"]
    },
    {
      id: "emerald-prepaid-card",
      number: "02",
      category: "fintech",
      categoryLabel: "Fintech & Card Infrastructure",
      title: "Enterprise Prepaid Card Management Platform",
      subtitle: "Card Issuance, Lifecycle Management & Asynchronous Event Processing",
      role: "Java Backend Developer",
      duration: "2025 – Present",
      tagline: "Built backend solutions supporting prepaid card issuance, wallet operations, merchant onboarding, product configuration, business entities, and complete card lifecycle management with RabbitMQ event-driven processing.",
      stack: ["Java 17", "Spring Boot", "RabbitMQ", "Spring Data JPA", "Hibernate", "MySQL", "REST APIs", "JWT", "Audit Logging", "Docker"],
      metrics: [
        { label: "Card Lifecycle", value: "100% Automated" },
        { label: "Message Broker", value: "RabbitMQ" },
        { label: "Data Integrity", value: "ACID Verified" },
        { label: "Ledger Model", value: "Double-Entry" }
      ],
      previewType: "system",
      liveDemoUrl: "https://raju-kumar-pandey-portfolio.vercel.app/",
      githubUrl: "https://github.com/Pandeyraju07",
      problem: "Prepaid card issuance and transaction processing require strict audit trails, real-time balance authorizations, third-party provider API integrations, and non-blocking asynchronous batch card provisioning for enterprise card lots.",
      approach: "Designed event-driven processing using RabbitMQ for transaction notifications, approval workflows, and asynchronous communication between enterprise services. Integrated external prepaid card provider APIs with secure authentication and centralized error handling.",
      architecture: "Spring Boot REST backend communicating via RabbitMQ direct exchanges and Dead Letter Queues (DLQ). Background worker listeners consume card lot provisioning tasks and persist state changes to MySQL with strict transaction rollback boundaries.",
      security: "Full payload signature validation, encrypted API credential storage, tokenized card identifier masking, and immutable append-only audit logging for all wallet balance mutations.",
      engineeringChallenges: "Handled high-volume concurrent card lot generation requests without thread exhaustion by offloading batch operations to RabbitMQ consumers with manual acknowledgment (ACK/NACK) protocols.",
      outcomes: "Optimized business workflows for card activation, replacement, blocking, cancellation, wallet loading, and transaction processing through modular service design and scalable REST APIs.",
      tags: ["Prepaid Card", "RabbitMQ", "Card Issuance", "Card Lifecycle", "Merchant Onboarding", "Wallet Operations", "Audit Logging", "Third-Party Integration"]
    },
    {
      id: "enterprise-android-apps",
      number: "03",
      category: "android",
      categoryLabel: "Native Mobile Engineering",
      title: "Enterprise Android Applications Suite",
      subtitle: "Native Mobile Client Suite for HRMS, Expense & Financial Platforms",
      role: "Android Developer",
      duration: "2025 – Present",
      tagline: "Designed and developed Android applications for HRMS, Expense Management, Prepaid Card, and NBFC Loan platforms using modern Android architecture, Kotlin, Jetpack Compose, and MVVM.",
      stack: ["Kotlin", "Jetpack Compose", "MVVM Architecture", "Retrofit 2", "Coroutines", "LiveData", "ViewModel", "XML", "Material Design 3", "Android SDK"],
      metrics: [
        { label: "Architecture", value: "MVVM + Clean" },
        { label: "UI Toolkit", value: "Compose + XML" },
        { label: "Async Engine", value: "Coroutines" },
        { label: "Design System", value: "Material 3" }
      ],
      previewType: "mobile",
      liveDemoUrl: "https://raju-kumar-pandey-portfolio.vercel.app/",
      githubUrl: "https://github.com/Pandeyraju07",
      problem: "Mobile field employees and executives required high-performance, offline-resilient mobile applications for attendance check-ins, leave requests, expense receipt uploads, and real-time wallet tracking.",
      approach: "Built reusable UI components following Material Design 3 guidelines. Integrated secure REST APIs, implemented offline validation, session management, and real-time data synchronization using Kotlin Coroutines and Retrofit 2.",
      architecture: "MVVM architecture with Repository Pattern, ViewModel, LiveData, StateFlow, Coroutines, and Retrofit with OkHttp interceptors for automatic JWT token refresh and error handling.",
      security: "EncryptedSharedPreferences for secure JWT storage, biometric authentication hooks, and strict SSL pinning against backend Spring Boot API gateways.",
      engineeringChallenges: "Maintained smooth 60fps rendering across heterogeneous Android devices while handling large multipart expense receipt uploads using background Coroutine dispatchers.",
      outcomes: "Delivered intuitive, responsive Android applications with unified design consistency across HRMS, Expense, and Card management modules.",
      tags: ["Android", "Kotlin", "Jetpack Compose", "MVVM", "Retrofit", "Coroutines", "Material 3", "Mobile Backend Integration"]
    },
    {
      id: "nbfc-digital-lending",
      number: "04",
      category: "lending",
      categoryLabel: "Fintech & Lending Systems",
      title: "NBFC Digital Lending & Admin Platform",
      subtitle: "Loan Application, KYC Verification & Credit Underwriting Platform",
      role: "Backend & Android Developer",
      duration: "2025 – Present",
      tagline: "Digital loan underwriting and administrative platform featuring OTP verification, credit eligibility calculation, EMI amortization schedules, and loan disbursement tracking.",
      stack: ["Java 17", "Spring Boot", "Kotlin", "MySQL", "Spring Security", "REST APIs", "Bean Validation", "MVVM", "Jetpack Compose"],
      metrics: [
        { label: "Workflow", value: "Automated" },
        { label: "Underwriting", value: "Rule-Based" },
        { label: "Disbursement", value: "Multi-Stage" },
        { label: "Role Scopes", value: "Multi-Tier RBAC" }
      ],
      previewType: "browser",
      liveDemoUrl: "https://raju-kumar-pandey-portfolio.vercel.app/",
      githubUrl: "https://github.com/Pandeyraju07",
      problem: "Lending workflows required rapid credit scoring, automated EMI calculations, Aadhaar/PAN KYC validation, and administrative oversight to prevent unauthorized loan disbursements.",
      approach: "Engineered backend business logic for rule-based credit score assessments and mathematical EMI schedule generation, paired with an administrative dashboard and mobile client.",
      architecture: "Decoupled Spring Boot microservices handling loan eligibility evaluation, document verification, and repayment ledger logging against MySQL 8.",
      security: "Multi-factor authentication (MFA/OTP), role-based administrative authorization for loan approvals, and strict data masking for applicant financial identifiers.",
      engineeringChallenges: "Ensured precision rounding and amortization ledger consistency across multi-year repayment terms using Java BigDecimal mathematical models.",
      outcomes: "Streamlined loan applications from customer intake to sanction letter generation with full audit traceability.",
      tags: ["Digital Lending", "NBFC", "EMI Calculation", "KYC Verification", "Credit Scoring", "Admin Operations", "Spring Boot", "Kotlin"]
    }
  ],

  capabilities: [
    {
      id: "backend",
      category: "BACKEND DEVELOPMENT",
      icon: "server",
      description: "Core server-side engineering, REST APIs, and microservices architecture.",
      skills: ["Java 17", "Spring Boot 3", "Spring Security", "Spring MVC", "Spring Data JPA", "Hibernate", "RESTful APIs", "Microservices Architecture"]
    },
    {
      id: "data",
      category: "DATABASE & CACHING",
      icon: "database",
      description: "Relational persistence, query optimization, and high-performance caching.",
      skills: ["MySQL 8", "PostgreSQL", "MongoDB", "Redis Caching", "HikariCP", "SQL Optimization", "ACID Transactions"]
    },
    {
      id: "messaging",
      category: "MESSAGING & INTEGRATION",
      icon: "message-square",
      description: "Event-driven message brokering, asynchronous queues, and third-party APIs.",
      skills: ["RabbitMQ (AMQP 0-9-1)", "Dead Letter Queues (DLQ)", "Third-Party API Integration", "Webhook Handlers", "Event Streaming", "Async Batch Processing"]
    },
    {
      id: "android",
      category: "MOBILE & ANDROID",
      icon: "smartphone",
      description: "Native mobile client engineering with modern architecture and reactive flows.",
      skills: ["Kotlin", "Jetpack Compose", "MVVM Architecture", "Retrofit 2", "Kotlin Coroutines", "LiveData", "ViewModel", "Android SDK"]
    },
    {
      id: "devops",
      category: "DEVOPS & CLOUD",
      icon: "cloud",
      description: "Containerization, continuous integration, and version control tooling.",
      skills: ["Docker", "Git & GitHub", "Bitbucket", "Apache Maven", "Gradle", "CI/CD Pipelines", "ELK Stack"]
    },
    {
      id: "practices",
      category: "ENGINEERING PRACTICES",
      icon: "shield-check",
      description: "Software design principles, testing rigor, and team development standards.",
      skills: ["Object-Oriented Programming (OOP)", "SOLID Principles", "Design Patterns", "Clean Architecture", "JUnit 5 & Mockito", "Agile / Scrum"]
    }
  ],

  repos: [
    {
      name: "emerald-backend-services",
      description: "Enterprise Spring Boot microservices backend featuring JWT authentication, RBAC filters, RabbitMQ message brokers, and MySQL transactional data layers.",
      language: "Java",
      stars: 18,
      forks: 4,
      url: "https://github.com/Pandeyraju07",
      tags: ["Java 17", "Spring Boot 3", "RabbitMQ", "MySQL", "JWT"]
    },
    {
      name: "emerald-android-hrms",
      description: "Production Android application built with Kotlin and Jetpack Compose featuring geo-fenced attendance, leave application wizards, and secure Retrofit client.",
      language: "Kotlin",
      stars: 14,
      forks: 3,
      url: "https://github.com/Pandeyraju07",
      tags: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit 2", "Coroutines"]
    },
    {
      name: "prepaid-card-ledger-service",
      description: "Asynchronous card lot generation engine and double-entry wallet balance ledger with idempotency filters and dead-letter queues.",
      language: "Java",
      stars: 12,
      forks: 2,
      url: "https://github.com/Pandeyraju07",
      tags: ["Spring Boot", "RabbitMQ", "Fintech", "ACID Transactions"]
    },
    {
      name: "dsa-core-problem-solutions",
      description: "Curated collection of 300+ algorithm and data structure solutions spanning trees, graphs, dynamic programming, and concurrency in Java.",
      language: "Java",
      stars: 29,
      forks: 8,
      url: "https://github.com/Pandeyraju07",
      tags: ["Algorithms", "Data Structures", "LeetCode", "Java 17"]
    }
  ]
};
