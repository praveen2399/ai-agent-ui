import React from 'react';
import { Search, Plus, Edit, Trash2, Play } from 'lucide-react';
export function PromptStoragePage() {
  const prompts = [{
    id: 1,
    name: 'API Test Prompt',
    tags: ['API', 'Testing'],
    lastUsed: '08/15/2025'
  }, {
    id: 2,
    name: 'Login Validation',
    tags: ['UI', 'Security'],
    lastUsed: '08/10/2025'
  }, {
    id: 3,
    name: 'Performance Test Suite',
    tags: ['Performance'],
    lastUsed: '08/05/2025'
  }, {
    id: 4,
    name: 'Data Validation',
    tags: ['Data', 'Validation'],
    lastUsed: '07/28/2025'
  }, {
    id: 5,
    name: 'Error Handling Test',
    tags: ['Error', 'Validation'],
    lastUsed: '07/20/2025'
  }];
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Prompt Storage</h1>
        <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
          <Plus className="h-5 w-5 mr-2" />
          Add New Prompt
        </button>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md" placeholder="Search prompts by name or tags..." />
      </div>
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-gray-600" />
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Prompt Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tags
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Last Used
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {prompts.map(prompt => <tr key={prompt.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-gray-600" />
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium">{prompt.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-wrap gap-1">
                    {prompt.tags.map((tag, index) => <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100">
                        {tag}
                      </span>)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {prompt.lastUsed}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                  <button className="text-gray-600 hover:text-gray-900 mr-3">
                    <Play className="h-4 w-4" />
                  </button>
                  <button className="text-gray-600 hover:text-gray-900 mr-3">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="text-gray-600 hover:text-gray-900">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">Showing 5 of 5 prompts</div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded-md bg-white hover:bg-gray-50 text-sm">
            Previous
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md bg-gray-200 text-sm">
            1
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md bg-white hover:bg-gray-50 text-sm">
            Next
          </button>
        </div>
      </div>
    </div>;
}