import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, FilePlus, History, FileDown } from 'lucide-react';
export function DashboardPage() {
  const recentActivities = [{
    id: 1,
    name: 'Test API Endpoint',
    date: '08/16/2025 08:30 AM',
    status: 'Success'
  }, {
    id: 2,
    name: 'UI Login Validation',
    date: '08/15/2025 02:15 PM',
    status: 'Failed'
  }, {
    id: 3,
    name: 'Performance Test',
    date: '08/14/2025 11:22 AM',
    status: 'Success'
  }, {
    id: 4,
    name: 'Data Validation',
    date: '08/13/2025 09:45 AM',
    status: 'Success'
  }];
  return <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Welcome, John!</h1>
        <p className="text-gray-500 mt-1">
          Here's an overview of your testing activities
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/chat" className="block">
          <div className="border border-gray-300 rounded-lg p-4 hover:bg-gray-50 h-full">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-200 mb-4">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="font-medium">Start New Chat</h3>
            <p className="text-sm text-gray-500 mt-1">
              Interact with the AI testing agent
            </p>
          </div>
        </Link>
        <Link to="/prompts" className="block">
          <div className="border border-gray-300 rounded-lg p-4 hover:bg-gray-50 h-full">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-200 mb-4">
              <FilePlus className="h-6 w-6" />
            </div>
            <h3 className="font-medium">Create Prompt</h3>
            <p className="text-sm text-gray-500 mt-1">
              Design and save new test prompts
            </p>
          </div>
        </Link>
        <Link to="/history" className="block">
          <div className="border border-gray-300 rounded-lg p-4 hover:bg-gray-50 h-full">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-200 mb-4">
              <History className="h-6 w-6" />
            </div>
            <h3 className="font-medium">View History</h3>
            <p className="text-sm text-gray-500 mt-1">
              Review past test executions
            </p>
          </div>
        </Link>
        <Link to="/history" className="block">
          <div className="border border-gray-300 rounded-lg p-4 hover:bg-gray-50 h-full">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-200 mb-4">
              <FileDown className="h-6 w-6" />
            </div>
            <h3 className="font-medium">Export Report</h3>
            <p className="text-sm text-gray-500 mt-1">
              Download execution history
            </p>
          </div>
        </Link>
      </div>
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <Link to="/history" className="text-sm text-gray-600 hover:underline">
            View All
          </Link>
        </div>
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Prompt
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentActivities.map(activity => <tr key={activity.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{activity.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{activity.date}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${activity.status === 'Success' ? 'bg-gray-100 text-gray-800' : 'bg-gray-100 text-gray-800'}`}>
                      {activity.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <Link to={`/history/${activity.id}`} className="text-gray-600 hover:text-gray-900 mr-4">
                      View
                    </Link>
                    <Link to={`/chat?prompt=${activity.id}`} className="text-gray-600 hover:text-gray-900">
                      Rerun
                    </Link>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}