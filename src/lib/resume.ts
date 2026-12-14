
export const resume = {
  name: "Pari Bardia",
  location: "Pune, Maharashtra, India",
  email: "parijain549@gmail.com",
  linkedin: "https://www.linkedin.com/in/paribardia/",
  github: "https://github.com/pari549",

  summary:
    "AI/ML student at KIIT University with hands-on experience in Python, Large Language Models, machine learning, and AI-powered automation. Interested in building reliable, intelligent applications and taking AI solutions from experimentation to practical deployment.",

  rotatingTitles: [
    "AI/ML Engineer",
    "Computer Science Undergraduate",
    "Building Intelligent AI Systems",
    "LLM & RAG Enthusiast",
    "Machine Learning Developer",
    "Turning Ideas Into AI Solutions",
  ],

  education: [
    {
      school: "KIIT University",
      location: "Bhubaneswar, Odisha",
      degree: "B.Tech in Computer Science",
      detail: "CGPA: 9.26 / 10.0",
      period: "2023 – 2027",
    },
  ],

  skills: [
    {
      group: "Programming Languages",
      color: "coral",
      items: ["Python", "Java", "C", "SQL", "HTML"],
    },
    {
      group: "AI & Machine Learning",
      color: "lavender",
      items: [
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "LLMs",
        "RAG",
        "Transformers",
        "LSTM",
        "Graph Neural Networks",
        "Hugging Face",
        "LoRA Fine-Tuning",
      ],
    },
    {
      group: "Libraries & Tools",
      color: "mint",
      items: [
        "PyTorch",
        "NumPy",
        "Pandas",
        "OpenCV",
        "Sentence Transformers",
        "FAISS",
        "Jupyter Notebook",
        "Streamlit",
        "Gradio",
      ],
    },
    {
      group: "Development & Core CS",
      color: "sunshine",
      items: [
        "MySQL",
        "Docker",
        "Git",
        "GitHub",
        "DBMS",
        "OOP",
        "Operating Systems",
        "Computer Networks",
        "Data Warehousing",
      ],
    },
  ],

  experience: [
    {
      role: "AI Data Quality & Automation Intern",
      org: "Rivergo Automation Private Limited",
      location: "Remote",
      period: "June 2026 – August 2026",
      color: "coral",
      image: "/favicon.svg",
      imageAlt: "Rivergo Automation internship",
      bullets: [
        "Audited 500 AI/OCR-generated invoice extractions daily, performing data quality validation and root cause analysis.",
        "Collaborated on quality assurance activities to reduce processing errors by 20% and improve automation pipeline reliability.",
      ],
    },
    {
      role: "Summer Intern",
      org: "Edunet Foundation (Microsoft)",
      location: "Remote",
      period: "April 2025 – May 2025",
      color: "lavender",
      image: "/favicon.svg",
      imageAlt: "Edunet Foundation Microsoft internship",
      bullets: [
        "Applied AI/ML problem-solving workflows to develop a Smart Attendance System.",
        "Implemented real-time face recognition attendance automation using Python, OpenCV, and Flask.",
      ],
    },
  ],

  projects: [
    {
      name: "TrustRAG",
      tagline: "Hallucination-Aware Retrieval-Augmented Generation System",
      color: "lime",
      emoji: "🤖",
      image: "/project-previews/trust_RAG.png",
      imageAlt: "TrustRAG project",
      tech: [
        "Python",
        "FAISS",
        "Sentence Transformers",
        "Ollama",
        "Llama 3.2",
        "Streamlit",
      ],
      details: [
        "Built a retrieval-augmented generation pipeline for semantic document question answering.",
        "Implemented FAISS vector search and transformer-based embeddings for relevant context retrieval.",
        "Added an LLM-as-a-Judge evaluation layer to flag low-confidence responses and identify potential hallucinations.",
        "Developed a Streamlit web application for interacting with the system.",
      ],
      github: "https://github.com/pari549/TrustRAG-Hallucination-Detection",
    },
    {
      name: "AI Invoice Extraction System",
      tagline: "Structured Invoice Data Extraction Using Fine-Tuned LLMs",
      color: "cyan",
      emoji: "📄",
      image: "/project-previews/ai invoice ss.png",
      imageAlt: "AI invoice extraction project",
      tech: [
        "Python",
        "Llama 3",
        "Hugging Face",
        "PEFT",
        "LoRA",
        "Tesseract OCR",
        "PyMuPDF",
        "Gradio",
        "Docker",
      ],
      details: [
        "Fine-tuned Llama 3 using PEFT and LoRA for structured invoice information extraction.",
        "Built a preprocessing pipeline using Tesseract OCR and PyMuPDF to process invoice images and PDFs.",
        "Implemented GST-validated structured JSON extraction.",
        "Containerized the application using Docker and deployed it through a Gradio interface.",
      ],
      github: "https://github.com/pari549/AI-Invoice-Extraction-System",
    },
    {
      name: "Privacy Preservation Through Perturbation",
      tagline: "Research Project on Privacy-Preserving Image Transformations",
      color: "hotpink",
      emoji: "🔐",
      image: "/project-previews/privacy_preservation.png",
      imageAlt: "Privacy preservation research project",
      tech: [
        "Python",
        "Streamlit",
        "Data Perturbation",
        "Jaya Optimization",
        "Image Processing",
      ],
      details: [
        "Engineered a dual-mode image privacy framework implementing reversible and non-recoverable transformations.",
        "Implemented Jaya-optimized reversible image perturbation.",
        "Processed 28×28 RGB images across 49 blocks in 0.0637 seconds.",
        "Demonstrated 100% exact pixel recovery through pixel-wise verification in recoverable mode.",
      ],
      github: "https://github.com/pari549/PrivacyPreservation",
    },
  ],

  activities: [
    {
      title: "Smart Safety Earrings",
      period: "UKIPO Registered Design – 20 August 2025",
      note: "Registered Design No. 6464931",
      image: "/favicon.svg",
      imageAlt: "Smart Safety Earrings registered design",
      details: [
        "Registered intellectual property design featuring emergency and tracking functionality.",
      ],
      badge: "🏆",
      color: "sunshine",
    },
    {
      title: "Colour Changing Smart Eyewear",
      period: "UKIPO Registered Design – 21 August 2025",
      note: "Registered Design No. 6465264",
      image: "/favicon.svg",
      imageAlt: "Colour Changing Smart Eyewear registered design",
      details: [
        "Registered intellectual property design for colour-changing smart eyewear.",
      ],
      badge: "💡",
      color: "cyan",
    },
  ],

  
certifications: [
  {
    name: "Generative AI for Everyone",
    org: "DeepLearning.AI",
    year: "2026",
    color: "lavender"
  },
  {
    name: "Generative AI with Large Language Models",
    org: "DeepLearning.AI – Amazon Web Services",
    year: "2026",
    color: "cyan"
  },
  {
    name: "IBM Machine Learning Professional Certificate",
    org: "IBM",
    year: "2026",
    color: "mint"
  },
  {
    name: "Advanced Learning Algorithms",
    org: "Stanford University",
    year: "2025",
    color: "sunshine"
  },
  {
    name: "Foundation of AI – Virtual Internship Certificate",
    org: "Edunet Foundation",
    year: "2025",
    color: "coral"
  }
],

};

export type Resume = typeof resume;
