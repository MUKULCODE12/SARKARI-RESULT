import React, { useState } from 'react';
import { Filter, ChevronDown } from 'lucide-react';

interface SmartFiltersProps {
  darkMode: boolean;
}

export default function SmartFilters({ darkMode }: SmartFiltersProps) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filterOptions = {
    qualification: ['10th Pass', '12th Pass', 'Graduate', 'Post Graduate', 'Diploma'],
    age: ['18-25 years', '21-30 years', '25-35 years', '30-40 years', 'No Age Limit'],
    category: ['All Categories', 'UR (General)', 'OBC', 'SC', 'ST', 'EWS'],
    state: ['All India', 'Delhi', 'Uttar Pradesh', 'Maharashtra', 'Bihar', 'West Bengal'],
    department: ['All Departments', 'Police', 'Education', 'Health', 'Transport', 'Revenue']
  };

  return (
    <section className={`py-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center">
            <Filter className={`h-5 w-5 mr-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
            <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Smart Filters:
            </span>
          </div>

          {Object.entries(filterOptions).map(([key, options]) => (
            <div key={key} className="relative">
              <button
                onClick={() => setActiveFilter(activeFilter === key ? null : key)}
                className={`flex items-center px-4 py-2 rounded-lg border transition-colors ${
                  darkMode 
                    ? 'border-gray-600 bg-gray-700 text-white hover:bg-gray-600' 
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <ChevronDown className="h-4 w-4 ml-2" />
              </button>

              {activeFilter === key && (
                <div className={`absolute top-full left-0 mt-2 w-56 rounded-lg shadow-lg z-10 ${
                  darkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'
                } border`}>
                  <div className="py-2">
                    {options.map((option) => (
                      <button
                        key={option}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                          darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          <button className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            darkMode 
              ? 'bg-sky-600 hover:bg-sky-700 text-white' 
              : 'bg-sky-600 hover:bg-sky-700 text-white'
          }`}>
            Apply Filters
          </button>
        </div>
      </div>
    </section>
  );
}