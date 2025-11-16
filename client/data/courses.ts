/**
 * Course Database
 * Contains all course data with 3 courses per category
 * Includes mock thumbnails, descriptions, and pricing
 */

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  category: string;
  isPaid: boolean;
  level: "Beginner" | "Intermediate" | "Advanced";
  chapters: { title: string; duration: string }[];
  whatIncluded: string[];
}

export const coursesDatabase: Course[] = [
  // ============= WEB DEVELOPMENT =============
  {
    id: "web-001",
    title: "Advanced React Patterns & Performance",
    description:
      "Master advanced React patterns, hooks, state management, and performance optimization techniques. Learn from a senior engineer at a top tech company with 10+ years of experience.",
    instructor: "Sarah Chen",
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500&h=300&fit=crop",
    price: 99.99,
    rating: 4.9,
    students: 12500,
    duration: "24h",
    category: "Web Development",
    isPaid: true,
    level: "Advanced",
    chapters: [
      { title: "React Fundamentals Review", duration: "2h" },
      { title: "Hooks Deep Dive", duration: "3h" },
      { title: "Custom Hooks & Composition", duration: "2.5h" },
      { title: "State Management with Redux & Context", duration: "4h" },
      { title: "Performance Optimization", duration: "3.5h" },
      { title: "Testing Strategies", duration: "3h" },
      { title: "Real-world Project", duration: "3h" },
    ],
    whatIncluded: [
      "24 hours of video content",
      "Downloadable resources",
      "Real-world projects",
      "Certificate of completion",
      "Lifetime access",
      "Q&A community",
      "Monthly live sessions",
    ],
  },
  {
    id: "web-002",
    title: "Full Stack Development with Next.js 14",
    description:
      "Build complete web applications with Next.js 14, featuring server components, API routes, and modern deployment. Perfect for building scalable production applications.",
    instructor: "Emma Thompson",
    thumbnail:
      "https://images.unsplash.com/photo-1516321349824-a69e99f46108?w=500&h=300&fit=crop",
    price: 129.99,
    rating: 5.0,
    students: 15200,
    duration: "40h",
    category: "Web Development",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "Next.js Fundamentals", duration: "3h" },
      { title: "File-based Routing", duration: "2.5h" },
      { title: "Server Components & Actions", duration: "4h" },
      { title: "API Routes & Middleware", duration: "3.5h" },
      { title: "Database Integration", duration: "4h" },
      { title: "Authentication", duration: "3h" },
      { title: "Deployment & Optimization", duration: "3h" },
      { title: "Building a Full Project", duration: "14h" },
    ],
    whatIncluded: [
      "40 hours of video content",
      "Project starter templates",
      "Database setup guides",
      "Deployment instructions",
      "Certificate of completion",
      "Lifetime access",
      "Private Discord community",
    ],
  },
  {
    id: "web-003",
    title: "JavaScript Algorithms & Data Structures",
    description:
      "Learn essential algorithms and data structures in JavaScript. Perfect for interview preparation and building efficient applications.",
    instructor: "James Wilson",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.7,
    students: 25000,
    duration: "32h",
    category: "Web Development",
    isPaid: false,
    level: "Beginner",
    chapters: [
      { title: "Big O Notation", duration: "2h" },
      { title: "Arrays & Linked Lists", duration: "3h" },
      { title: "Stacks & Queues", duration: "2.5h" },
      { title: "Trees & Graphs", duration: "5h" },
      { title: "Sorting Algorithms", duration: "4h" },
      { title: "Searching Algorithms", duration: "3h" },
      { title: "Dynamic Programming", duration: "5h" },
      { title: "Interview Practice", duration: "5.5h" },
    ],
    whatIncluded: [
      "32 hours of video content",
      "Code examples for all algorithms",
      "Interview questions",
      "Practice problems",
      "Certificate of completion",
      "Lifetime access",
    ],
  },

  // ============= DESIGN =============
  {
    id: "design-001",
    title: "Design System Mastery with Tailwind",
    description:
      "Build scalable design systems using Tailwind CSS. Learn component architecture, theming, and best practices from a design system expert.",
    instructor: "Alex Rodriguez",
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
    price: 79.99,
    rating: 4.8,
    students: 8900,
    duration: "18h",
    category: "Design",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "Design System Fundamentals", duration: "2h" },
      { title: "Tailwind CSS Mastery", duration: "3h" },
      { title: "Component Architecture", duration: "2.5h" },
      { title: "Theming & Customization", duration: "3h" },
      { title: "Creating Design Tokens", duration: "2h" },
      { title: "Documentation & Guidelines", duration: "2.5h" },
      { title: "Case Study: Building Production System", duration: "2h" },
    ],
    whatIncluded: [
      "18 hours of video content",
      "Design system template",
      "Component library",
      "Certificate of completion",
      "Lifetime access",
      "Private Discord community",
    ],
  },
  {
    id: "design-002",
    title: "UI/UX Design Fundamentals",
    description:
      "Master user interface and user experience design principles. Create beautiful, functional designs that users love.",
    instructor: "Lisa Park",
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
    price: 69.99,
    rating: 4.6,
    students: 6700,
    duration: "20h",
    category: "Design",
    isPaid: true,
    level: "Beginner",
    chapters: [
      { title: "Design Principles", duration: "2.5h" },
      { title: "User Research", duration: "3h" },
      { title: "Wireframing & Prototyping", duration: "3h" },
      { title: "Visual Design", duration: "3.5h" },
      { title: "Interaction Design", duration: "3h" },
      { title: "Usability Testing", duration: "2.5h" },
      { title: "Case Studies", duration: "2.5h" },
    ],
    whatIncluded: [
      "20 hours of video content",
      "Design templates",
      "Figma files",
      "Case study analysis",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "design-003",
    title: "Figma for Professional Designers",
    description:
      "Learn Figma from basics to advanced techniques. Create professional designs, prototypes, and design systems.",
    instructor: "Marco Fontana",
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.5,
    students: 11200,
    duration: "16h",
    category: "Design",
    isPaid: false,
    level: "Beginner",
    chapters: [
      { title: "Figma Basics", duration: "2h" },
      { title: "Design Tools & Tricks", duration: "2.5h" },
      { title: "Components & Variants", duration: "3h" },
      { title: "Prototyping", duration: "2.5h" },
      { title: "Design Systems in Figma", duration: "3h" },
      { title: "Collaboration Features", duration: "1.5h" },
      { title: "Tips & Best Practices", duration: "1.5h" },
    ],
    whatIncluded: [
      "16 hours of video content",
      "Figma project files",
      "Design resources",
      "Certificate of completion",
      "Lifetime access",
    ],
  },

  // ============= MOBILE APPS =============
  {
    id: "mobile-001",
    title: "Mobile Development with React Native",
    description:
      "Build cross-platform mobile apps with React Native. Learn native modules, performance optimization, and deployment.",
    instructor: "David Park",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 89.99,
    rating: 4.7,
    students: 7800,
    duration: "26h",
    category: "Mobile Apps",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "React Native Basics", duration: "2.5h" },
      { title: "Navigation", duration: "3h" },
      { title: "State Management", duration: "3h" },
      { title: "Native Modules", duration: "3.5h" },
      { title: "Performance Optimization", duration: "3h" },
      { title: "Testing", duration: "2.5h" },
      { title: "Deployment (iOS & Android)", duration: "3h" },
      { title: "Building a Real App", duration: "2.5h" },
    ],
    whatIncluded: [
      "26 hours of video content",
      "Project templates",
      "Deployment guides",
      "Native module examples",
      "Certificate of completion",
      "Lifetime access",
      "Community support",
    ],
  },
  {
    id: "mobile-002",
    title: "iOS Development with Swift",
    description:
      "Master iOS development with Swift. Build beautiful, performant apps for the Apple ecosystem.",
    instructor: "Sophie Laurent",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 99.99,
    rating: 4.8,
    students: 5600,
    duration: "35h",
    category: "Mobile Apps",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "Swift Basics", duration: "3h" },
      { title: "UIKit vs SwiftUI", duration: "2.5h" },
      { title: "Navigation & Routing", duration: "3h" },
      { title: "Networking & APIs", duration: "3.5h" },
      { title: "Core Data", duration: "3h" },
      { title: "Testing", duration: "2.5h" },
      { title: "App Store Distribution", duration: "2h" },
      { title: "Building a Production App", duration: "12.5h" },
    ],
    whatIncluded: [
      "35 hours of video content",
      "Xcode project files",
      "App Store submission guide",
      "Code samples",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "mobile-003",
    title: "Android Development with Kotlin",
    description:
      "Build powerful Android apps with Kotlin. Learn modern Android development practices and architecture.",
    instructor: "Rajesh Kumar",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.6,
    students: 9800,
    duration: "30h",
    category: "Mobile Apps",
    isPaid: false,
    level: "Intermediate",
    chapters: [
      { title: "Kotlin Fundamentals", duration: "2.5h" },
      { title: "Android Studio Setup", duration: "1.5h" },
      { title: "Activities & Fragments", duration: "3h" },
      { title: "Jetpack Components", duration: "4h" },
      { title: "Room Database", duration: "3h" },
      { title: "Networking", duration: "3h" },
      { title: "Material Design", duration: "2.5h" },
      { title: "Testing & Debugging", duration: "3h" },
      { title: "Publishing to Google Play", duration: "2h" },
      { title: "Complete Project", duration: "6h" },
    ],
    whatIncluded: [
      "30 hours of video content",
      "Android Studio projects",
      "Play Store submission guide",
      "Code examples",
      "Certificate of completion",
      "Lifetime access",
    ],
  },

  // ============= DATA SCIENCE =============
  {
    id: "data-001",
    title: "Python for Data Science",
    description:
      "Master data science with Python. Learn NumPy, Pandas, Matplotlib, and Scikit-learn for real-world projects.",
    instructor: "Priya Singh",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.9,
    students: 18900,
    duration: "35h",
    category: "Data Science",
    isPaid: false,
    level: "Beginner",
    chapters: [
      { title: "Python Basics for Data Science", duration: "3h" },
      { title: "NumPy Fundamentals", duration: "3h" },
      { title: "Pandas Data Manipulation", duration: "4h" },
      { title: "Data Visualization with Matplotlib", duration: "3h" },
      { title: "Statistical Analysis", duration: "3.5h" },
      { title: "Scikit-learn Basics", duration: "4h" },
      { title: "Machine Learning Models", duration: "5h" },
      { title: "Real-world Project", duration: "6.5h" },
    ],
    whatIncluded: [
      "35 hours of video content",
      "Jupyter notebooks",
      "Real datasets",
      "Project templates",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "data-002",
    title: "Advanced Machine Learning",
    description:
      "Deep dive into machine learning algorithms, deep learning, and neural networks. Build production-ready ML systems.",
    instructor: "Dr. Michael Zhang",
    thumbnail:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=300&fit=crop",
    price: 149.99,
    rating: 4.8,
    students: 4200,
    duration: "45h",
    category: "Data Science",
    isPaid: true,
    level: "Advanced",
    chapters: [
      { title: "ML Foundations Review", duration: "2h" },
      { title: "Advanced Supervised Learning", duration: "5h" },
      { title: "Unsupervised Learning", duration: "4h" },
      { title: "Deep Learning Basics", duration: "5h" },
      { title: "Neural Networks", duration: "6h" },
      { title: "TensorFlow & PyTorch", duration: "6h" },
      { title: "Computer Vision", duration: "5h" },
      { title: "Natural Language Processing", duration: "5h" },
      { title: "Production ML Systems", duration: "3h" },
      { title: "Capstone Project", duration: "8h" },
    ],
    whatIncluded: [
      "45 hours of video content",
      "TensorFlow/PyTorch projects",
      "Datasets and code",
      "Research papers",
      "Certificate of completion",
      "Lifetime access",
      "Research community access",
    ],
  },
  {
    id: "data-003",
    title: "Data Visualization Masterclass",
    description:
      "Learn to create stunning data visualizations with Python, R, and Tableau. Tell compelling stories with data.",
    instructor: "Nina Chen",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 59.99,
    rating: 4.7,
    students: 8500,
    duration: "22h",
    category: "Data Science",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "Data Visualization Principles", duration: "2h" },
      { title: "Matplotlib & Seaborn", duration: "3h" },
      { title: "Plotly Interactive Visualizations", duration: "3h" },
      { title: "Tableau Fundamentals", duration: "3.5h" },
      { title: "Advanced Tableau", duration: "3.5h" },
      { title: "Dashboard Design", duration: "3h" },
      { title: "Storytelling with Data", duration: "2.5h" },
      { title: "Real-world Projects", duration: "1.5h" },
    ],
    whatIncluded: [
      "22 hours of video content",
      "Tableau templates",
      "Python visualization libraries",
      "Project files",
      "Certificate of completion",
      "Lifetime access",
    ],
  },

  // ============= CLOUD COMPUTING =============
  {
    id: "cloud-001",
    title: "Cloud Architecture on AWS",
    description:
      "Design and implement scalable cloud architectures on AWS. Learn EC2, S3, RDS, Lambda, and more.",
    instructor: "Michael Kumar",
    thumbnail:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.8,
    students: 9300,
    duration: "28h",
    category: "Cloud Computing",
    isPaid: false,
    level: "Intermediate",
    chapters: [
      { title: "AWS Fundamentals", duration: "2h" },
      { title: "EC2 & Networking", duration: "4h" },
      { title: "Storage Services (S3, EBS)", duration: "3.5h" },
      { title: "Database Services", duration: "4h" },
      { title: "Lambda & Serverless", duration: "4h" },
      { title: "Networking & Security", duration: "3.5h" },
      { title: "Monitoring & Optimization", duration: "3h" },
      { title: "Architecture Case Studies", duration: "3.5h" },
    ],
    whatIncluded: [
      "28 hours of video content",
      "AWS architecture diagrams",
      "CloudFormation templates",
      "Best practices guide",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "cloud-002",
    title: "Google Cloud Platform Essentials",
    description:
      "Master Google Cloud Platform. Learn Compute Engine, App Engine, Cloud Storage, BigQuery, and more.",
    instructor: "Jennifer Lee",
    thumbnail:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=300&fit=crop",
    price: 84.99,
    rating: 4.5,
    students: 3800,
    duration: "24h",
    category: "Cloud Computing",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "GCP Fundamentals", duration: "2h" },
      { title: "Compute Services", duration: "4h" },
      { title: "Storage & Databases", duration: "4h" },
      { title: "BigQuery & Analytics", duration: "3.5h" },
      { title: "Networking", duration: "2.5h" },
      { title: "Security & IAM", duration: "3h" },
      { title: "Machine Learning on GCP", duration: "3h" },
      { title: "Cost Optimization", duration: "2h" },
    ],
    whatIncluded: [
      "24 hours of video content",
      "GCP architecture templates",
      "Cost analysis tools",
      "Project starter code",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "cloud-003",
    title: "Microsoft Azure from Zero to Hero",
    description:
      "Complete Azure certification course. Learn Virtual Machines, App Services, Databases, and enterprise solutions.",
    instructor: "Thomas Anderson",
    thumbnail:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.6,
    students: 6200,
    duration: "32h",
    category: "Cloud Computing",
    isPaid: false,
    level: "Beginner",
    chapters: [
      { title: "Azure Fundamentals", duration: "2.5h" },
      { title: "Core Services", duration: "4h" },
      { title: "Virtual Machines & Networking", duration: "4h" },
      { title: "App Services", duration: "3h" },
      { title: "Databases & Storage", duration: "4h" },
      { title: "Azure DevOps", duration: "3.5h" },
      { title: "Security & Compliance", duration: "3h" },
      { title: "Monitoring & Management", duration: "2.5h" },
      { title: "Real-world Scenarios", duration: "3.5h" },
    ],
    whatIncluded: [
      "32 hours of video content",
      "Azure sample projects",
      "Certification prep materials",
      "Policy and compliance guides",
      "Certificate of completion",
      "Lifetime access",
    ],
  },

  // ============= DevOps =============
  {
    id: "devops-001",
    title: "Docker & Kubernetes Mastery",
    description:
      "Learn containerization with Docker and orchestration with Kubernetes. Deploy scalable applications.",
    instructor: "Viktor Petrov",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 94.99,
    rating: 4.8,
    students: 7600,
    duration: "28h",
    category: "DevOps",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "Docker Basics", duration: "3h" },
      { title: "Dockerfile & Images", duration: "3h" },
      { title: "Docker Compose", duration: "2.5h" },
      { title: "Kubernetes Fundamentals", duration: "4h" },
      { title: "Deployments & Services", duration: "4h" },
      { title: "Scaling & Load Balancing", duration: "3h" },
      { title: "Monitoring & Logging", duration: "3h" },
      { title: "Real-world K8s Project", duration: "2.5h" },
    ],
    whatIncluded: [
      "28 hours of video content",
      "Dockerfile templates",
      "Kubernetes manifests",
      "Best practices guide",
      "Certificate of completion",
      "Lifetime access",
      "Community support",
    ],
  },
  {
    id: "devops-002",
    title: "CI/CD Pipelines with Jenkins & GitLab",
    description:
      "Master continuous integration and continuous deployment. Automate your entire software delivery process.",
    instructor: "Carlos Mendez",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.5,
    students: 5400,
    duration: "20h",
    category: "DevOps",
    isPaid: false,
    level: "Intermediate",
    chapters: [
      { title: "CI/CD Concepts", duration: "2h" },
      { title: "Git Workflows", duration: "2h" },
      { title: "Jenkins Setup & Configuration", duration: "3.5h" },
      { title: "Pipeline Creation", duration: "4h" },
      { title: "GitLab CI/CD", duration: "3h" },
      { title: "Testing & Code Quality", duration: "2.5h" },
      { title: "Deployment Strategies", duration: "2.5h" },
      { title: "Monitoring Pipelines", duration: "1h" },
    ],
    whatIncluded: [
      "20 hours of video content",
      "Jenkins pipeline examples",
      "GitLab CI configuration",
      "Groovy scripts",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "devops-003",
    title: "Infrastructure as Code with Terraform",
    description:
      "Learn Terraform and IaC principles. Manage cloud infrastructure with code for consistency and scalability.",
    instructor: "Anna Kowalski",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    price: 79.99,
    rating: 4.7,
    students: 6100,
    duration: "22h",
    category: "DevOps",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "Terraform Basics", duration: "2.5h" },
      { title: "Resource Configuration", duration: "3h" },
      { title: "State Management", duration: "2h" },
      { title: "Modules", duration: "2.5h" },
      { title: "AWS Infrastructure with Terraform", duration: "4h" },
      { title: "Workspaces", duration: "1.5h" },
      { title: "Testing & Validation", duration: "2h" },
      { title: "Production Deployment", duration: "2h" },
      { title: "Advanced Patterns", duration: "1.5h" },
    ],
    whatIncluded: [
      "22 hours of video content",
      "Terraform modules",
      "AWS configuration examples",
      "Best practices",
      "Certificate of completion",
      "Lifetime access",
    ],
  },

  // ============= MACHINE LEARNING =============
  {
    id: "ml-001",
    title: "Deep Learning & Neural Networks",
    description:
      "Master deep learning concepts and build neural networks from scratch. Understand the math and implementation.",
    instructor: "Dr. Alexandra Rodriguez",
    thumbnail:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=300&fit=crop",
    price: 139.99,
    rating: 4.9,
    students: 3200,
    duration: "40h",
    category: "Machine Learning",
    isPaid: true,
    level: "Advanced",
    chapters: [
      { title: "Neural Network Fundamentals", duration: "3h" },
      { title: "Forward & Backpropagation", duration: "4h" },
      { title: "Activation Functions", duration: "2.5h" },
      { title: "CNNs for Computer Vision", duration: "5h" },
      { title: "RNNs & Transformers", duration: "6h" },
      { title: "Transfer Learning", duration: "3.5h" },
      { title: "Optimization Techniques", duration: "3h" },
      { title: "Fine-tuning & Deployment", duration: "3.5h" },
      { title: "Research Paper Implementation", duration: "6h" },
      { title: "Capstone Project", duration: "3.5h" },
    ],
    whatIncluded: [
      "40 hours of video content",
      "PyTorch implementation guide",
      "Research papers",
      "Pre-trained models",
      "Certificate of completion",
      "Lifetime access",
      "Research community",
    ],
  },
  {
    id: "ml-002",
    title: "Natural Language Processing with Transformers",
    description:
      "Learn NLP and transformer architecture. Build chatbots, sentiment analysis, and language models.",
    instructor: "Dr. Yuki Tanaka",
    thumbnail:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.7,
    students: 5800,
    duration: "32h",
    category: "Machine Learning",
    isPaid: false,
    level: "Intermediate",
    chapters: [
      { title: "NLP Fundamentals", duration: "2.5h" },
      { title: "Text Preprocessing", duration: "2h" },
      { title: "Word Embeddings", duration: "3h" },
      { title: "Transformer Architecture", duration: "4h" },
      { title: "BERT & GPT Models", duration: "4h" },
      { title: "Fine-tuning Language Models", duration: "4h" },
      { title: "Sentiment Analysis", duration: "3.5h" },
      { title: "Chatbots & Dialogue Systems", duration: "3.5h" },
      { title: "Production NLP", duration: "2h" },
    ],
    whatIncluded: [
      "32 hours of video content",
      "HuggingFace transformers guide",
      "Pre-trained models",
      "Dataset resources",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "ml-003",
    title: "Computer Vision & Image Processing",
    description:
      "Build powerful computer vision systems. Learn object detection, segmentation, and image classification.",
    instructor: "Prof. Wei Liu",
    thumbnail:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=300&fit=crop",
    price: 119.99,
    rating: 4.8,
    students: 4100,
    duration: "36h",
    category: "Machine Learning",
    isPaid: true,
    level: "Advanced",
    chapters: [
      { title: "Image Fundamentals", duration: "2.5h" },
      { title: "Filters & Transformations", duration: "3h" },
      { title: "Feature Detection", duration: "3h" },
      { title: "CNNs for Classification", duration: "4h" },
      { title: "Object Detection (YOLO, R-CNN)", duration: "5h" },
      { title: "Semantic Segmentation", duration: "4h" },
      { title: "Instance Segmentation", duration: "3.5h" },
      { title: "Face Recognition", duration: "3h" },
      { title: "3D Vision", duration: "2.5h" },
      { title: "Production Deployment", duration: "2.5h" },
    ],
    whatIncluded: [
      "36 hours of video content",
      "OpenCV & PyTorch guides",
      "Dataset resources",
      "Trained models",
      "Certificate of completion",
      "Lifetime access",
      "Model zoo access",
    ],
  },

  // ============= FULL STACK =============
  {
    id: "fullstack-001",
    title: "MERN Stack Complete Course",
    description:
      "Build full-stack applications with MongoDB, Express, React, and Node.js. From zero to deployment.",
    instructor: "Hassan Ibrahim",
    thumbnail:
      "https://images.unsplash.com/photo-1516321349824-a69e99f46108?w=500&h=300&fit=crop",
    price: 109.99,
    rating: 4.8,
    students: 8200,
    duration: "38h",
    category: "Full Stack",
    isPaid: true,
    level: "Intermediate",
    chapters: [
      { title: "Project Setup", duration: "2h" },
      { title: "MongoDB Basics", duration: "3h" },
      { title: "Express API Development", duration: "4h" },
      { title: "React Frontend", duration: "5h" },
      { title: "Node.js Backend", duration: "4.5h" },
      { title: "Authentication", duration: "3h" },
      { title: "Payment Integration", duration: "2.5h" },
      { title: "Deployment", duration: "3h" },
      { title: "Building E-commerce App", duration: "8h" },
      { title: "Optimization & Best Practices", duration: "2h" },
    ],
    whatIncluded: [
      "38 hours of video content",
      "Project starter code",
      "Database schemas",
      "API documentation",
      "Certificate of completion",
      "Lifetime access",
      "GitHub access",
    ],
  },
  {
    id: "fullstack-002",
    title: "Django & React Full Stack",
    description:
      "Create modern web applications with Django backend and React frontend. Complete full-stack development.",
    instructor: "Elena Mikhailov",
    thumbnail:
      "https://images.unsplash.com/photo-1516321349824-a69e99f46108?w=500&h=300&fit=crop",
    price: 0,
    rating: 4.6,
    students: 6400,
    duration: "35h",
    category: "Full Stack",
    isPaid: false,
    level: "Intermediate",
    chapters: [
      { title: "Django Fundamentals", duration: "3h" },
      { title: "Django Models & ORM", duration: "3.5h" },
      { title: "REST API with Django", duration: "4h" },
      { title: "React Setup & Basics", duration: "3h" },
      { title: "React Components & State", duration: "3.5h" },
      { title: "API Integration", duration: "3h" },
      { title: "Authentication", duration: "2.5h" },
      { title: "Database Optimization", duration: "2h" },
      { title: "Deployment", duration: "2h" },
      { title: "Building a Project", duration: "4.5h" },
    ],
    whatIncluded: [
      "35 hours of video content",
      "Django project structure",
      "React component templates",
      "Database design",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
  {
    id: "fullstack-003",
    title: "Python Flask & Vue.js",
    description:
      "Build lightweight full-stack applications with Flask and Vue.js. Perfect for rapid development.",
    instructor: "Marco Rossi",
    thumbnail:
      "https://images.unsplash.com/photo-1516321349824-a69e99f46108?w=500&h=300&fit=crop",
    price: 79.99,
    rating: 4.5,
    students: 4300,
    duration: "24h",
    category: "Full Stack",
    isPaid: true,
    level: "Beginner",
    chapters: [
      { title: "Flask Basics", duration: "2.5h" },
      { title: "Routes & Templates", duration: "2.5h" },
      { title: "Database with SQLAlchemy", duration: "3h" },
      { title: "RESTful APIs", duration: "2.5h" },
      { title: "Vue.js Fundamentals", duration: "3h" },
      { title: "Vue Components", duration: "2.5h" },
      { title: "Axios & API Calls", duration: "2h" },
      { title: "Authentication", duration: "1.5h" },
      { title: "Deployment", duration: "1.5h" },
      { title: "Building a Todo App", duration: "2h" },
    ],
    whatIncluded: [
      "24 hours of video content",
      "Flask app templates",
      "Vue.js project files",
      "SQL queries",
      "Certificate of completion",
      "Lifetime access",
    ],
  },
];

// Helper functions
export function getAllCourses(): Course[] {
  return coursesDatabase;
}

export function getCourseById(id: string): Course | undefined {
  return coursesDatabase.find((course) => course.id === id);
}

export function getCoursesByCategory(category: string): Course[] {
  return coursesDatabase.filter((course) => course.category === category);
}

export function getAllCategories(): string[] {
  const categories = new Set(coursesDatabase.map((course) => course.category));
  return Array.from(categories).sort();
}

export function searchCourses(query: string): Course[] {
  const lowerQuery = query.toLowerCase();
  return coursesDatabase.filter(
    (course) =>
      course.title.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      course.instructor.toLowerCase().includes(lowerQuery) ||
      course.category.toLowerCase().includes(lowerQuery)
  );
}
