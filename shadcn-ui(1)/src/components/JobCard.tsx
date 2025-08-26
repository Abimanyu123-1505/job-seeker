import React from 'react';
import { Job } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, DollarSign, Clock, Users, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { useSwipeGesture } from '@/hooks/useSwipeGesture';

interface JobCardProps {
  job: Job;
  onSwipe: (direction: 'left' | 'right' | 'up') => void;
  isTop?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onSwipe, isTop = false }) => {
  const { touchHandlers, mouseHandlers, getDragOffset, getDragRotation } = useSwipeGesture({
    onSwipe: (direction) => {
      if (direction) onSwipe(direction);
    },
    threshold: 50
  });

  const offset = getDragOffset();
  const rotation = getDragRotation();

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return 'Salary not disclosed';
    if (min && max) return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
    if (min) return `$${(min / 1000).toFixed(0)}k+`;
    return `Up to $${(max! / 1000).toFixed(0)}k`;
  };

  const getSwipeIndicator = () => {
    const absX = Math.abs(offset.x);
    const absY = Math.abs(offset.y);

    if (absX > 30 && absX > absY) {
      return offset.x > 0 ? 'right' : 'left';
    } else if (absY > 30 && absY > absX && offset.y < 0) {
      return 'up';
    }
    return null;
  };

  const indicator = getSwipeIndicator();

  return (
    <Card
      className={`w-full max-w-sm mx-auto cursor-grab active:cursor-grabbing transition-all duration-200 ${
        isTop ? 'z-10' : 'z-0'
      } ${indicator ? 'shadow-2xl' : 'shadow-lg'}`}
      style={{
        transform: isTop 
          ? `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg)`
          : 'scale(0.95)',
        opacity: isTop ? 1 : 0.8
      }}
      {...touchHandlers}
      {...mouseHandlers}
    >
      {/* Swipe Indicators */}
      {indicator && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div
            className={`w-32 h-32 rounded-full flex items-center justify-center text-white font-bold text-xl border-4 ${
              indicator === 'right'
                ? 'bg-green-500 border-green-300'
                : indicator === 'left'
                ? 'bg-red-500 border-red-300'
                : 'bg-blue-500 border-blue-300'
            }`}
          >
            {indicator === 'right' && <ArrowRight size={48} />}
            {indicator === 'left' && <ArrowLeft size={48} />}
            {indicator === 'up' && <ArrowUp size={48} />}
          </div>
        </div>
      )}

      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {job.company.logo && (
              <img
                src={job.company.logo}
                alt={`${job.company.name} logo`}
                className="w-12 h-12 rounded-lg object-cover"
              />
            )}
            <div>
              <h3 className="font-bold text-lg leading-tight">{job.title}</h3>
              <p className="text-sm text-muted-foreground">{job.company.name}</p>
            </div>
          </div>
          <Badge variant="secondary" className="ml-2">
            {job.jobType}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Location and Salary */}
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2" />
            <span>
              {job.location.city}, {job.location.state}
              {job.location.isRemote && ' (Remote)'}
            </span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <DollarSign className="w-4 h-4 mr-2" />
            <span>{formatSalary(job.salaryMin, job.salaryMax)}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-2" />
            <span>{new Date(job.postedDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="w-4 h-4 mr-2" />
            <span>{job.company.size} employees</span>
          </div>
        </div>

        {/* Job Description */}
        <div>
          <p className="text-sm text-gray-700 line-clamp-3">{job.description}</p>
        </div>

        {/* Requirements */}
        <div>
          <h4 className="font-semibold text-sm mb-2">Key Requirements:</h4>
          <ul className="space-y-1">
            {job.requirements.slice(0, 3).map((req, index) => (
              <li key={index} className="text-xs text-muted-foreground flex items-start">
                <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                {req}
              </li>
            ))}
            {job.requirements.length > 3 && (
              <li className="text-xs text-muted-foreground">
                +{job.requirements.length - 3} more requirements
              </li>
            )}
          </ul>
        </div>

        {/* Benefits */}
        {job.benefits && job.benefits.length > 0 && (
          <div>
            <h4 className="font-semibold text-sm mb-2">Benefits:</h4>
            <div className="flex flex-wrap gap-1">
              {job.benefits.slice(0, 4).map((benefit, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {benefit}
                </Badge>
              ))}
              {job.benefits.length > 4 && (
                <Badge variant="outline" className="text-xs">
                  +{job.benefits.length - 4}
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Swipe Instructions */}
        <div className="pt-4 border-t">
          <div className="flex justify-between text-xs text-muted-foreground">
            <div className="flex items-center">
              <ArrowLeft className="w-3 h-3 mr-1 text-red-500" />
              <span>Pass</span>
            </div>
            <div className="flex items-center">
              <ArrowUp className="w-3 h-3 mr-1 text-blue-500" />
              <span>Save</span>
            </div>
            <div className="flex items-center">
              <ArrowRight className="w-3 h-3 mr-1 text-green-500" />
              <span>Apply</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};