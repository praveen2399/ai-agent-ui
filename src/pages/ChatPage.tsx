import React, { useState } from 'react';
import { Send, Bookmark, Pin, ChevronRight, ChevronLeft } from 'lucide-react';
export function ChatPage() {
  const [message, setMessage] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);
  const messages = [{
    id: 1,
    content: 'Test the login functionality with invalid credentials',
    sender: 'user'
  }, {
    id: 2,
    content: "Running test for login with invalid credentials...\n\nTest Results:\n- Attempted login with username: 'invalid@example.com'\n- Password: '********'\n- Server returned 401 Unauthorized\n- Error message displayed to user: 'Invalid username or password'\n\nTest completed successfully. The system correctly handles invalid login attempts.",
    sender: 'ai'
  }, {
    id: 3,
    content: 'Now test with valid credentials',
    sender: 'user'
  }, {
    id: 4,
    content: "Running test for login with valid credentials...\n\nTest Results:\n- Attempted login with username: 'test@example.com'\n- Password: '********'\n- Server returned 200 OK\n- User redirected to dashboard\n- Session cookie set correctly\n\nTest completed successfully. The login functionality works as expected with valid credentials.",
    sender: 'ai'
  }];
  const suggestedPrompts = ['Test API endpoint /users/profile', 'Run performance test on checkout flow', 'Validate form submission with empty fields', 'Check password reset functionality', 'Test mobile responsiveness on product page'];
  return <div className="h-[calc(100vh-7rem)] flex">
      <div className={`flex-1 flex flex-col border border-gray-200 rounded-lg overflow-hidden ${showSidebar ? 'mr-4' : ''}`}>
        <div className="bg-gray-50 border-b border-gray-200 p-4 flex justify-between items-center">
          <h1 className="font-semibold">Chat with AI Testing Agent</h1>
          <button className="md:hidden p-2 rounded-md hover:bg-gray-200" onClick={() => setShowSidebar(!showSidebar)}>
            {showSidebar ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
        </div>
        <div className="flex-1 overflow-auto p-4 space-y-4">
          {messages.map(message => <div key={message.id} className={`max-w-[80%] p-3 rounded-lg ${message.sender === 'user' ? 'ml-auto bg-gray-200' : 'bg-white border border-gray-200'}`}>
              <pre className="whitespace-pre-wrap font-sans text-sm">
                {message.content}
              </pre>
            </div>)}
        </div>
        <div className="p-4 border-t border-gray-200">
          <div className="flex">
            <textarea className="flex-1 border border-gray-300 rounded-l-md p-2 focus:outline-none focus:ring-1 focus:ring-gray-400 resize-none" placeholder="Enter your prompt here..." rows={3} value={message} onChange={e => setMessage(e.target.value)} />
            <div className="flex flex-col border-t border-b border-r border-gray-300 rounded-r-md">
              <button className="flex-1 px-3 hover:bg-gray-100 border-b border-gray-300">
                <Bookmark className="h-5 w-5" />
              </button>
              <button className="flex-1 px-3 hover:bg-gray-100">
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {showSidebar && <div className="hidden md:block w-1/4 border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-200 p-4">
            <h2 className="font-semibold">Suggested Prompts</h2>
          </div>
          <div className="p-4">
            <div className="space-y-2">
              {suggestedPrompts.map((prompt, index) => <button key={index} className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:bg-gray-50 flex items-center" onClick={() => setMessage(prompt)}>
                  <span className="flex-1">{prompt}</span>
                  <Pin className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                </button>)}
            </div>
            <div className="mt-6 border-t border-gray-200 pt-4">
              <h3 className="text-sm font-medium mb-2">Quick Settings</h3>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-gray-600 mr-2" />
                  <span className="text-sm">Verbose responses</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-gray-600 mr-2" />
                  <span className="text-sm">Show timestamps</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-gray-600 mr-2" defaultChecked />
                  <span className="text-sm">Code syntax highlighting</span>
                </label>
              </div>
            </div>
          </div>
        </div>}
    </div>;
}