export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  location?: {
    city: string;
    state: string;
    country: string;
  };
  preferences?: {
    jobTypes: string[];
    industries: string[];
    salaryMin?: number;
    salaryMax?: number;
    remoteWork: boolean;
  };
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Job {
  id: string;
  title: string;
  company: {
    name: string;
    logo?: string;
    description?: string;
    industry?: string;
    size?: string;
    website?: string;
  };
  description: string;
  requirements: string[];
  salaryMin?: number;
  salaryMax?: number;
  location: {
    city: string;
    state: string;
    country: string;
    isRemote: boolean;
  };
  jobType: 'full-time' | 'part-time' | 'contract' | 'internship';
  experienceLevel: 'entry' | 'mid' | 'senior' | 'executive';
  industry: string;
  benefits?: string[];
  postedDate: string;
  expiresAt?: string;
  viewCount: number;
  applicationCount: number;
  isActive: boolean;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
    website?: string;
    linkedin?: string;
    github?: string;
  };
  summary: string;
  experiences: Experience[];
  educations: Education[];
  skills: {
    technical: string[];
    soft: string[];
    languages: { language: string; proficiency: string }[];
  };
  additionalSections: {
    projects?: Project[];
    certifications?: Certification[];
    awards?: Award[];
    volunteer?: VolunteerWork[];
  };
  templateId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  isCurrentJob: boolean;
  description: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  relevantCoursework?: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  github?: string;
  startDate: string;
  endDate?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  dateIssued: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface Award {
  id: string;
  name: string;
  issuer: string;
  date: string;
  description?: string;
}

export interface VolunteerWork {
  id: string;
  organization: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  description: string[];
}

export interface Application {
  id: string;
  userId: string;
  jobId: string;
  resumeId: string;
  status: 'pending' | 'reviewed' | 'interview' | 'rejected' | 'accepted';
  coverLetter?: string;
  appliedAt: string;
  updatedAt: string;
  employerNotes?: string;
  job: Job;
  resume: Resume;
}

export interface SwipeAction {
  id: string;
  userId: string;
  jobId: string;
  action: 'left' | 'right' | 'up'; // left = reject, right = accept, up = save for later
  timestamp: string;
  matchScore?: number;
}

export interface SwipeGesture {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  isDragging: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'application_update' | 'new_match' | 'interview_scheduled' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

export type SwipeDirection = 'left' | 'right' | 'up' | null;