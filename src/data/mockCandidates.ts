import { Candidate, SearchFilters } from '../types/candidate';
import {
  FRESHER_STUDENT_CANDIDATES,
  FRESHER_COLLEGES,
  FRESHER_SKILLS,
  FRESHER_LOCATIONS,
  FRESHER_DESIGNATIONS
} from './fresherStudents';

import avatarPriya from '../assets/images/candidate_avatar_priya_1791364575834.jpg';
import avatarRahul from '../assets/images/candidate_avatar_rahul_1791364586951.jpg';
import avatarAnanya from '../assets/images/candidate_avatar_ananya_1791364598164.jpg';
import avatarArjun from '../assets/images/candidate_avatar_arjun_1791364608425.jpg';

export const INITIAL_CANDIDATES: Candidate[] = [
  {
    id: 'cand-001',
    name: 'Priya Sharma',
    avatar: avatarPriya,
    designation: 'Senior Java Backend Engineer',
    currentCompany: 'FinTech Innovations Pvt Ltd',
    totalExperienceYears: 5.5,
    currentCtcLpa: 18.5,
    expectedCtcLpa: 24.0,
    noticePeriodDays: 15,
    noticeStatusText: 'Serving Notice (15 Days left)',
    currentLocation: 'Bengaluru',
    preferredLocations: ['Bengaluru', 'Pune', 'Hyderabad', 'Remote'],
    openToRelocate: true,
    workMode: 'Hybrid',
    primarySkills: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'PostgreSQL', 'Docker'],
    secondarySkills: ['AWS', 'Redis', 'Kubernetes', 'JUnit', 'Hibernate'],
    degree: 'B.Tech',
    specialization: 'Computer Science & Engineering',
    college: 'National Institute of Technology (NIT) Surathkal',
    isTier1College: true,
    yearOfPassing: 2020,
    age: 27,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 1,
    industry: 'FinTech & Banking',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    resumeHeadline: 'Senior Java Backend Developer with 5.5+ years building high-throughput low-latency payment processing pipelines handling 10M+ daily events.',
    summary: 'Experienced software engineer focused on distributed systems, Spring Boot microservices, Kafka event queues, and cloud-native architecture. Lead developer on multi-currency settlement engine.',
    experienceHistory: [
      {
        role: 'Senior Software Engineer',
        company: 'FinTech Innovations Pvt Ltd',
        duration: '2022 - Present (2.8 yrs)',
        description: 'Architected and deployed payment gateway microservices on AWS EKS with zero downtime. Optimized database connection pooling decreasing p99 latency by 42%.'
      },
      {
        role: 'Software Engineer',
        company: 'Tata Consultancy Services (TCS)',
        duration: '2020 - 2022 (2 yrs)',
        description: 'Developed RESTful services in Spring MVC for tier-1 European banking client. Implemented OAuth2 and JWT authorization tokens.'
      }
    ],
    projects: [
      {
        title: 'Real-time Fraud Detection Engine',
        technologies: ['Java 17', 'Spring Boot', 'Kafka Streams', 'Redis', 'PostgreSQL'],
        description: 'Built stream processing rules engine analyzing card swipe transactions within 60ms.'
      },
      {
        title: 'Microservices Decomposition',
        technologies: ['Docker', 'Kubernetes', 'gRPC', 'Spring Cloud Gateway'],
        description: 'Migrated monolithic banking monolith into 12 scalable bounded-context microservices.'
      }
    ],
    certifications: ['AWS Certified Solutions Architect Associate', 'Oracle Certified Java SE 11 Developer']
  },
  {
    id: 'cand-002',
    name: 'Rahul Verma',
    avatar: avatarRahul,
    designation: 'Tech Lead / Staff Full Stack Developer',
    currentCompany: 'Swiggy',
    totalExperienceYears: 8.2,
    currentCtcLpa: 36.0,
    expectedCtcLpa: 44.0,
    noticePeriodDays: 30,
    noticeStatusText: '30 Days Notice Period',
    currentLocation: 'Bengaluru',
    preferredLocations: ['Bengaluru', 'Remote'],
    openToRelocate: false,
    workMode: 'Hybrid',
    primarySkills: ['React', 'Node.js', 'TypeScript', 'Java', 'Next.js', 'System Design'],
    secondarySkills: ['GraphQL', 'AWS', 'MongoDB', 'Redis', 'CI/CD'],
    degree: 'B.Tech',
    specialization: 'Information Technology',
    college: 'Indian Institute of Information Technology (IIIT) Allahabad',
    isTier1College: true,
    yearOfPassing: 2017,
    age: 31,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 3,
    industry: 'Product / E-Commerce',
    email: 'rahul.verma@example.com',
    phone: '+91 98111 23456',
    resumeHeadline: 'Tech Lead with 8+ years experience scaling customer-facing web platforms, micro-frontends, and Node/Java backend services.',
    summary: 'Led a squad of 8 engineers delivering the checkout and restaurant partner platform. Passionate about web performance (Core Web Vitals), clean architecture, and developer tooling.',
    experienceHistory: [
      {
        role: 'Technical Lead',
        company: 'Swiggy',
        duration: '2021 - Present (3.5 yrs)',
        description: 'Headed the restaurant onboarding web experience. Reduced bounce rate by 18% via server-side rendering and asset prefetching.'
      },
      {
        role: 'Senior Software Engineer',
        company: 'Flipkart',
        duration: '2019 - 2021 (2.2 yrs)',
        description: 'Maintained checkout flow during Big Billion Days. Handled 45,000 requests/sec with Node.js and Redis cache layer.'
      }
    ],
    projects: [
      {
        title: 'Micro-Frontend Architecture Migration',
        technologies: ['React 18', 'Module Federation', 'Webpack 5', 'TypeScript'],
        description: 'Enabled 4 autonomous feature teams to deploy independently without cross-repository release bottlenecks.'
      }
    ],
    certifications: ['AWS Certified Developer Associate']
  },
  {
    id: 'cand-003',
    name: 'Ananya Deshmukh',
    avatar: avatarAnanya,
    designation: 'Full Stack Engineer (React + Spring Boot)',
    currentCompany: 'Infosys Ltd',
    totalExperienceYears: 3.8,
    currentCtcLpa: 11.2,
    expectedCtcLpa: 16.5,
    noticePeriodDays: 0,
    noticeStatusText: 'Immediate Joiner',
    currentLocation: 'Pune',
    preferredLocations: ['Pune', 'Mumbai', 'Bengaluru', 'Remote'],
    openToRelocate: true,
    workMode: 'Flexible',
    primarySkills: ['Java', 'Spring Boot', 'React', 'JavaScript', 'SQL', 'REST API'],
    secondarySkills: ['Tailwind CSS', 'Redux Toolkit', 'Git', 'Maven', 'MySQL'],
    degree: 'B.E.',
    specialization: 'Computer Technology',
    college: 'Pune Institute of Computer Technology (PICT)',
    isTier1College: false,
    yearOfPassing: 2021,
    age: 25,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 1,
    industry: 'IT Services & Consulting',
    email: 'ananya.deshmukh@example.com',
    phone: '+91 97654 32198',
    resumeHeadline: 'Immediate Joiner with 3.8 years building enterprise portals with React frontend and Java Spring Boot microservices.',
    summary: 'Hands-on full-stack developer with immediate availability. Experienced with responsive UI creation, RESTful API design, Hibernate ORM, and automated unit testing.',
    experienceHistory: [
      {
        role: 'Software Engineer',
        company: 'Infosys Ltd',
        duration: '2021 - 2024 (3.5 yrs)',
        description: 'Built customer onboarding portal for a major UK telecommunications provider. Delivered 25+ reusable React UI components.'
      }
    ],
    projects: [
      {
        title: 'Customer Self-Service Dashboard',
        technologies: ['React', 'Spring Boot', 'MySQL', 'JWT Auth'],
        description: 'Reduced customer support call volume by 30% through automated bill payment and self-care ticketing.'
      }
    ],
    certifications: ['Spring Professional Certified 2023']
  },
  {
    id: 'cand-004',
    name: 'Arjun Nambiar',
    avatar: avatarArjun,
    designation: 'Senior DevOps & Cloud Architect',
    currentCompany: 'Razorpay',
    totalExperienceYears: 6.8,
    currentCtcLpa: 28.0,
    expectedCtcLpa: 35.0,
    noticePeriodDays: 30,
    noticeStatusText: '30 Days Notice Period',
    currentLocation: 'Bengaluru',
    preferredLocations: ['Bengaluru', 'Hyderabad', 'Remote'],
    openToRelocate: false,
    workMode: 'Remote',
    primarySkills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD', 'Linux'],
    secondarySkills: ['Prometheus', 'Grafana', 'Python', 'Helm', 'ArgoCD', 'Ansible'],
    degree: 'B.Tech',
    specialization: 'Electronics & Communication',
    college: 'Vellore Institute of Technology (VIT)',
    isTier1College: false,
    yearOfPassing: 2018,
    age: 29,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 2,
    industry: 'FinTech & SaaS',
    email: 'arjun.nambiar@example.com',
    phone: '+91 99000 88776',
    resumeHeadline: 'Cloud & DevOps Lead with 6.8 yrs managing Kubernetes clusters, Infrastructure as Code with Terraform, and zero-trust security.',
    summary: 'Specialized in multi-region AWS cloud architectures, automated deployment pipelines (GitHub Actions/ArgoCD), and site reliability engineering for fintech workloads.',
    experienceHistory: [
      {
        role: 'Lead DevOps Engineer',
        company: 'Razorpay',
        duration: '2022 - Present (2.6 yrs)',
        description: 'Managed 24 production Kubernetes clusters hosting 150+ microservices with 99.99% uptime SLA.'
      },
      {
        role: 'DevOps Engineer',
        company: 'Cognizant',
        duration: '2018 - 2022 (4 yrs)',
        description: 'Automated infrastructure provisioning using Terraform and CloudFormation.'
      }
    ],
    projects: [
      {
        title: 'GitOps Continuous Delivery Pipeline',
        technologies: ['Kubernetes', 'ArgoCD', 'Terraform', 'AWS EKS', 'Datadog'],
        description: 'Cut developer release lead times from 2 days to 15 minutes with automated blue-green rollouts.'
      }
    ],
    certifications: ['Certified Kubernetes Administrator (CKA)', 'AWS Certified DevOps Engineer Professional']
  },
  {
    id: 'cand-005',
    name: 'Vikramaditya Sengupta',
    avatar: '',
    designation: 'Java Backend Developer (Spring / Microservices)',
    currentCompany: 'Oracle India',
    totalExperienceYears: 4.2,
    currentCtcLpa: 16.0,
    expectedCtcLpa: 21.0,
    noticePeriodDays: 15,
    noticeStatusText: 'Serving Notice (15 Days left)',
    currentLocation: 'Hyderabad',
    preferredLocations: ['Hyderabad', 'Bengaluru', 'Remote'],
    openToRelocate: true,
    workMode: 'Hybrid',
    primarySkills: ['Java', 'Spring Boot', 'Hibernate', 'Microservices', 'Oracle DB', 'Kafka'],
    secondarySkills: ['Docker', 'Maven', 'Elasticsearch', 'REST API', 'Git'],
    degree: 'B.Tech',
    specialization: 'Computer Science',
    college: 'Jawaharlal Nehru Technological University (JNTU)',
    isTier1College: false,
    yearOfPassing: 2021,
    age: 26,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 4,
    industry: 'Enterprise Software',
    email: 'vikram.sengupta@example.com',
    phone: '+91 98450 12345',
    resumeHeadline: 'Java Engineer with 4.2 years building multi-tenant SaaS services and enterprise transaction backends.',
    summary: 'Proficient in Java 11/17, Spring Boot, Spring Security, JPA/Hibernate, and distributed transactions. Active contributor to internal developer productivity tools.',
    experienceHistory: [
      {
        role: 'Senior Applications Developer',
        company: 'Oracle India',
        duration: '2022 - Present (2.5 yrs)',
        description: 'Built ERP core data synchronization microservices connecting cloud to on-prem databases.'
      }
    ],
    projects: [
      {
        title: 'Bulk Data Reconciliation Engine',
        technologies: ['Java', 'Spring Batch', 'Kafka', 'Oracle PL/SQL'],
        description: 'Processed 5M records in under 12 minutes with parallel chunk processing.'
      }
    ],
    certifications: ['Oracle Certified Associate, Java SE 8 Programmer']
  },
  {
    id: 'cand-006',
    name: 'Sneha Kulkarni',
    avatar: '',
    designation: 'Lead Frontend Engineer (React / TypeScript)',
    currentCompany: 'Zomato',
    totalExperienceYears: 6.0,
    currentCtcLpa: 26.5,
    expectedCtcLpa: 33.0,
    noticePeriodDays: 30,
    noticeStatusText: '30 Days Notice Period',
    currentLocation: 'Gurgaon',
    preferredLocations: ['Gurgaon', 'Delhi NCR', 'Noida', 'Remote'],
    openToRelocate: false,
    workMode: 'Hybrid',
    primarySkills: ['React', 'TypeScript', 'Next.js', 'Redux', 'Tailwind CSS', 'Web Performance'],
    secondarySkills: ['GraphQL', 'Jest', 'Cypress', 'Vite', 'HTML5/CSS3'],
    degree: 'B.Tech',
    specialization: 'Information Technology',
    college: 'Delhi Technological University (DTU)',
    isTier1College: true,
    yearOfPassing: 2019,
    age: 28,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 2,
    industry: 'Product / E-Commerce',
    email: 'sneha.kulkarni@example.com',
    phone: '+91 99100 44556',
    resumeHeadline: 'Senior UI/Frontend Lead with 6 years experience building modern high-scale web apps, design systems, and PWA experiences.',
    summary: 'Design systems advocate and performance evangelist. Led the unified component library used by 40+ web apps across web and mobile web.',
    experienceHistory: [
      {
        role: 'Lead Frontend Developer',
        company: 'Zomato',
        duration: '2022 - Present (2.7 yrs)',
        description: 'Revamped the dining out booking funnel improving conversion by 14%.'
      }
    ],
    projects: [
      {
        title: 'Enterprise Design System & UI Kit',
        technologies: ['React', 'TypeScript', 'Storybook', 'Tailwind CSS'],
        description: 'Created 60+ fully accessible, accessible WCAG AA compliant components.'
      }
    ],
    certifications: ['Meta Certified Front-End Developer']
  },
  {
    id: 'cand-007',
    name: 'Tanmay Bhattacharya',
    avatar: '',
    designation: 'Associate Software Engineer (Graduate 2024)',
    currentCompany: 'Wipro Limited',
    totalExperienceYears: 0.8,
    currentCtcLpa: 5.5,
    expectedCtcLpa: 8.5,
    noticePeriodDays: 0,
    noticeStatusText: 'Immediate Joiner',
    currentLocation: 'Kolkata',
    preferredLocations: ['Bengaluru', 'Pune', 'Hyderabad', 'Kolkata', 'Remote'],
    openToRelocate: true,
    workMode: 'On-site',
    primarySkills: ['Java', 'SQL', 'Spring Boot', 'Data Structures', 'Python'],
    secondarySkills: ['JavaScript', 'HTML/CSS', 'Git', 'Linux'],
    degree: 'B.Tech',
    specialization: 'Computer Science',
    college: 'Jadavpur University',
    isTier1College: true,
    yearOfPassing: 2024,
    age: 22,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 1,
    industry: 'IT Services & Consulting',
    email: 'tanmay.bhattacharya@example.com',
    phone: '+91 98300 77665',
    resumeHeadline: '2024 Computer Science Graduate with strong fundamentals in Java, Data Structures, Algorithms, and Object-Oriented Design.',
    summary: 'Eager 2024 fresher with campus training at Wipro. Solid problem-solving skills (Solved 450+ LeetCode problems), strong grasp of Spring Boot and relational databases.',
    experienceHistory: [
      {
        role: 'Project Engineer Intern',
        company: 'Wipro Limited',
        duration: '2024 - Present (8 mos)',
        description: 'Trained on Java Enterprise development and participated in internal client pilot projects.'
      }
    ],
    projects: [
      {
        title: 'Hospital Management System',
        technologies: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf'],
        description: 'Final year capstone project managing OPD tokens and patient appointment scheduling.'
      }
    ],
    certifications: ['HackerRank Java 5-Star Badge']
  },
  {
    id: 'cand-008',
    name: 'Kavita Menon',
    avatar: '',
    designation: 'Data Engineer / Big Data Specialist',
    currentCompany: 'Mu Sigma Inc',
    totalExperienceYears: 4.8,
    currentCtcLpa: 15.0,
    expectedCtcLpa: 21.0,
    noticePeriodDays: 30,
    noticeStatusText: '30 Days Notice Period',
    currentLocation: 'Chennai',
    preferredLocations: ['Chennai', 'Bengaluru', 'Remote'],
    openToRelocate: true,
    workMode: 'Hybrid',
    primarySkills: ['Python', 'SQL', 'Apache Spark', 'AWS', 'Data Pipelines', 'Airflow'],
    secondarySkills: ['Snowflake', 'PostgreSQL', 'Docker', 'PySpark', 'dbt'],
    degree: 'M.Tech',
    specialization: 'Data Analytics',
    college: 'College of Engineering Guindy (Anna University)',
    isTier1College: true,
    yearOfPassing: 2020,
    age: 27,
    minEducationLevel: 'Post Graduate',
    lastActiveDaysAgo: 5,
    industry: 'Analytics & Big Data',
    email: 'kavita.menon@example.com',
    phone: '+91 94440 22334',
    resumeHeadline: 'Data Engineer with 4.8 years designing ETL/ELT pipelines, Apache Airflow DAGs, and Snowflake data warehouses.',
    summary: 'Built scalable batch and streaming pipelines processing 2TB daily analytics data for Fortune 50 retail clients.',
    experienceHistory: [
      {
        role: 'Senior Data Engineer',
        company: 'Mu Sigma Inc',
        duration: '2021 - Present (3.5 yrs)',
        description: 'Orchestrated 80+ data pipelines using Apache Airflow and AWS Glue.'
      }
    ],
    projects: [
      {
        title: 'Omnichannel Customer 360 Data Lake',
        technologies: ['PySpark', 'AWS S3', 'Snowflake', 'Airflow'],
        description: 'Unified POS store receipts and ecommerce web events into single analytical model.'
      }
    ],
    certifications: ['Snowflake SnowPro Core Certified', 'AWS Certified Data Analytics Specialty']
  },
  {
    id: 'cand-009',
    name: 'Rohan Joshi',
    avatar: '',
    designation: 'Senior QA Automation Engineer (Java + Selenium)',
    currentCompany: 'Accenture',
    totalExperienceYears: 5.0,
    currentCtcLpa: 13.5,
    expectedCtcLpa: 18.0,
    noticePeriodDays: 15,
    noticeStatusText: 'Serving Notice (15 Days left)',
    currentLocation: 'Pune',
    preferredLocations: ['Pune', 'Mumbai', 'Remote'],
    openToRelocate: false,
    workMode: 'Hybrid',
    primarySkills: ['Java', 'Selenium', 'TestNG', 'Cucumber BDD', 'REST Assured', 'CI/CD'],
    secondarySkills: ['Postman', 'Git', 'Jenkins', 'Jira', 'SQL'],
    degree: 'MCA',
    specialization: 'Computer Applications',
    college: 'Bharati Vidyapeeth University',
    isTier1College: false,
    yearOfPassing: 2020,
    age: 28,
    minEducationLevel: 'Post Graduate',
    lastActiveDaysAgo: 2,
    industry: 'IT Services & Consulting',
    email: 'rohan.joshi@example.com',
    phone: '+91 98220 99887',
    resumeHeadline: 'SDET / Automation Test Lead with 5 yrs crafting end-to-end regression frameworks in Java, Selenium WebDriver, and REST Assured.',
    summary: 'Automated 1,200+ test scenarios reducing manual release sign-off cycle from 4 days to 4 hours.',
    experienceHistory: [
      {
        role: 'Senior Quality Engineer',
        company: 'Accenture',
        duration: '2021 - Present (3 yrs)',
        description: 'Built hybrid keyword-driven automation framework integrated into Jenkins pipeline.'
      }
    ],
    projects: [
      {
        title: 'API Regression Test Suite',
        technologies: ['Java', 'REST Assured', 'TestNG', 'Maven'],
        description: 'Automated 400+ microservices endpoints with HTML reporting.'
      }
    ],
    certifications: ['ISTQB Certified Tester Foundation Level']
  },
  {
    id: 'cand-010',
    name: 'Deepak Choudhary',
    avatar: '',
    designation: 'Mobile Application Developer (React Native / Android)',
    currentCompany: 'PhonePe',
    totalExperienceYears: 4.5,
    currentCtcLpa: 22.0,
    expectedCtcLpa: 28.0,
    noticePeriodDays: 60,
    noticeStatusText: '60 Days Notice Period',
    currentLocation: 'Bengaluru',
    preferredLocations: ['Bengaluru', 'Delhi NCR', 'Remote'],
    openToRelocate: true,
    workMode: 'On-site',
    primarySkills: ['React Native', 'JavaScript', 'TypeScript', 'Android', 'Redux', 'Mobile Architecture'],
    secondarySkills: ['Kotlin', 'Firebase', 'GraphQL', 'iOS Swift basics', 'Jest'],
    degree: 'B.Tech',
    specialization: 'Computer Science',
    college: 'Manipal Institute of Technology',
    isTier1College: false,
    yearOfPassing: 2020,
    age: 26,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 6,
    industry: 'FinTech & Payments',
    email: 'deepak.choudhary@example.com',
    phone: '+91 97400 11223',
    resumeHeadline: 'Mobile Developer with 4.5 yrs delivering iOS & Android apps with 5M+ Play Store downloads.',
    summary: 'Specialized in cross-platform React Native development, native Android bridge modules, offline-first SQLite synchronization, and biometric authentication.',
    experienceHistory: [
      {
        role: 'Senior Software Engineer - Mobile',
        company: 'PhonePe',
        duration: '2022 - Present (2.3 yrs)',
        description: 'Core developer for merchant QR code and payment notification app module.'
      }
    ],
    projects: [
      {
        title: 'Merchant POS Audio Box & Mobile Sync',
        technologies: ['React Native', 'BLE Bluetooth', 'TypeScript', 'Native Kotlin Modules'],
        description: 'Bluetooth auto-discovery and instant voice payment confirmation.'
      }
    ],
    certifications: ['Google Associate Android Developer']
  },
  {
    id: 'cand-011',
    name: 'Meera Iyer',
    avatar: '',
    designation: 'Technical Product Manager',
    currentCompany: 'Paytm',
    totalExperienceYears: 7.2,
    currentCtcLpa: 32.0,
    expectedCtcLpa: 40.0,
    noticePeriodDays: 30,
    noticeStatusText: '30 Days Notice Period',
    currentLocation: 'Noida',
    preferredLocations: ['Noida', 'Gurgaon', 'Delhi NCR', 'Bengaluru'],
    openToRelocate: true,
    workMode: 'Hybrid',
    primarySkills: ['Product Management', 'System Design', 'Agile / Scrum', 'SQL', 'Roadmapping', 'User Research'],
    secondarySkills: ['Jira', 'Figma', 'API Specs', 'Mixpanel', 'A/B Testing'],
    degree: 'MBA + B.Tech',
    specialization: 'Technology Management',
    college: 'Indian Institute of Management (IIM) Indore',
    isTier1College: true,
    yearOfPassing: 2018,
    age: 30,
    minEducationLevel: 'Post Graduate',
    lastActiveDaysAgo: 3,
    industry: 'FinTech & Consumer Tech',
    email: 'meera.iyer@example.com',
    phone: '+91 98188 55443',
    resumeHeadline: 'Product Manager with 7+ yrs driving 0-to-1 consumer fintech products with $100M+ GMV throughput.',
    summary: 'Bridge between business strategy and engineering architecture. Managed 3 core scrum teams building merchant settlement and lending products.',
    experienceHistory: [
      {
        role: 'Lead Product Manager',
        company: 'Paytm',
        duration: '2021 - Present (3.5 yrs)',
        description: 'Spearheaded Instant Merchant Loan product launch, acquiring 450,000 active merchants in 18 months.'
      }
    ],
    projects: [
      {
        title: 'Digital KYC & Risk Underwriting Engine',
        technologies: ['API Integrations', 'DigiLocker', 'Aadhaar e-Sign', 'Credit Bureau APIs'],
        description: 'Reduced customer loan origination drop-off by 35% with 2-minute paperless approval.'
      }
    ],
    certifications: ['Certified Scrum Product Owner (CSPO)']
  },
  {
    id: 'cand-012',
    name: 'Siddharth Rao',
    avatar: '',
    designation: 'Senior Python / FastAPI Backend Engineer',
    currentCompany: 'Postman',
    totalExperienceYears: 5.1,
    currentCtcLpa: 24.0,
    expectedCtcLpa: 30.0,
    noticePeriodDays: 0,
    noticeStatusText: 'Immediate Joiner',
    currentLocation: 'Bengaluru',
    preferredLocations: ['Bengaluru', 'Remote'],
    openToRelocate: false,
    workMode: 'Remote',
    primarySkills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Redis', 'Microservices'],
    secondarySkills: ['Celery', 'Django', 'GraphQL', 'AWS', 'PyTest'],
    degree: 'B.E.',
    specialization: 'Information Science',
    college: 'BMS College of Engineering',
    isTier1College: false,
    yearOfPassing: 2020,
    age: 27,
    minEducationLevel: 'Graduate',
    lastActiveDaysAgo: 1,
    industry: 'Product / Developer Tools',
    email: 'siddharth.rao@example.com',
    phone: '+91 98455 66778',
    resumeHeadline: 'Immediate Joiner backend engineer with 5+ yrs expertise in Python, asynchronous FastAPI, and high-performance Postgres.',
    summary: 'Built asynchronous webhook dispatch engines capable of handling 20,000 webhooks/minute with automatic retry and rate-limiting.',
    experienceHistory: [
      {
        role: 'Senior Software Engineer',
        company: 'Postman',
        duration: '2022 - 2024 (2.5 yrs)',
        description: 'Engineered backend collection runner and webhook delivery microservices.'
      }
    ],
    projects: [
      {
        title: 'Distributed Asynchronous Task Queue',
        technologies: ['FastAPI', 'Redis Streams', 'Python 3.11', 'PostgreSQL'],
        description: 'Replaced legacy Celery pipeline with native asyncio engine reducing memory usage by 55%.'
      }
    ],
    certifications: ['AWS Certified Solutions Architect Associate']
  },
  {
    id: 'cand-013',
    name: 'Rajesh Patil',
    avatar: '',
    designation: 'Hardware & IT Infrastructure Technician',
    currentCompany: 'CMS IT Services',
    totalExperienceYears: 2.5,
    currentCtcLpa: 4.5,
    expectedCtcLpa: 6.0,
    noticePeriodDays: 15,
    noticeStatusText: 'Serving Notice (15 Days left)',
    currentLocation: 'Pune',
    preferredLocations: ['Pune', 'Mumbai'],
    openToRelocate: true,
    workMode: 'On-site',
    primarySkills: ['Networking', 'Linux Admin', 'Hardware Troubleshooting', 'SQL', 'Python basics'],
    secondarySkills: ['CCNA', 'Windows Server', 'Bash'],
    degree: 'Diploma',
    specialization: 'Electronics & Telecommunication',
    college: 'Government Polytechnic Pune',
    isTier1College: false,
    yearOfPassing: 2022,
    age: 24,
    minEducationLevel: 'Diploma',
    lastActiveDaysAgo: 2,
    industry: 'IT Services & Infrastructure',
    email: 'rajesh.patil@example.com',
    phone: '+91 97655 44332',
    resumeHeadline: 'Diploma technician with 2.5 yrs managing enterprise network hardware, router switches, and Linux servers.',
    summary: 'Dedicated hardware support specialist with proven field experience resolving network outages and maintaining LAN/WAN clusters.',
    experienceHistory: [
      {
        role: 'Desktop & Network Support Engineer',
        company: 'CMS IT Services',
        duration: '2022 - Present (2.5 yrs)',
        description: 'Maintained 400+ client workstations, switch configurations, and asset inventory.'
      }
    ],
    projects: [
      {
        title: 'Campus Network Re-cabling & VLAN Setup',
        technologies: ['Cisco Switches', 'VLAN', 'Cat6 Cabling'],
        description: 'Implemented 1Gbps structured cabling across 4 office floors.'
      }
    ],
    certifications: ['Cisco CCNA Certification']
  },
  {
    id: 'cand-014',
    name: 'Pooja Rawat',
    avatar: '',
    designation: 'Operations Executive & Catalog Specialist',
    currentCompany: 'Delhivery',
    totalExperienceYears: 1.2,
    currentCtcLpa: 3.8,
    expectedCtcLpa: 5.0,
    noticePeriodDays: 0,
    noticeStatusText: 'Immediate Joiner',
    currentLocation: 'Delhi NCR',
    preferredLocations: ['Delhi NCR', 'Gurgaon', 'Noida'],
    openToRelocate: false,
    workMode: 'On-site',
    primarySkills: ['MS Excel', 'Data Entry', 'Inventory Management', 'SQL basics', 'Vendor Management'],
    secondarySkills: ['MIS Reporting', 'Communication', 'Tally'],
    degree: '12th Pass / Intermediate',
    specialization: 'Commerce with Computers',
    college: 'Kendriya Vidyalaya Delhi',
    isTier1College: false,
    yearOfPassing: 2023,
    age: 20,
    minEducationLevel: '12th pass',
    lastActiveDaysAgo: 1,
    industry: 'Logistics & E-Commerce',
    email: 'pooja.rawat@example.com',
    phone: '+91 99111 88990',
    resumeHeadline: 'Immediate Joiner with 1.2 yrs in logistics operations, warehouse inventory MIS, and Excel reporting.',
    summary: 'High accuracy operations executive with excellent spreadsheet and vendor coordination skills.',
    experienceHistory: [
      {
        role: 'Operations Associate',
        company: 'Delhivery',
        duration: '2023 - Present (1.2 yrs)',
        description: 'Coordinated dispatch manifests and verified invoice reconciliations.'
      }
    ],
    projects: [
      {
        title: 'Daily Dispatch Tracker',
        technologies: ['Advanced Excel', 'VLOOKUP', 'Pivot Tables'],
        description: 'Automated shipment reconciliation decreasing variance by 40%.'
      }
    ],
    certifications: ['Advanced Excel Professional Certificate']
  },
  ...FRESHER_STUDENT_CANDIDATES
];

export const MIN_EDUCATION_OPTIONS = [
  '10th pass',
  '12th pass',
  'ITI',
  'Diploma',
  'Graduate',
  'Post Graduate'
];

export const POPULAR_COLLEGES = Array.from(
  new Set([
    ...FRESHER_COLLEGES,
    'National Institute of Technology (NIT) Surathkal',
    'Indian Institute of Information Technology (IIIT) Allahabad',
    'Pune Institute of Computer Technology (PICT)',
    'Vellore Institute of Technology (VIT)',
    'Jawaharlal Nehru Technological University (JNTU)',
    'Delhi Technological University (DTU)',
    'Jadavpur University',
    'College of Engineering Guindy (Anna University)',
    'Bharati Vidyapeeth University',
    'Manipal Institute of Technology',
    'Indian Institute of Management (IIM) Indore',
    'BMS College of Engineering',
    'IIT Bombay',
    'IIT Delhi',
    'BITS Pilani'
  ])
);

export const POPULAR_SKILLS = Array.from(
  new Set([
    ...FRESHER_SKILLS,
    'Java', 'Spring Boot', 'Microservices', 'React', 'Node.js',
    'TypeScript', 'Python', 'AWS', 'Docker', 'Kubernetes',
    'SQL', 'PostgreSQL', 'Kafka', 'Selenium', 'Next.js',
    'FastAPI', 'GraphQL', 'Redis', 'Terraform', 'System Design'
  ])
);

export const POPULAR_LOCATIONS = Array.from(
  new Set([
    ...FRESHER_LOCATIONS,
    'Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR',
    'Gurgaon', 'Noida', 'Chennai', 'Kolkata', 'Ahmedabad', 'Remote'
  ])
);

export const POPULAR_DESIGNATIONS = Array.from(
  new Set([
    ...FRESHER_DESIGNATIONS,
    'Software Developer',
    'Senior Java Backend Engineer',
    'Full Stack Developer',
    'Tech Lead',
    'Frontend Engineer',
    'DevOps & Cloud Architect',
    'Data Engineer',
    'QA Automation Engineer',
    'Product Manager'
  ])
);

export const DEGREE_OPTIONS = [
  'B.Tech / B.E.',
  'M.Tech / M.E.',
  'MCA',
  'BCA',
  'B.Sc Computer Science',
  'MBA',
  'Any Graduate'
];

export const DEFAULT_FILTERS: SearchFilters = {
  candidateType: 'experience',
  skills: [],
  matchAllSkills: false,
  keywords: '',
  designations: [],
  currentDesignationOnly: false,
  minExperience: '',
  maxExperience: '',
  includeFreshers: false,
  preferredLocations: [],
  currentLocations: [],
  openToRelocateOnly: false,
  workModes: [],
  minCtc: '',
  maxCtc: '',
  maxExpectedCtc: '',
  noticePeriods: [],
  degrees: [],
  specialization: '',
  specializations: [],
  minYearOfPassing: '',
  maxYearOfPassing: '',
  yearsOfPassing: [],
  tier1Only: false,
  minEducation: '',
  minEducations: [],
  educationStatus: '',
  colleges: [],
  minAge: '',
  maxAge: '',
  industries: [],
  lastActiveWithinDays: '',
  employmentTypes: [],
  customFields: {},
  candidateName: ''
};

export function hasActiveSearchFilters(filters: SearchFilters): boolean {
  const hasExperienceFilter =
    filters.candidateType !== 'freshers' &&
    (typeof filters.minExperience === 'number' || typeof filters.maxExperience === 'number');

  const hasCustomFields = Boolean(
    filters.customFields &&
      Object.values(filters.customFields).some((v) => typeof v === 'string' && v.trim().length > 0)
  );

  return (
    filters.skills.length > 0 ||
    filters.keywords.trim().length > 0 ||
    filters.designations.length > 0 ||
    hasExperienceFilter ||
    filters.includeFreshers ||
    filters.preferredLocations.length > 0 ||
    filters.currentLocations.length > 0 ||
    filters.openToRelocateOnly ||
    (filters.candidateType !== 'freshers' && filters.workModes.length > 0) ||
    typeof filters.minCtc === 'number' ||
    typeof filters.maxCtc === 'number' ||
    typeof filters.maxExpectedCtc === 'number' ||
    (filters.candidateType !== 'freshers' && filters.noticePeriods.length > 0) ||
    filters.degrees.length > 0 ||
    Boolean(filters.specialization?.trim()) ||
    (filters.specializations?.length ?? 0) > 0 ||
    typeof filters.minYearOfPassing === 'number' ||
    typeof filters.maxYearOfPassing === 'number' ||
    (filters.yearsOfPassing?.length ?? 0) > 0 ||
    filters.tier1Only ||
    Boolean(filters.minEducation) ||
    (filters.minEducations?.length ?? 0) > 0 ||
    Boolean(filters.educationStatus) ||
    filters.colleges.some((c) => c.trim().length > 0) ||
    typeof filters.minAge === 'number' ||
    typeof filters.maxAge === 'number' ||
    filters.industries.length > 0 ||
    typeof filters.lastActiveWithinDays === 'number' ||
    filters.employmentTypes.length > 0 ||
    Boolean(filters.candidateName?.trim()) ||
    hasCustomFields
  );
}

// Filter & calculate relevance score for each candidate
export function filterAndScoreCandidates(
  candidates: Candidate[],
  filters: SearchFilters
): { results: (Candidate & { matchScore: number; matchReasons: string[] })[]; totalCount: number } {
  if (!hasActiveSearchFilters(filters)) {
    return {
      results: [],
      totalCount: 0
    };
  }

  const scored = candidates
    .map((candidate) => {
      let score = 100;
      const reasons: string[] = [];
      let isDisqualified = false;
      const isFresherSearch = filters.candidateType === 'freshers';
      let fresherAppliedWeight = 0;
      let fresherMatchedWeight = 0;

      // 0. Candidate Classification: Freshers vs Experience
      if (isFresherSearch) {
        if (candidate.totalExperienceYears > 0 || (candidate.experienceHistory && candidate.experienceHistory.length > 0)) {
          isDisqualified = true;
        }
      } else if (filters.candidateType === 'experience') {
        if (candidate.totalExperienceYears <= 0) {
          isDisqualified = true;
        } else {
          reasons.push(`Experienced Professional (${candidate.totalExperienceYears} yrs)`);
        }
      }

      // 0b. Search by Candidate Name (supports comma-separated multiple names)
      if (filters.candidateName && filters.candidateName.trim()) {
        const nameQueries = filters.candidateName
          .split(',')
          .map((q) => q.toLowerCase().trim())
          .filter(Boolean);
        const candNameLower = candidate.name.toLowerCase();
        if (nameQueries.length > 0 && !nameQueries.some((q) => candNameLower.includes(q))) {
          isDisqualified = true;
        } else {
          reasons.push(`Name matches "${filters.candidateName.trim()}"`);
        }
      }

      // 1. Mandatory Skills Match
      if (filters.skills.length > 0) {
        const candidateSkillsLower = [
          ...candidate.primarySkills,
          ...candidate.secondarySkills
        ].map((s) => s.toLowerCase());

        const matchedCount = filters.skills.filter((filterSkill) =>
          candidateSkillsLower.some((candSkill) => candSkill.includes(filterSkill.toLowerCase()))
        ).length;

        if (filters.matchAllSkills) {
          if (matchedCount < filters.skills.length) {
            isDisqualified = true;
          } else {
            reasons.push(`Matches all ${filters.skills.length} required skills`);
          }
        } else {
          if (matchedCount === 0) {
            isDisqualified = true;
          } else {
            const skillRatio = matchedCount / filters.skills.length;
            score = Math.round(score * (0.6 + 0.4 * skillRatio));
            reasons.push(`Matches ${matchedCount} of ${filters.skills.length} skills`);
          }
        }
      }

      // 2. Keywords Search (supports comma-separated multiple terms)
      if (filters.keywords.trim()) {
        const kwTerms = filters.keywords
          .split(',')
          .map((t) => t.toLowerCase().trim())
          .filter(Boolean);
        const fullProfileText = [
          candidate.name,
          candidate.designation,
          candidate.currentCompany,
          candidate.resumeHeadline,
          candidate.summary,
          candidate.college,
          candidate.degree,
          candidate.specialization,
          ...candidate.primarySkills,
          ...candidate.secondarySkills,
          ...candidate.experienceHistory.map((e) => e.description + ' ' + e.role + ' ' + e.company),
          ...candidate.projects.map((p) => p.title + ' ' + p.description)
        ].join(' ').toLowerCase();

        if (kwTerms.length > 0 && !kwTerms.some((term) => fullProfileText.includes(term))) {
          isDisqualified = true;
        } else {
          reasons.push(`Contains keyword "${filters.keywords.trim()}"`);
        }
      }

      // 3. Designation
      if (filters.designations.length > 0) {
        const matchesDesignation = filters.designations.some((desig) =>
          candidate.designation.toLowerCase().includes(desig.toLowerCase())
        );
        if (!matchesDesignation) {
          score -= 20;
          if (filters.currentDesignationOnly) {
            isDisqualified = true;
          }
        } else {
          reasons.push(`Target role: ${candidate.designation}`);
        }
      }

      // 4. Experience Range
      if (filters.includeFreshers) {
        if (candidate.totalExperienceYears > 0 || (candidate.experienceHistory && candidate.experienceHistory.length > 0)) {
          isDisqualified = true;
        } else {
          reasons.push('Fresher (0 yrs experience)');
        }
      } else if (filters.candidateType !== 'freshers') {
        if (typeof filters.minExperience === 'number' && candidate.totalExperienceYears < filters.minExperience) {
          isDisqualified = true;
        }
        if (typeof filters.maxExperience === 'number' && candidate.totalExperienceYears > filters.maxExperience) {
          isDisqualified = true;
        }
        if (
          typeof filters.minExperience === 'number' &&
          typeof filters.maxExperience === 'number' &&
          !isDisqualified
        ) {
          reasons.push(`Experience ${candidate.totalExperienceYears} yrs within ${filters.minExperience}-${filters.maxExperience} yrs`);
        }
      }

      // 5. Preferred Location (Weight: 15% for Freshers)
      if (filters.preferredLocations.length > 0) {
        const matchesLocation = filters.preferredLocations.some((loc) => {
          const locLower = loc.toLowerCase();
          return (
            candidate.currentLocation.toLowerCase().includes(locLower) ||
            candidate.preferredLocations.some((pLoc) => pLoc.toLowerCase().includes(locLower)) ||
            (locLower === 'remote' && candidate.workMode === 'Remote')
          );
        });

        if (isFresherSearch) {
          fresherAppliedWeight += 15;
          if (matchesLocation) {
            fresherMatchedWeight += 15;
            reasons.push(`Location matches: ${candidate.currentLocation}`);
          }
        } else if (!matchesLocation) {
          isDisqualified = true;
        } else {
          reasons.push(`Location matches: ${candidate.currentLocation}`);
        }
      }

      if (filters.openToRelocateOnly && !candidate.openToRelocate) {
        isDisqualified = true;
      }

      // 6. Annual CTC (Use Expected CTC for Freshers; Current CTC for Experience)
      const candidateCtcForFilter =
        filters.candidateType === 'freshers' ? candidate.expectedCtcLpa : candidate.currentCtcLpa;
      if (typeof filters.minCtc === 'number' && candidateCtcForFilter < filters.minCtc) {
        isDisqualified = true;
      }
      if (typeof filters.maxCtc === 'number' && candidateCtcForFilter > filters.maxCtc) {
        isDisqualified = true;
      }
      if (typeof filters.maxExpectedCtc === 'number' && candidate.expectedCtcLpa > filters.maxExpectedCtc) {
        isDisqualified = true;
      }

      // 7. Notice Period (not applicable to Freshers)
      if (filters.candidateType !== 'freshers' && filters.noticePeriods.length > 0) {
        const matchesNotice = filters.noticePeriods.some((p) => {
          if (p === 0) return candidate.noticePeriodDays === 0;
          if (p === 15) return candidate.noticePeriodDays <= 15;
          if (p === 30) return candidate.noticePeriodDays <= 30;
          if (p === 60) return candidate.noticePeriodDays <= 60;
          return candidate.noticePeriodDays <= p;
        });
        if (!matchesNotice) {
          isDisqualified = true;
        } else {
          reasons.push(candidate.noticeStatusText);
        }
      }

      // 8. Education & Year of Passing (supports multiple years; Weight: 20% for Freshers)
      const hasYearsArray = Boolean(filters.yearsOfPassing && filters.yearsOfPassing.length > 0);
      const hasYearRange = typeof filters.minYearOfPassing === 'number' || typeof filters.maxYearOfPassing === 'number';
      if (hasYearsArray || hasYearRange) {
        let matchesYear = true;
        if (hasYearsArray) {
          matchesYear = filters.yearsOfPassing!.includes(candidate.yearOfPassing);
        } else {
          if (typeof filters.minYearOfPassing === 'number' && candidate.yearOfPassing < filters.minYearOfPassing) {
            matchesYear = false;
          }
          if (typeof filters.maxYearOfPassing === 'number' && candidate.yearOfPassing > filters.maxYearOfPassing) {
            matchesYear = false;
          }
        }

        if (isFresherSearch) {
          fresherAppliedWeight += 20;
          if (matchesYear) {
            fresherMatchedWeight += 20;
            reasons.push(`Year of Passing: ${candidate.yearOfPassing}`);
          }
        } else if (!matchesYear) {
          isDisqualified = true;
        } else if (hasYearsArray) {
          reasons.push(`Year of Passing: ${candidate.yearOfPassing}`);
        }
      }
      if (filters.tier1Only && !candidate.isTier1College) {
        isDisqualified = true;
      }
      if (filters.degrees.length > 0) {
        const matchesDegree = filters.degrees.some((d) =>
          candidate.degree.toLowerCase().includes(d.toLowerCase()) ||
          (d === 'Any Graduate')
        );
        if (!matchesDegree) {
          isDisqualified = true;
        }
      }

      // 9. Work Modes (not applicable to Freshers)
      if (filters.candidateType !== 'freshers' && filters.workModes.length > 0) {
        if (!filters.workModes.includes(candidate.workMode)) {
          score -= 10;
        }
      }

      // 9b. Minimum Education / Qualification Filter (supports multiple qualifications)
      const activeEducations =
        filters.minEducations && filters.minEducations.length > 0
          ? filters.minEducations
          : filters.minEducation
          ? [filters.minEducation]
          : [];
      if (activeEducations.length > 0) {
        const EDU_RANKS: Record<string, number> = {
          '10th pass': 1,
          '10th': 1,
          '12th pass': 2,
          '12th': 2,
          'ITI': 3,
          'Diploma': 4,
          'Graduate': 5,
          'UG': 5,
          'Post Graduate': 6,
          'PG': 6
        };
        const candidateRank = EDU_RANKS[candidate.minEducationLevel] || 5;
        if (isFresherSearch) {
          fresherAppliedWeight += 20;
          const matchesQual = activeEducations.some((edu) => candidateRank === (EDU_RANKS[edu] || 1));
          if (matchesQual) {
            fresherMatchedWeight += 20;
            reasons.push(`Qualification: ${candidate.minEducationLevel}`);
          }
        } else {
          const matchesMinQual = activeEducations.some((edu) => candidateRank >= (EDU_RANKS[edu] || 1));
          if (!matchesMinQual) {
            isDisqualified = true;
          } else {
            reasons.push(`Qualification: ${candidate.minEducationLevel}`);
          }
        }
      }

      // 9b2. Specialization Filter (supports multiple specializations; Weight: 20% for Freshers)
      const activeSpecs =
        filters.specializations && filters.specializations.length > 0
          ? filters.specializations
          : filters.specialization && filters.specialization.trim()
          ? [filters.specialization.trim()]
          : [];
      if (activeSpecs.length > 0) {
        const matchesSpec = activeSpecs.some((spec) => {
          const specQuery = spec.toLowerCase().trim();
          return (
            candidate.specialization.toLowerCase().includes(specQuery) ||
            candidate.degree.toLowerCase().includes(specQuery)
          );
        });
        if (isFresherSearch) {
          fresherAppliedWeight += 20;
          if (matchesSpec) {
            fresherMatchedWeight += 20;
            reasons.push(`Specialization: ${candidate.specialization}`);
          }
        } else if (!matchesSpec) {
          isDisqualified = true;
        } else {
          reasons.push(`Specialization: ${candidate.specialization}`);
        }
      }

      // 9b2b. Education Status (Passed Out / Pursuing)
      if (filters.educationStatus) {
        const candEduStatus =
          candidate.educationStatus || (candidate.yearOfPassing >= 2027 ? 'Pursuing' : 'Passed Out');
        if (candEduStatus !== filters.educationStatus) {
          isDisqualified = true;
        } else {
          reasons.push(`Status: ${candEduStatus}`);
        }
      }

      // 9b3. Job Preferences (Full-time, Part-time, Internship; Weight: 10% for Freshers)
      if (filters.employmentTypes && filters.employmentTypes.length > 0) {
        const candPref = candidate.jobPreference || 'Full-time';
        const matchesJobPref = filters.employmentTypes.includes(candPref);
        if (isFresherSearch) {
          fresherAppliedWeight += 10;
          if (matchesJobPref) {
            fresherMatchedWeight += 10;
            reasons.push(`Job Preference: ${candPref}`);
          }
        } else if (!matchesJobPref) {
          isDisqualified = true;
        } else {
          reasons.push(`Job Preference: ${candPref}`);
        }
      }

      // 9c. College / University Filter (Weight: 15% for Freshers)
      const activeColleges = filters.colleges.map((c) => c.trim()).filter(Boolean);
      if (activeColleges.length > 0) {
        const candidateCollegeLower = candidate.college.toLowerCase();
        const matchesCollege = activeColleges.some((c) =>
          candidateCollegeLower.includes(c.toLowerCase()) ||
          c.toLowerCase().includes(candidateCollegeLower)
        );
        if (isFresherSearch) {
          fresherAppliedWeight += 15;
          if (matchesCollege) {
            fresherMatchedWeight += 15;
            reasons.push(`College: ${candidate.college}`);
          }
        } else if (!matchesCollege) {
          isDisqualified = true;
        } else {
          reasons.push(`College: ${candidate.college}`);
        }
      }

      // 9d. Age Range Filter
      if (typeof filters.minAge === 'number' && candidate.age < filters.minAge) {
        isDisqualified = true;
      }
      if (typeof filters.maxAge === 'number' && candidate.age > filters.maxAge) {
        isDisqualified = true;
      }
      if (typeof filters.minAge === 'number' && typeof filters.maxAge === 'number' && !isDisqualified) {
        reasons.push(`Age: ${candidate.age} yrs (${filters.minAge}-${filters.maxAge} yrs)`);
      }

      // 10. Last Active
      if (typeof filters.lastActiveWithinDays === 'number') {
        if (candidate.lastActiveDaysAgo > filters.lastActiveWithinDays) {
          isDisqualified = true;
        }
      }

      // 11. Recruiter Generated Custom Fields
      if (filters.customFields && Object.keys(filters.customFields).length > 0) {
        for (const [fieldName, val] of Object.entries(filters.customFields)) {
          if (val && typeof val === 'string' && val.trim()) {
            const query = val.toLowerCase().trim();
            const textToSearch = [
              candidate.name,
              candidate.college,
              candidate.degree,
              candidate.specialization,
              candidate.summary,
              candidate.resumeHeadline,
              candidate.currentCompany,
              ...candidate.primarySkills,
              ...candidate.secondarySkills,
              ...candidate.certifications,
              ...candidate.projects.map((p) => p.title + ' ' + p.description)
            ].join(' ').toLowerCase();

            if (!textToSearch.includes(query)) {
              isDisqualified = true;
              break;
            } else {
              reasons.push(`${fieldName}: "${val.trim()}"`);
            }
          }
        }
      }

      if (isFresherSearch && fresherAppliedWeight > 0 && fresherMatchedWeight === 0) {
        return null;
      }

      if (isDisqualified) {
        return null;
      }

      if (isFresherSearch) {
        const fresherMatchPercent =
          fresherAppliedWeight > 0
            ? Math.round((fresherMatchedWeight / fresherAppliedWeight) * 100)
            : 100;

        return {
          ...candidate,
          matchScore: fresherMatchPercent,
          matchReasons: reasons.length > 0 ? reasons : ['Fresher (No Work Experience)']
        };
      }

      // Add default positive indicators
      if (candidate.lastActiveDaysAgo <= 2) {
        score = Math.min(99, score + 4);
      }
      if (candidate.isTier1College) {
        score = Math.min(99, score + 3);
      }

      return {
        ...candidate,
        matchScore: Math.min(99, Math.max(65, score)),
        matchReasons: reasons.length > 0 ? reasons : ['Matches search filters']
      };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);

  if (filters.candidateType === 'freshers') {
    scored.sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return a.lastActiveDaysAgo - b.lastActiveDaysAgo;
    });
  }

  // Simulated total matching in huge talent pool (5 Lakh+)
  const scaleMultiplier = scored.length > 0 ? Math.floor(scored.length * 12.5) : 0;

  return {
    results: scored,
    totalCount: scaleMultiplier
  };
}

export const SAMPLE_SAVED_SEARCHES: { id: string; name: string; filters: SearchFilters; count: number; date: string }[] = [
  {
    id: 'saved-1',
    name: 'Java + Spring Boot (3 - 6 Yrs)',
    date: 'Yesterday, 4:30 PM',
    count: 240,
    filters: {
      ...DEFAULT_FILTERS,
      skills: ['Java', 'Spring Boot'],
      minExperience: 3,
      maxExperience: 6,
      preferredLocations: ['Bengaluru', 'Pune']
    }
  },
  {
    id: 'saved-2',
    name: 'Full Stack React & Node (Immediate Joiners)',
    date: '2 Oct 2026',
    count: 112,
    filters: {
      ...DEFAULT_FILTERS,
      skills: ['React', 'Node.js'],
      noticePeriods: [0, 15],
      preferredLocations: ['Bengaluru', 'Remote']
    }
  },
  {
    id: 'saved-3',
    name: '2024 Freshers / Graduate Trainees',
    date: '28 Sep 2026',
    count: 480,
    filters: {
      ...DEFAULT_FILTERS,
      candidateType: 'freshers',
      preferredLocations: ['Bengaluru', 'Pune'],
      minEducations: ['UG'],
      yearsOfPassing: [2024],
      employmentTypes: ['Full-time']
    }
  }
];
