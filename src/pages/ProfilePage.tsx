import React from 'react';
import { Camera, Lock, Key, Copy } from 'lucide-react';
export function ProfilePage() {
  return <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">User Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="border border-gray-200 rounded-lg p-6 space-y-6">
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="h-32 w-32 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-medium">
                  JD
                </div>
                <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <h2 className="mt-4 text-xl font-medium">John Doe</h2>
              <p className="text-gray-500">john.doe@example.com</p>
              <p className="text-sm px-2 py-0.5 bg-gray-100 rounded mt-2">
                Tester
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Account Security</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Two-factor authentication</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                  </label>
                </div>
                <button className="flex items-center text-sm text-gray-600 hover:text-gray-900">
                  <Lock className="h-4 w-4 mr-2" />
                  Change Password
                </button>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-2">API Key</h3>
              <div className="relative">
                <input type="text" readOnly value="api_73f9d8c2e6b4a15..." className="w-full pr-10 py-2 border border-gray-300 rounded-md bg-gray-50" />
                <button className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <Copy className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                </button>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-500">
                  Created: 06/12/2025
                </span>
                <button className="text-xs text-gray-600 hover:text-gray-900 flex items-center">
                  <Key className="h-3 w-3 mr-1" />
                  Generate New
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-medium mb-4">Edit Profile</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input id="firstName" type="text" defaultValue="John" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input id="lastName" type="text" defaultValue="Doe" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input id="email" type="email" defaultValue="john.doe@example.com" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                  Company
                </label>
                <input id="company" type="text" defaultValue="Acme Inc." className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select id="role" className="w-full px-3 py-2 border border-gray-300 rounded-md" defaultValue="tester">
                  <option value="admin">Admin</option>
                  <option value="tester">Tester</option>
                  <option value="developer">Developer</option>
                </select>
              </div>
              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <textarea id="bio" rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" defaultValue="QA Engineer with 5 years of experience in automated testing." />
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 border border-transparent rounded-md bg-gray-800 text-white hover:bg-gray-700">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
          <div className="mt-6 border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-medium mb-4">Activity Summary</h2>
            <div className="h-64 border border-gray-200 rounded-lg p-4 flex items-center justify-center">
              <div className="text-center">
                <div className="text-gray-400 mb-2">
                  Activity Graph Placeholder
                </div>
                <p className="text-sm text-gray-500">
                  Showing prompt executions over time
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}