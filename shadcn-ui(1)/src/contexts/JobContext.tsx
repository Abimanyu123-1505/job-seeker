import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Job, SwipeAction, Application } from '@/types';
import { mockJobs, mockApplications } from '@/lib/mockData';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useAuth } from './AuthContext';

interface JobContextType {
  jobs: Job[];
  currentJobIndex: number;
  swipeHistory: SwipeAction[];
  applications: Application[];
  isLoading: boolean;
  swipeJob: (jobId: string, direction: 'left' | 'right' | 'up') => void;
  undoLastSwipe: () => boolean;
  getCurrentJob: () => Job | null;
  getJobById: (id: string) => Job | undefined;
  searchJobs: (query: string, filters?: any) => Job[];
  loadMoreJobs: () => void;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const useJobs = () => {
  const context = useContext(JobContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};

interface JobProviderProps {
  children: ReactNode;
}

export const JobProvider: React.FC<JobProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [swipeHistory, setSwipeHistory] = useLocalStorage<SwipeAction[]>('swipe_history', []);
  const [applications, setApplications] = useLocalStorage<Application[]>('applications', mockApplications);
  const [isLoading, setIsLoading] = useState(false);

  const swipeJob = (jobId: string, direction: 'left' | 'right' | 'up') => {
    if (!user) return;

    const swipeAction: SwipeAction = {
      id: `swipe-${Date.now()}`,
      userId: user.id,
      jobId,
      action: direction,
      timestamp: new Date().toISOString(),
      matchScore: Math.random() * 100
    };

    setSwipeHistory(prev => [...prev, swipeAction]);

    // If swiped right (accepted), create application
    if (direction === 'right') {
      const job = jobs.find(j => j.id === jobId);
      if (job) {
        const application: Application = {
          id: `app-${Date.now()}`,
          userId: user.id,
          jobId,
          resumeId: 'resume-1',
          status: 'pending',
          appliedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          job,
          resume: {} as any
        };
        setApplications(prev => [...prev, application]);
      }
    }

    setCurrentJobIndex(prev => prev + 1);
  };

  const undoLastSwipe = (): boolean => {
    if (swipeHistory.length === 0) return false;

    setSwipeHistory(prev => prev.slice(0, -1));
    setCurrentJobIndex(prev => Math.max(0, prev - 1));

    const lastSwipe = swipeHistory[swipeHistory.length - 1];
    if (lastSwipe?.action === 'right') {
      setApplications(prev => prev.filter(app => app.jobId !== lastSwipe.jobId));
    }

    return true;
  };

  const getCurrentJob = (): Job | null => {
    const swipedJobIds = new Set(swipeHistory.map(s => s.jobId));
    const availableJobs = jobs.filter(job => !swipedJobIds.has(job.id));
    return availableJobs[0] || null;
  };

  const getJobById = (id: string): Job | undefined => {
    return jobs.find(job => job.id === id);
  };

  const searchJobs = (query: string, filters?: any): Job[] => {
    return jobs.filter(job => {
      const matchesQuery = !query || 
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.company.name.toLowerCase().includes(query.toLowerCase()) ||
        job.description.toLowerCase().includes(query.toLowerCase());

      const matchesLocation = !filters?.location ||
        job.location.city.toLowerCase().includes(filters.location.toLowerCase());

      const matchesSalary = !filters?.salaryMin || 
        (job.salaryMin && job.salaryMin >= filters.salaryMin);

      const matchesJobType = !filters?.jobType || 
        job.jobType === filters.jobType;

      return matchesQuery && matchesLocation && matchesSalary && matchesJobType;
    });
  };

  const loadMoreJobs = () => {
    setIsLoading(true);
    setTimeout(() => {
      setJobs(prev => [...prev, ...mockJobs.map(job => ({ 
        ...job, 
        id: `${job.id}-${Date.now()}` 
      }))]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        currentJobIndex,
        swipeHistory,
        applications,
        isLoading,
        swipeJob,
        undoLastSwipe,
        getCurrentJob,
        getJobById,
        searchJobs,
        loadMoreJobs
      }}
    >
      {children}
    </JobContext.Provider>
  );
};