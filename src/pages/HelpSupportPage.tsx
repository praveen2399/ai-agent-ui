import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, MessageSquare, Play, ExternalLink } from 'lucide-react';
export function HelpSupportPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const faqs = [{
    question: 'How do I write effective prompts?',
    answer: 'Effective prompts should be clear, specific, and focused on a single testing task. Include relevant context like environment details and expected outcomes. Use structured formats for complex tests, and leverage variables for dynamic testing scenarios.'
  }, {
    question: 'Can I integrate the AI agent with my CI/CD pipeline?',
    answer: 'Yes, you can integrate our AI testing agent with your CI/CD pipeline using our REST API. We provide webhooks for test results and a command-line interface for automated testing. Check our API documentation for implementation details.'
  }, {
    question: 'How do I interpret test results?',
    answer: 'Test results include pass/fail status, execution time, and detailed logs. Look for specific error messages in failed tests, and use our visualization tools to identify patterns across multiple test runs. You can export results in various formats for reporting.'
  }, {
    question: 'What types of tests can the AI agent perform?',
    answer: 'Our AI agent can perform functional tests, API tests, UI validation, performance benchmarking, security checks, and data validation. It supports both simple verification and complex multi-step test scenarios across different environments.'
  }, {
    question: 'How do I manage team access and permissions?',
    answer: 'Team management is available on Business and Enterprise plans. Administrators can invite team members, assign roles (Admin, Tester, Viewer), and set permissions for specific projects. Use the Settings > Team section to manage your team.'
  }];
  return <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Help & Support</h1>
        <p className="text-gray-500 mt-1">
          Find answers to common questions or contact our support team
        </p>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input type="text" className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg" placeholder="Search for help articles..." />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <Play className="h-6 w-6" />
          </div>
          <h3 className="font-medium mb-2">Video Tutorials</h3>
          <p className="text-sm text-gray-500 mb-4">
            Learn how to use the platform with step-by-step video guides
          </p>
          <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center">
            Watch Now
            <ExternalLink className="h-4 w-4 ml-1" />
          </button>
        </div>
        <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="font-medium mb-2">Knowledge Base</h3>
          <p className="text-sm text-gray-500 mb-4">
            Explore our comprehensive documentation and guides
          </p>
          <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center">
            Browse Articles
            <ExternalLink className="h-4 w-4 ml-1" />
          </button>
        </div>
        <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
          </div>
          <h3 className="font-medium mb-2">Community Forum</h3>
          <p className="text-sm text-gray-500 mb-4">
            Connect with other users and share your experiences
          </p>
          <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center">
            Join Discussion
            <ExternalLink className="h-4 w-4 ml-1" />
          </button>
        </div>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Frequently Asked Questions
        </h2>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {faqs.map((faq, index) => <div key={index} className="border-b border-gray-200 last:border-b-0">
              <button className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 focus:outline-none" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                <span className="font-medium text-left">{faq.question}</span>
                {openFaq === index ? <ChevronUp className="h-5 w-5 text-gray-500" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
              </button>
              {openFaq === index && <div className="px-6 py-4 bg-gray-50">
                  <p className="text-sm text-gray-600">{faq.answer}</p>
                </div>}
            </div>)}
        </div>
      </div>
      <div className="border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Contact Support</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input id="subject" type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Brief description of your issue" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea id="message" rows={5} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Please provide details about your issue or question" />
          </div>
          <div>
            <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-1">
              Urgency
            </label>
            <select id="urgency" className="w-full px-3 py-2 border border-gray-300 rounded-md">
              <option value="low">Low - General question</option>
              <option value="medium">Medium - Need help soon</option>
              <option value="high">High - Blocking issue</option>
              <option value="critical">Critical - System down</option>
            </select>
          </div>
          <div className="pt-2 flex justify-end">
            <button type="submit" className="px-4 py-2 border border-transparent rounded-md bg-gray-800 text-white hover:bg-gray-700">
              Submit Request
            </button>
          </div>
        </form>
      </div>
      <div className="fixed bottom-6 right-6">
        <button className="h-14 w-14 rounded-full bg-gray-800 text-white flex items-center justify-center shadow-lg hover:bg-gray-700">
          <MessageSquare className="h-6 w-6" />
        </button>
      </div>
    </div>;
}