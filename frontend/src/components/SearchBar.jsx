import React, { useState } from 'react';

const SearchBar = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSearch(input.trim());
    }
  };

  const examplePrompts = [
    "A 10-person leadership retreat in the mountains for 3 days with a $4k budget",
    "50-person tech conference in San Francisco for 2 days, budget $15k",
    "Team building event for 25 people near a beach, 1 day, $3k budget"
  ];

  const handleExampleClick = (example) => {
    setInput(example);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your event... (e.g., A 10-person leadership retreat in the mountains for 3 days with a $4k budget)"
            className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all duration-200 resize-none shadow-sm"
            rows="4"
            disabled={isLoading}
          />
          
          <div className="absolute bottom-4 right-4">
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200 flex items-center space-x-2 ${
                !input.trim() || isLoading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-md hover:shadow-lg transform hover:scale-105'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Planning...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>Generate Proposal</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Example Prompts */}
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-3 font-medium">Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {examplePrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(prompt)}
              disabled={isLoading}
              className="text-xs px-4 py-2 bg-gray-100 hover:bg-primary-50 text-gray-700 hover:text-primary-700 rounded-full border border-gray-300 hover:border-primary-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {prompt.length > 60 ? prompt.substring(0, 60) + '...' : prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
