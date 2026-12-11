export const projectsData = [
  // 1. LEXASSIST
  {
    id: 'lexassist',
    category: 'AI/ML',
    featured: true,
    title: 'LexAssist – AI-Powered Legal & Tax Assistant',
    subtitle: 'RAG-Based Legal & Tax Document Assistant',
    shortDescription:
      'An AI-powered legal and tax document assistant using Retrieval-Augmented Generation (RAG) to analyze legal documents and provide contextual multilingual answers.',
    description:
      'An AI-powered legal and tax document assistant using Retrieval-Augmented Generation (RAG) to analyze legal documents, retrieve relevant information, and provide contextual answers in multiple languages.',
    highlights: [
      'Hybrid retrieval pipeline combining FAISS vector search and BM25',
      'Sentence Transformers embeddings paired with Groq LLM inference',
      'FastAPI backend with SQLite persistence and a React frontend',
      'Contextual legal and tax question answering across multiple languages'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'Groq LLM',
      'FAISS',
      'BM25',
      'Sentence Transformers',
      'RAG',
      'SQLite',
      'NLP'
    ],
    githubUrl: 'https://github.com/purplemadhu2910/lexassist',
    liveUrl: 'https://lexassist-1paa.onrender.com/',
    accent: {
      from: '#7c3aed',
      to: '#6366f1',
      glow: 'rgba(124,58,237,0.25)',
      border: 'rgba(124,58,237,0.3)',
      badge: {
        bg: 'rgba(124,58,237,0.12)',
        text: '#a78bfa',
        border: 'rgba(124,58,237,0.25)'
      }
    },
    lightAccent: 'rose',
    imageBg: 'bg-rose-50'
  },

  // 2. VEHICLE COST PREDICTION
  {
    id: 'vehicle-cost-prediction',
    category: 'AI/ML',
    featured: false,
    title: 'Vehicle Transportation Cost Prediction (VCP)',
    subtitle: 'ML Logistics Cost Estimator & Route Dashboard',
    shortDescription:
      'Developed during my L&T internship, this ML application predicts vehicle transportation unit rates with Gradient Boosting, an interactive Streamlit dashboard, and route visualization.',
    description:
      'Developed during my L&T internship, this machine learning application predicts vehicle transportation unit rates using historical logistics data, vehicle specifications, distance, and transportation parameters. Features a Gradient Boosting model, interactive Streamlit dashboard, and route visualization.',
    highlights: [
      'Predicts vehicle transportation unit rates from historical logistics data and vehicle specs',
      'Evaluated Gradient Boosting Regressor and Random Forest models with Scikit-learn',
      'Interactive Streamlit dashboard for live rate prediction and parameter exploration',
      'Geospatial route visualization powered by Folium and OpenStreetMap'
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Gradient Boosting Regressor',
      'Random Forest',
      'Machine Learning',
      'Streamlit',
      'Folium',
      'OpenStreetMap'
    ],
    githubUrl: 'https://github.com/purplemadhu2910/VCP',
    liveUrl: '',
    accent: {
      from: '#0891b2',
      to: '#0d9488',
      glow: 'rgba(8,145,178,0.25)',
      border: 'rgba(8,145,178,0.3)',
      badge: {
        bg: 'rgba(8,145,178,0.12)',
        text: '#67e8f9',
        border: 'rgba(8,145,178,0.25)'
      }
    },
    lightAccent: 'cyan',
    imageBg: 'bg-cyan-50'
  },

  // 3. AI RESUME SCREENING SYSTEM
  {
    id: 'resume-screener',
    category: 'Web Dev',
    featured: false,
    title: 'AI Resume Screening System',
    subtitle: 'NLP-Based Resume & Job Matching App',
    shortDescription:
      'An AI-powered resume screening application that analyzes resumes against job descriptions using NLP, extracts relevant skills, and evaluates keyword similarity.',
    description:
      'An AI-powered resume screening application that analyzes resumes against job descriptions using Natural Language Processing. Extracts relevant skills, evaluates keyword similarity, and helps identify suitable candidates through automated resume matching.',
    highlights: [
      'TF-IDF vectorization and Cosine Similarity scoring via Scikit-learn',
      'Automated skill extraction and keyword similarity evaluation against job descriptions',
      'Flask backend API paired with an interactive React frontend',
      'Streamlines candidate shortlisting through automated resume matching'
    ],
    technologies: [
      'Python',
      'NLP',
      'TF-IDF',
      'Cosine Similarity',
      'Scikit-learn',
      'Machine Learning',
      'Flask',
      'React'
    ],
    githubUrl: 'https://github.com/purplemadhu2910/resume-screener',
    liveUrl: '',
    accent: {
      from: '#059669',
      to: '#0d9488',
      glow: 'rgba(5,150,105,0.25)',
      border: 'rgba(5,150,105,0.3)',
      badge: {
        bg: 'rgba(5,150,105,0.12)',
        text: '#6ee7b7',
        border: 'rgba(5,150,105,0.25)'
      }
    },
    lightAccent: 'emerald',
    imageBg: 'bg-emerald-50'
  },

  // 4. TRADING ECONOMICS DATA EXTRACTION - L&T
  {
    id: 'economic-data-extraction',
    category: 'Data & Automation',
    featured: false,
    title: 'Economic Data Extraction & Monitoring',
    subtitle: 'Automated Trading Economics Scraping Pipeline',
    shortDescription:
      'Python-based data extraction solution to collect economic indicators and currency exchange rates from Trading Economics and store structured outputs in Excel.',
    description:
      'Developed a Python-based data extraction solution to collect economic indicators and financial information from Trading Economics, including currency exchange rates. Automated data processing and structured storage into Excel spreadsheets for further analysis.',
    highlights: [
      'Automated web scraping of economic indicators and currency exchange rates using Requests and BeautifulSoup',
      'Cleaned and structured extracted financial datasets with Pandas',
      'Exported formatted reports directly to Excel spreadsheets via OpenPyXL',
      'Built during L&T internship to streamline recurring economic monitoring'
    ],
    technologies: [
      'Python',
      'Web Scraping',
      'Requests',
      'BeautifulSoup',
      'Pandas',
      'OpenPyXL',
      'Excel',
      'Data Processing'
    ],
    githubUrl: '',
    liveUrl: '',
    accent: {
      from: '#2563eb',
      to: '#4f46e5',
      glow: 'rgba(37,99,235,0.25)',
      border: 'rgba(37,99,235,0.3)',
      badge: {
        bg: 'rgba(37,99,235,0.12)',
        text: '#93c5fd',
        border: 'rgba(37,99,235,0.25)'
      }
    },
    lightAccent: 'blue',
    imageBg: 'bg-blue-50'
  },

  // 5. AI-POWERED TEAMS CHATBOT - L&T
  {
    id: 'ai-teams-chatbot',
    category: 'AI/ML',
    featured: false,
    title: 'AI-Powered Teams Chatbot',
    subtitle: 'Hybrid-RAG Internal Knowledge Assistant',
    shortDescription:
      'Designed an internal knowledge assistant for Microsoft Teams using hybrid RAG combining BM25 keyword search and semantic search over internal documents.',
    description:
      'Designed an AI-powered internal knowledge assistant concept for Microsoft Teams using Retrieval-Augmented Generation. Explored a hybrid retrieval architecture combining BM25 keyword search and semantic search to retrieve relevant information from internal documents and generate contextual responses.',
    highlights: [
      'Hybrid retrieval architecture combining BM25 keyword search and semantic vector embeddings',
      'FastAPI service layer for document retrieval and LLM response generation',
      'Designed for querying internal manuals and organizational knowledge bases',
      'Contextual response generation grounded in retrieved internal documentation'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'RAG',
      'BM25',
      'Semantic Search',
      'Vector Embeddings',
      'LLMs',
      'NLP'
    ],
    githubUrl: 'https://github.com/purplemadhu2910/RAG-Based-ChatBot-UserManual',
    liveUrl: '',
    accent: {
      from: '#7c3aed',
      to: '#4f46e5',
      glow: 'rgba(124,58,237,0.25)',
      border: 'rgba(124,58,237,0.3)',
      badge: {
        bg: 'rgba(124,58,237,0.12)',
        text: '#a78bfa',
        border: 'rgba(124,58,237,0.25)'
      }
    },
    lightAccent: 'violet',
    imageBg: 'bg-violet-50'
  },

  // 6. ALGORITHM VISUALIZER
  {
    id: 'algorithm-visualizer',
    category: 'Web Dev',
    featured: false,
    title: 'Algorithm Visualizer',
    subtitle: 'Interactive Sorting & Searching Step Tracer',
    shortDescription:
      'An interactive, dependency-free web application built with vanilla HTML, CSS, and JavaScript that visualizes sorting and searching algorithms step by step on custom user inputs.',
    description:
      'An interactive, dependency-free web application built with vanilla HTML5, CSS3, and ES6+ JavaScript that demonstrates how common sorting and searching algorithms execute step by step on user-provided integers, complete with execution traces and complexity summaries.',
    highlights: [
      'Sorting algorithms: Bubble, Selection, Insertion, Quick, and Merge Sort',
      'Searching algorithms: Linear Search, Binary Search, BFS, and DFS on a Binary Search Tree (BST)',
      'Step-by-step execution trace logging comparisons, swaps, partitions, merges, and node visits',
      'End-of-run summary cards covering time/space complexity, use cases, and trade-offs with zero dependencies'
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'Data Structures & Algorithms',
      'Binary Search Tree'
    ],
    githubUrl: 'https://github.com/purplemadhu2910/algorithm_visualizer',
    liveUrl: 'https://purplemadhu2910.github.io/algorithm_visualizer/',
    accent: {
      from: '#d97706',
      to: '#ea580c',
      glow: 'rgba(217,119,6,0.25)',
      border: 'rgba(217,119,6,0.3)',
      badge: {
        bg: 'rgba(217,119,6,0.12)',
        text: '#fbbf24',
        border: 'rgba(217,119,6,0.25)'
      }
    },
    lightAccent: 'amber',
    imageBg: 'bg-amber-50'
  }
];

export const projectCategories = ['All', 'AI/ML', 'Web Dev', 'Data & Automation'];
