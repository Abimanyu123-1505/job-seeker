import { Job, User, Resume, Application } from '@/types';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: {
      name: 'TechCorp Inc.',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=logo',
      description: 'Leading technology company specializing in web applications',
      industry: 'Technology',
      size: '500-1000',
      website: 'https://techcorp.com'
    },
    description: 'We are looking for a passionate Senior Frontend Developer to join our dynamic team. You will be responsible for developing user-facing features using modern web technologies.',
    requirements: [
      '5+ years of React experience',
      'TypeScript proficiency',
      'Experience with modern CSS frameworks',
      'Knowledge of state management (Redux/Zustand)'
    ],
    salaryMin: 100000,
    salaryMax: 140000,
    location: {
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      isRemote: true
    },
    jobType: 'full-time',
    experienceLevel: 'senior',
    industry: 'Technology',
    benefits: ['Health Insurance', 'Stock Options', 'Remote Work', '401k'],
    postedDate: '2024-01-15',
    viewCount: 245,
    applicationCount: 32,
    isActive: true
  },
  {
    id: '2',
    title: 'Product Manager',
    company: {
      name: 'StartupXYZ',
      logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&h=100&fit=crop&crop=logo',
      description: 'Fast-growing startup in the fintech space',
      industry: 'Fintech',
      size: '50-100',
      website: 'https://startupxyz.com'
    },
    description: 'Join our product team to drive the development of innovative financial products. Lead cross-functional teams and own the product roadmap.',
    requirements: [
      '3+ years of product management experience',
      'Experience in fintech or financial services',
      'Strong analytical skills',
      'Excellent communication skills'
    ],
    salaryMin: 120000,
    salaryMax: 160000,
    location: {
      city: 'New York',
      state: 'NY',
      country: 'USA',
      isRemote: false
    },
    jobType: 'full-time',
    experienceLevel: 'mid',
    industry: 'Fintech',
    benefits: ['Health Insurance', 'Equity', 'Flexible PTO'],
    postedDate: '2024-01-18',
    viewCount: 180,
    applicationCount: 28,
    isActive: true
  },
  {
    id: '3',
    title: 'UX/UI Designer',
    company: {
      name: 'Design Studio Pro',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop&crop=logo',
      description: 'Creative design agency working with Fortune 500 clients',
      industry: 'Design',
      size: '20-50',
      website: 'https://designstudiopro.com'
    },
    description: 'Create beautiful and intuitive user experiences for web and mobile applications. Work closely with clients to understand their needs and translate them into design solutions.',
    requirements: [
      'Portfolio showcasing UX/UI work',
      'Proficiency in Figma and Adobe Creative Suite',
      'Understanding of design systems',
      'Experience with user research'
    ],
    salaryMin: 80000,
    salaryMax: 110000,
    location: {
      city: 'Austin',
      state: 'TX',
      country: 'USA',
      isRemote: true
    },
    jobType: 'full-time',
    experienceLevel: 'mid',
    industry: 'Design',
    benefits: ['Health Insurance', 'Creative Budget', 'Remote Work'],
    postedDate: '2024-01-20',
    viewCount: 156,
    applicationCount: 45,
    isActive: true
  },
  {
    id: '4',
    title: 'Backend Engineer',
    company: {
      name: 'CloudTech Solutions',
      logo: 'https://images.unsplash.com/photo-1516387938699-a93567ec168e?w=100&h=100&fit=crop&crop=logo',
      description: 'Cloud infrastructure and DevOps solutions provider',
      industry: 'Technology',
      size: '200-500',
      website: 'https://cloudtech.com'
    },
    description: 'Build scalable backend systems and APIs. Work with microservices architecture and cloud-native technologies.',
    requirements: [
      'Strong experience with Node.js or Python',
      'Database design and optimization',
      'Experience with AWS or Azure',
      'Knowledge of microservices architecture'
    ],
    salaryMin: 95000,
    salaryMax: 130000,
    location: {
      city: 'Seattle',
      state: 'WA',
      country: 'USA',
      isRemote: true
    },
    jobType: 'full-time',
    experienceLevel: 'senior',
    industry: 'Technology',
    benefits: ['Health Insurance', '401k', 'Learning Budget', 'Remote Work'],
    postedDate: '2024-01-22',
    viewCount: 203,
    applicationCount: 67,
    isActive: true
  },
  {
    id: '5',
    title: 'Data Scientist',
    company: {
      name: 'AI Innovations Lab',
      logo: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop&crop=logo',
      description: 'Research and development in artificial intelligence',
      industry: 'AI/ML',
      size: '100-200',
      website: 'https://ailab.com'
    },
    description: 'Apply machine learning techniques to solve complex business problems. Work with large datasets and develop predictive models.',
    requirements: [
      'PhD or Masters in related field',
      'Strong Python and R skills',
      'Experience with ML frameworks',
      'Statistical analysis expertise'
    ],
    salaryMin: 130000,
    salaryMax: 180000,
    location: {
      city: 'Boston',
      state: 'MA',
      country: 'USA',
      isRemote: false
    },
    jobType: 'full-time',
    experienceLevel: 'senior',
    industry: 'AI/ML',
    benefits: ['Health Insurance', 'Research Budget', 'Conference Funding'],
    postedDate: '2024-01-25',
    viewCount: 134,
    applicationCount: 23,
    isActive: true
  }
];

export const mockUser: User = {
  id: 'user-1',
  email: 'john.doe@example.com',
  firstName: 'John',
  lastName: 'Doe',
  phone: '+1-555-0123',
  location: {
    city: 'San Francisco',
    state: 'CA',
    country: 'USA'
  },
  preferences: {
    jobTypes: ['full-time', 'contract'],
    industries: ['Technology', 'Fintech'],
    salaryMin: 100000,
    salaryMax: 150000,
    remoteWork: true
  },
  isActive: true,
  emailVerified: true,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-15T00:00:00Z'
};

export const mockResume: Resume = {
  id: 'resume-1',
  userId: 'user-1',
  title: 'Software Engineer Resume',
  personalInfo: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0123',
    location: 'San Francisco, CA',
    website: 'https://johndoe.dev',
    linkedin: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe'
  },
  summary: 'Experienced software engineer with 5+ years developing scalable web applications using modern JavaScript frameworks and cloud technologies.',
  experiences: [
    {
      id: 'exp-1',
      company: 'Tech Company Inc.',
      position: 'Senior Frontend Developer',
      location: 'San Francisco, CA',
      startDate: '2022-01',
      endDate: undefined,
      isCurrentJob: true,
      description: [
        'Led development of React-based dashboard serving 10k+ daily users',
        'Implemented responsive design reducing mobile bounce rate by 25%',
        'Mentored 3 junior developers on modern JavaScript best practices'
      ]
    },
    {
      id: 'exp-2',
      company: 'Startup Solutions',
      position: 'Full Stack Developer',
      location: 'San Francisco, CA',
      startDate: '2020-06',
      endDate: '2021-12',
      isCurrentJob: false,
      description: [
        'Built RESTful APIs using Node.js and Express serving 1M+ requests/day',
        'Optimized database queries reducing response time by 40%',
        'Collaborated with design team to implement pixel-perfect UI components'
      ]
    }
  ],
  educations: [
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2016-08',
      endDate: '2020-05',
      gpa: '3.8',
      relevantCoursework: ['Data Structures', 'Algorithms', 'Software Engineering', 'Database Systems']
    }
  ],
  skills: {
    technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'AWS', 'Git'],
    soft: ['Leadership', 'Problem Solving', 'Communication', 'Team Collaboration'],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Conversational' }
    ]
  },
  additionalSections: {
    projects: [
      {
        id: 'proj-1',
        name: 'Task Management App',
        description: 'Full-stack web application for team task management with real-time updates',
        technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
        url: 'https://taskapp.com',
        github: 'https://github.com/johndoe/task-app',
        startDate: '2023-01',
        endDate: '2023-03'
      }
    ],
    certifications: [
      {
        id: 'cert-1',
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        dateIssued: '2023-06',
        expiryDate: '2026-06',
        credentialId: 'AWS-12345',
        url: 'https://aws.amazon.com/certification/'
      }
    ]
  },
  templateId: 'template-1',
  isActive: true,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-15T00:00:00Z'
};

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    userId: 'user-1',
    jobId: '1',
    resumeId: 'resume-1',
    status: 'pending',
    coverLetter: 'I am excited to apply for this position...',
    appliedAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    job: mockJobs[0],
    resume: mockResume
  },
  {
    id: 'app-2',
    userId: 'user-1',
    jobId: '2',
    resumeId: 'resume-1',
    status: 'interview',
    appliedAt: '2024-01-18T14:30:00Z',
    updatedAt: '2024-01-22T09:15:00Z',
    job: mockJobs[1],
    resume: mockResume
  }
];