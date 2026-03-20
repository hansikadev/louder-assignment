import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar.jsx';
import VenueCard from './components/VenueCard.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import { generateVenueProposal, getEventHistory } from './services/api';
import './index.css';

function App() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [error, setError] = useState(null);

  // Load history on component mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setIsLoadingHistory(true);
      const response = await getEventHistory();
      if (response.success) {
        setEvents(response.data);
      }
    } catch (err) {
      console.error('Error loading history:', err);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleSearch = async (userInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await generateVenueProposal(userInput);
      
      if (response.success) {
        // Add new event to the beginning of the list
        setEvents([response.data, ...events]);
        
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Error generating proposal:', err);
      setError(err.message || 'Failed to generate venue proposal. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              🎯 AI Event Concierge
            </h1>
            <p className="text-gray-600 text-lg">
              Plan your perfect corporate offsite with AI-powered venue recommendations
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Section */}
        <div className="mb-12">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="mb-12">
            <LoadingSpinner />
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="mb-12">
            <ErrorMessage 
              message={error} 
              onRetry={() => setError(null)} 
            />
          </div>
        )}

        {/* Results Section */}
        {!isLoadingHistory && events.length > 0 && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <svg className="w-7 h-7 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                {events.length === 1 ? 'Your Venue Proposal' : 'Venue Proposals'}
              </h2>
              <p className="text-gray-600 mt-1">
                {events.length} {events.length === 1 ? 'proposal' : 'proposals'} generated
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {events.map((event, index) => (
                <VenueCard 
                  key={event._id} 
                  event={event} 
                  isLatest={index === 0}
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoadingHistory && events.length === 0 && !isLoading && !error && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-6">
              <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No proposals yet
            </h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto">
              Describe your event above to get AI-powered venue recommendations tailored to your needs.
            </p>
          </div>
        )}

        {/* Loading History State */}
        {isLoadingHistory && (
          <div className="text-center py-16">
            <div className="inline-block w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
            <p className="text-gray-600 mt-4">Loading your event history...</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              Powered by AI • Built with React & Tailwind CSS
            </p>
            <p className="text-xs mt-2 text-gray-500">
              © 2026 AI Event Concierge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
