import React from 'react';

const VenueCard = ({ event, isLatest = false }) => {
  const { userInput, aiSuggestion, createdAt } = event;
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl ${
      isLatest ? 'border-2 border-primary-500' : 'border border-gray-200'
    }`}>
      {isLatest && (
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-2 text-sm font-semibold">
          ✨ Latest Proposal
        </div>
      )}
      
      <div className="p-6">
        {/* User Input */}
        <div className="mb-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Your Request
          </h3>
          <p className="text-gray-700 italic bg-gray-50 p-3 rounded-lg border-l-4 border-primary-400">
            "{userInput}"
          </p>
        </div>

        {/* Venue Details */}
        <div className="space-y-4">
          {/* Venue Name */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {aiSuggestion.venueName}
            </h2>
            <div className="flex items-center text-gray-600">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-lg">{aiSuggestion.location}</span>
            </div>
          </div>

          {/* Cost */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
            <h4 className="text-sm font-semibold text-gray-700 mb-1">Estimated Cost</h4>
            <p className="text-2xl font-bold text-green-700">{aiSuggestion.estimatedCost}</p>
          </div>

          {/* Why it fits */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Why it fits
            </h4>
            <p className="text-gray-700 leading-relaxed">{aiSuggestion.whyItFits}</p>
          </div>
        </div>

        {/* Timestamp */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatDate(createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VenueCard;
