import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, DollarSign, Clock, Filter } from 'lucide-react';
import { useJobs } from '@/contexts/JobContext';
import { Job } from '@/types';

export const BrowsePage: React.FC = () => {
  const { jobs, swipeJob } = useJobs();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredJobs, setFilteredJobs] = useState<Job[]>(jobs);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredJobs(jobs);
      return;
    }

    const filtered = jobs.filter(job =>
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.name.toLowerCase().includes(query.toLowerCase()) ||
      job.description.toLowerCase().includes(query.toLowerCase()) ||
      job.location.city.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredJobs(filtered);
  };

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return 'Salary not disclosed';
    if (min && max) return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
    if (min) return `$${(min / 1000).toFixed(0)}k+`;
    return `Up to $${(max! / 1000).toFixed(0)}k`;
  };

  const handleApply = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    swipeJob(jobId, 'right');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Browse Jobs" />
      
      <main className="p-4 space-y-4">
        {/* Search Bar */}
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search jobs, companies, locations..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {filteredJobs.length} jobs found
          </p>
        </div>

        {/* Job Cards */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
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
                      <h3 className="font-semibold text-lg leading-tight">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.company.name}</p>
                    </div>
                  </div>
                  <Badge variant="secondary">{job.jobType}</Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                {/* Location and Salary */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>
                      {job.location.city}, {job.location.state}
                      {job.location.isRemote && ' (Remote)'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-1" />
                    <span>{formatSalary(job.salaryMin, job.salaryMax)}</span>
                  </div>
                </div>

                {/* Posted Date */}
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>Posted {new Date(job.postedDate).toLocaleDateString()}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-700 line-clamp-2">{job.description}</p>

                {/* Requirements Preview */}
                <div className="flex flex-wrap gap-1">
                  {job.requirements.slice(0, 3).map((req, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {req.length > 20 ? `${req.substring(0, 20)}...` : req}
                    </Badge>
                  ))}
                  {job.requirements.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{job.requirements.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={(e) => handleApply(job.id, e)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Quick Apply
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button variant="outline" onClick={() => handleSearch('')}>
              Clear Search
            </Button>
          </div>
        )}
      </main>

      <Navigation />
    </div>
  );
};