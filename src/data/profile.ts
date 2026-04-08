export const profile = {
  name: 'Mostafa Razavi Ghods',
  title: 'AI Scientist & PhD Researcher',
  subtitle: 'Multimodal Behavior Analysis · Human-Robot Interaction · LLMs',
  institution: 'Institute of Data Science, University of Greifswald',
  location: 'Greifswald, Germany',
  email: 'mostafa.razavighods@uni-greifswald.de',
  emailAlt: 'razavi@ieee.org',
  phone: '+49 (175) 378 9349',
  github: 'splendidcomputer',
  scholar: 'https://scholar.google.com/citations?hl=en&user=FjVpZqQAAAAJ&view_op=list_works&sortby=pubdate',
  universityProfile: 'https://datascience.uni-greifswald.de/team/mostafa-razavi-ghods/',
  bio: `PhD candidate at the Institute of Data Science researching Multimodal Behavior Analysis. 
  Investigating how diverse data modalities can be integrated to model and interpret complex 
  human behaviors, particularly in the context of Human-Robot Interaction (HRI). Leveraging 
  advanced AI techniques including statistical pattern recognition, Retrieval-Augmented Generation 
  (RAG), and training/fine-tuning of Large Language Models (LLMs) to build adaptive and 
  context-aware systems. Currently working with the Franka Research 3 robot and the ROS framework.`,
};

export const researchInterests = [
  { label: 'Multimodal Behavior Analysis', icon: 'brain', level: 95 },
  { label: 'Human-Robot Interaction (HRI)', icon: 'bot', level: 92 },
  { label: 'Large Language Models & RAG', icon: 'cpu', level: 90 },
  { label: 'Statistical Pattern Recognition', icon: 'activity', level: 93 },
  { label: 'Deep Learning & Neural Networks', icon: 'layers', level: 88 },
  { label: 'ROS & Franka Research 3', icon: 'settings', level: 78 },
];

export const skills = {
  'AI & Data Science': [
    'Python', 'PyTorch', 'TensorFlow', 'Keras',
    'LangChain', 'Scikit-learn', 'Pandas', 'NumPy',
    'Transformers (HuggingFace)', 'RAG Pipelines', 'LLM Fine-tuning',
  ],
  'Robotics & Systems': [
    'ROS / ROS2', 'Franka Research 3', 'C++', 'Linux (Debian)', 'Bash',
  ],
  'Software Engineering': [
    'TypeScript', 'React', 'Node.js', 'Docker', 'Kubernetes',
    'SQL / MongoDB', 'Git', 'CI/CD Pipelines',
  ],
  'Research Tools': [
    'MATLAB', 'R', 'LaTeX', 'Statistical Analysis',
    'Dimensionality Reduction', 'NLP Annotation',
  ],
};

export const experience = [
  {
    period: 'Apr 2025 – Present',
    role: 'PhD Researcher & AI Developer',
    org: 'Institute of Data Science, University of Greifswald',
    location: 'Greifswald, Germany',
    highlights: [
      'Researching Multimodal Behavior Analysis in Human-Robot Interaction context.',
      'Implementing RAG pipelines and fine-tuning LLMs for context-aware robot behavior.',
      'Working with Franka Research 3 and ROS for real-world HRI experiments.',
    ],
    tags: ['HRI', 'LLMs', 'RAG', 'ROS', 'Franka'],
  },
  {
    period: 'Jul 2025 – Oct 2025',
    role: 'Scientific Assistant',
    org: 'Data Integration Center (DIZ), University Medicine Greifswald',
    location: 'Greifswald, Germany',
    highlights: [
      'Developing NLP approaches for automated medical data annotation.',
      'Enhancing medical data integration and analysis workflows.',
    ],
    tags: ['NLP', 'Medical AI', 'Data Integration'],
  },
  {
    period: 'Feb 2023 – Jun 2025',
    role: 'Data Scientist & Web Developer',
    org: 'Progwise',
    location: 'Greifswald, Germany',
    highlights: [
      'Led development of George-AI, an LLM-powered customer engagement platform using LangChain.',
      'Directed AI and statistics for the Emotional Territories project, improving sentiment accuracy by 15%.',
    ],
    tags: ['LangChain', 'TypeScript', 'React', 'Sentiment Analysis'],
  },
  {
    period: 'Jun 2022 – Dec 2022',
    role: 'AI & Robotics Lab Researcher',
    org: 'University of Greifswald',
    location: 'Greifswald, Germany',
    highlights: [
      'Developed data analysis and visualization tools for autonomous robotics systems.',
      'Utilized Python, TensorFlow, and ROS for research experiments.',
      'Managed Linux systems and migrated department server infrastructure.',
    ],
    tags: ['Python', 'TensorFlow', 'ROS', 'Linux'],
  },
  {
    period: '2020 – 2022',
    role: 'AI Researcher',
    org: 'University of Beira Interior',
    location: 'Covilhã, Portugal',
    highlights: [
      'Pioneered non-cooperative biometric recognition achieving 93% accuracy.',
      'Developed novel data mining techniques for behavioral prediction in education.',
    ],
    tags: ['Deep Learning', 'Biometrics', 'Data Mining'],
  },
  {
    period: 'Sep 2016 – Sep 2020',
    role: 'ML Instructor & Researcher',
    org: 'Azad University of Mashhad',
    location: 'Mashhad, Iran',
    highlights: [
      'Instructed advanced AI/ML courses: Neural Networks, Statistical Pattern Recognition, Data Mining.',
      'Mentored 30+ students on research methodologies and theses.',
      'Contributed to early Kawasaki Disease detection project with medical specialists.',
    ],
    tags: ['Teaching', 'Research', 'Neural Networks', 'Pattern Recognition'],
  },
];

export const education = [
  {
    period: 'Apr 2025 – Present',
    degree: 'PhD in Data Science',
    school: 'University of Greifswald',
    location: 'Greifswald, Germany',
    detail: 'Focus: Multimodal Behavior Analysis & Human-Robot Interaction',
  },
  {
    period: 'Sep 2015 – Sep 2017',
    degree: 'MSc in Computer Science (AI)',
    school: 'Azad University of Mashhad',
    location: 'Mashhad, Iran',
    detail: 'GPA: 19.11/20 · Thesis: Distance Metric Learning for Dimensionality Reduction',
  },
  {
    period: 'Sep 2011 – Jul 2013',
    degree: 'MEng in Computer Science (AI)',
    school: 'International University of Imamreza',
    location: 'Mashhad, Iran',
    detail: 'GPA: 15.24/20',
  },
  {
    period: 'Sep 2007 – Sep 2011',
    degree: 'BSc in Software Engineering',
    school: 'Azad University of Mashhad',
    location: 'Mashhad, Iran',
    detail: 'GPA: 14.71/20 · Project: Face Detection Using Eigenfaces',
  },
];

export const publications = [
  {
    year: 2023,
    title: 'A comprehensive review of energy harvesting and routing strategies for IoT sensors sustainability and communication technology.',
    authors: 'Aldin, H. N. S., Ghods, M. R., et al.',
    venue: 'Sensors International',
    type: 'Journal',
  },
  {
    year: 2020,
    title: 'Strict timed causal consistency as a hybrid consistency model in the cloud environment.',
    authors: 'Aldin, H. N. S., Deldari, H., Moattar, M. H., & Ghods, M. R.',
    venue: 'Future Generation Computer Systems',
    type: 'Journal',
  },
  {
    year: 2019,
    title: 'Consistency models in distributed systems: A survey on definitions, disciplines, challenges and applications.',
    authors: 'Aldin, H. N. S., Deldari, H., Moattar, M. H., & Ghods, M. R.',
    venue: 'arXiv preprint',
    type: 'Preprint',
  },
  {
    year: 2015,
    title: 'Sensor clustering and base station mobilizing in Wireless Sensor Networks using genetic algorithms.',
    authors: 'Baygi, M. R. S., Ghods, M. R., & Veisi, G.',
    venue: 'ICTCK 2015',
    type: 'Conference',
  },
];

export const languages = [
  { lang: 'English', pct: 95 },
  { lang: 'German', pct: 42 },
  { lang: 'Persian', pct: 100 },
  { lang: 'French', pct: 55 },
].map(l => ({
  ...l,
  level: l.pct === 100 ? 'Native'
    : l.pct >= 80 ? 'Professional'
    : l.pct >= 60 ? 'Upper-Intermediate'
    : l.pct >= 40 ? 'Intermediate'
    : 'Beginner',
}));
