import React, { useState } from 'react';
import { JobCard } from './JobCard';
import { Button } from '@/components/ui/button';
import { useJobs } from '@/contexts/JobContext';
import { RotateCcw, X, Heart, Bookmark } from 'lucide-react';
import { toast } from 'sonner';

export const SwipeInterface: React.FC = () => {
  const { getCurrentJob, swipeJob, undoLastSwipe, loadMoreJobs } = useJobs();
  const currentJob = getCurrentJob();

  const handleSwipe = (direction: 'left' | 'right' | 'up') => {
    if (!currentJob) return;

    swipeJob(currentJob.id, direction);

    // Show feedback toast
    switch (direction) {
      case 'left':
        toast.error('Job passed');
        break;
      case 'right':
        toast.success('Application sent!');
        break;
      case 'up':
        toast.info('Job saved for later');
        break;
    }
  };

  const handleUndo = () => {
    const success = undoLastSwipe();
    if (success) {
      toast.info('Last action undone');
    } else {
      toast.error('No actions to undo');
    }
  };

  if (!currentJob) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
        <div className="text-center space-y-4">
          <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
            <Heart className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">No more jobs!</h2>
          <p className="text-gray-600 max-w-md">
            You've swiped through all available jobs. Check back later for new opportunities or adjust your preferences.
          </p>
          <Button onClick={loadMoreJobs} className="mt-4">
            Load More Jobs
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-6 p-4 max-w-md mx-auto">
      {/* Job Cards Stack */}
      <div className="relative w-full h-[600px]">
        <div className="absolute inset-0">
          <JobCard
            job={currentJob}
            onSwipe={handleSwipe}
            isTop={true}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4 w-full">
        <Button
          variant="outline"
          size="icon"
          className="w-14 h-14 rounded-full border-red-200 hover:bg-red-50 hover:border-red-300"
          onClick={() => handleSwipe('left')}
        >
          <X className="w-6 h-6 text-red-500" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="w-12 h-12 rounded-full border-gray-200 hover:bg-gray-50"
          onClick={handleUndo}
        >
          <RotateCcw className="w-5 h-5 text-gray-500" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="w-14 h-14 rounded-full border-blue-200 hover:bg-blue-50 hover:border-blue-300"
          onClick={() => handleSwipe('up')}
        >
          <Bookmark className="w-6 h-6 text-blue-500" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="w-14 h-14 rounded-full border-green-200 hover:bg-green-50 hover:border-green-300"
          onClick={() => handleSwipe('right')}
        >
          <Heart className="w-6 h-6 text-green-500" />
        </Button>
      </div>

      {/* Instructions */}
      <div className="text-center space-y-2">
        <p className="text-sm text-gray-600">
          Swipe or tap to make your choice
        </p>
        <div className="flex justify-center space-x-6 text-xs text-gray-500">
          <span className="flex items-center">
            <X className="w-3 h-3 mr-1 text-red-500" />
            Pass
          </span>
          <span className="flex items-center">
            <Bookmark className="w-3 h-3 mr-1 text-blue-500" />
            Save
          </span>
          <span className="flex items-center">
            <Heart className="w-3 h-3 mr-1 text-green-500" />
            Apply
          </span>
        </div>
      </div>
    </div>
  );
};