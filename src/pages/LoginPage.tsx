import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  return <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">AI Agent</h1>
          <p className="text-gray-500 mt-2">Login to access your account</p>
        </div>
        <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
          <form className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email or Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input id="email" type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md" placeholder="Enter your email or username" />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input id="password" type={showPassword ? 'text' : 'password'} className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md" placeholder="Enter your password" />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-500 focus:outline-none">
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              <div className="flex justify-end mt-1">
                <Link to="/forgot-password" className="text-sm text-gray-600 hover:underline">
                  Forgot Password?
                </Link>
              </div>
            </div>
            <div>
              <Link to="/">
                <button type="button" className="w-full py-2 px-4 border border-transparent rounded-md bg-gray-800 text-white font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
                  Login
                </button>
              </Link>
            </div>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="font-medium hover:underline">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-gray-500">
          <Link to="/privacy" className="hover:underline mr-4">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>;
}