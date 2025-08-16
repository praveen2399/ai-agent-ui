import React from 'react';
import { ChevronDown, Bell, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Header() {
  return <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center">
        <div className="hidden lg:block text-lg font-bold">
          AI Agent UI
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-md hover:bg-gray-100">
          <Bell className="h-5 w-5" />
        </button>
        <button className="p-2 rounded-md hover:bg-gray-100">
          <HelpCircle className="h-5 w-5" />
        </button>
        <div className="relative">
          <button className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100">
            <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="font-medium text-sm">JD</span>
            </div>
            <span className="hidden md:inline-block">John Doe</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>;
}