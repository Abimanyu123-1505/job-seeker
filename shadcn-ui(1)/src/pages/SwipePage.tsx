import React from 'react';
import { Header } from '@/components/Header';
import { Navigation } from '@/components/Navigation';
import { SwipeInterface } from '@/components/SwipeInterface';

export const SwipePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Discover Jobs" />
      
      <main className="pt-6">
        <SwipeInterface />
      </main>

      <Navigation />
    </div>
  );
};