import React from 'react';
import { Tabs, TabList, Tab, TabPanel } from '../components/Tabs';
import { Globe, Bell, Palette, Link as LinkIcon } from 'lucide-react';
export function SettingsPage() {
  return <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <Tabs defaultTab="general">
          <TabList>
            <Tab id="general" icon={<Globe className="h-4 w-4" />}>
              General
            </Tab>
            <Tab id="notifications" icon={<Bell className="h-4 w-4" />}>
              Notifications
            </Tab>
            <Tab id="theme" icon={<Palette className="h-4 w-4" />}>
              Theme
            </Tab>
            <Tab id="integrations" icon={<LinkIcon className="h-4 w-4" />}>
              Integrations
            </Tab>
          </TabList>
          <div className="p-6">
            <TabPanel id="general">
              <h2 className="text-lg font-medium mb-4">General Settings</h2>
              <div className="space-y-6">
                <div>
                  <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">
                    Language
                  </label>
                  <select id="language" className="w-full px-3 py-2 border border-gray-300 rounded-md" defaultValue="en">
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-1">
                    Time Zone
                  </label>
                  <select id="timezone" className="w-full px-3 py-2 border border-gray-300 rounded-md" defaultValue="utc">
                    <option value="utc">UTC</option>
                    <option value="est">Eastern Time (ET)</option>
                    <option value="pst">Pacific Time (PT)</option>
                    <option value="gmt">Greenwich Mean Time (GMT)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="defaultView" className="block text-sm font-medium text-gray-700 mb-1">
                    Default Dashboard View
                  </label>
                  <select id="defaultView" className="w-full px-3 py-2 border border-gray-300 rounded-md" defaultValue="activity">
                    <option value="activity">Recent Activity</option>
                    <option value="summary">Summary</option>
                    <option value="analytics">Analytics</option>
                  </select>
                </div>
                <div className="pt-4 flex justify-end space-x-3">
                  <button type="button" className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                    Reset to Defaults
                  </button>
                  <button type="button" className="px-4 py-2 border border-transparent rounded-md bg-gray-800 text-white hover:bg-gray-700">
                    Save Changes
                  </button>
                </div>
              </div>
            </TabPanel>
            <TabPanel id="notifications">
              <h2 className="text-lg font-medium mb-4">
                Notification Settings
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">
                    Email Notifications
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-sm">Test execution failures</span>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                      </div>
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm">Weekly summary reports</span>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                      </div>
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm">Account security alerts</span>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                      </div>
                    </label>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">
                    In-App Notifications
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-sm">Test execution completion</span>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                      </div>
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm">New features and updates</span>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                      </div>
                    </label>
                  </div>
                </div>
                <div className="pt-4 flex justify-end space-x-3">
                  <button type="button" className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                    Reset to Defaults
                  </button>
                  <button type="button" className="px-4 py-2 border border-transparent rounded-md bg-gray-800 text-white hover:bg-gray-700">
                    Save Changes
                  </button>
                </div>
              </div>
            </TabPanel>
            <TabPanel id="theme">
              <h2 className="text-lg font-medium mb-4">Theme Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Theme Mode
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="border border-gray-300 rounded-md p-4 flex flex-col items-center cursor-pointer hover:bg-gray-50 ring-2 ring-gray-800">
                      <div className="h-20 w-full bg-white border border-gray-200 rounded mb-2"></div>
                      <span className="text-sm font-medium">Light</span>
                    </div>
                    <div className="border border-gray-300 rounded-md p-4 flex flex-col items-center cursor-pointer hover:bg-gray-50">
                      <div className="h-20 w-full bg-gray-800 border border-gray-700 rounded mb-2"></div>
                      <span className="text-sm font-medium">Dark</span>
                    </div>
                    <div className="border border-gray-300 rounded-md p-4 flex flex-col items-center cursor-pointer hover:bg-gray-50">
                      <div className="h-20 w-full bg-gradient-to-b from-white to-gray-800 border border-gray-200 rounded mb-2"></div>
                      <span className="text-sm font-medium">System</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Accent Color
                  </label>
                  <div className="grid grid-cols-6 gap-3">
                    <div className="h-8 w-8 rounded-full bg-gray-500 cursor-pointer ring-2 ring-offset-2 ring-gray-800"></div>
                    <div className="h-8 w-8 rounded-full bg-gray-400 cursor-pointer"></div>
                    <div className="h-8 w-8 rounded-full bg-gray-300 cursor-pointer"></div>
                    <div className="h-8 w-8 rounded-full bg-gray-600 cursor-pointer"></div>
                    <div className="h-8 w-8 rounded-full bg-gray-700 cursor-pointer"></div>
                    <div className="h-8 w-8 rounded-full bg-gray-800 cursor-pointer"></div>
                  </div>
                </div>
                <div className="pt-4 flex justify-end space-x-3">
                  <button type="button" className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                    Reset to Defaults
                  </button>
                  <button type="button" className="px-4 py-2 border border-transparent rounded-md bg-gray-800 text-white hover:bg-gray-700">
                    Save Changes
                  </button>
                </div>
              </div>
            </TabPanel>
            <TabPanel id="integrations">
              <h2 className="text-lg font-medium mb-4">Integrations</h2>
              <div className="space-y-6">
                <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="h-12 w-12 bg-gray-100 rounded-md flex items-center justify-center mr-4">
                      <span className="font-bold">S</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Slack</h3>
                      <p className="text-sm text-gray-500">
                        Receive notifications in your Slack channels
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                    Connect
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="h-12 w-12 bg-gray-100 rounded-md flex items-center justify-center mr-4">
                      <span className="font-bold">J</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Jira</h3>
                      <p className="text-sm text-gray-500">
                        Create issues from test failures
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                    Connect
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="h-12 w-12 bg-gray-100 rounded-md flex items-center justify-center mr-4">
                      <span className="font-bold">G</span>
                    </div>
                    <div>
                      <h3 className="font-medium">GitHub</h3>
                      <p className="text-sm text-gray-500">
                        Sync with your repositories
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-green-600">Connected</span>
                      <button className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                        Disconnect
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Connected as: johndoe
                    </p>
                  </div>
                </div>
                <div className="pt-4 flex justify-end space-x-3">
                  <button type="button" className="px-4 py-2 border border-transparent rounded-md bg-gray-800 text-white hover:bg-gray-700">
                    Save Changes
                  </button>
                </div>
              </div>
            </TabPanel>
          </div>
        </Tabs>
      </div>
    </div>;
}