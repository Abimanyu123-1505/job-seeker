import React from 'react';
import { Bell, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';

interface HeaderProps {
  title?: string;
  showNotifications?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  title = 'SwipeHire', 
  showNotifications = true 
}) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 bg-white border-b border-gray-200 z-40">
      <div className="flex items-center justify-between p-4 max-w-md mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">SH</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
            {user && (
              <p className="text-sm text-gray-600">
                Hi, {user.firstName}!
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {showNotifications && (
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={20} />
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 w-5 h-5 text-xs rounded-full p-0 flex items-center justify-center"
              >
                3
              </Badge>
            </Button>
          )}
          
          <Button variant="ghost" size="icon">
            <Settings size={20} />
          </Button>
        </div>
      </div>
    </header>
  );
};