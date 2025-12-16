import React from 'react';
import { TrendingUp, Eye, Star, Bookmark } from 'lucide-react';

interface TrendingSectionProps {
  darkMode: boolean;
}

export default function TrendingSection({ darkMode }: TrendingSectionProps) {
  const trendingExams = [
    {
      title: 'SSC CGL 2025 Notification',
      category: 'SSC',
      views: '2.5M',
      trend: '+25%',
      isNew: true,
      description: 'Combined Graduate Level Examination notification released'
    },
    {
      title: 'IBPS PO Result 2024',
      category: 'Banking',
      views: '1.8M',
      trend: '+18%',
      isNew: false,
      description: 'Probationary Officer result declared for all zones'
    },
    {
      title: 'Railway NTPC Admit Card',
      category: 'Railway',
      views: '3.2M',
      trend: '+45%',
      isNew: true,
      description: 'Non-Technical Popular Categories admit card available'
    },
    {
      title: 'UPSC Prelims 2025 Syllabus',
      category: 'UPSC',
      views: '1.1M',
      trend: '+12%',
      isNew: false,
      description: 'Updated syllabus and exam pattern released'
    }
  ];

  const quickLinks = [
    'Latest Results',
    'Admit Cards',
    'Answer Keys',
    'Syllabi',
    'Previous Papers',
    'Cut-off Marks'
  ];

  return (
    <section className={`py-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trending Exams */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <TrendingUp className={`h-6 w-6 mr-3 ${darkMode ? 'text-sky-400' : 'text-sky-600'}`} />
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Trending Now
              </h2>
            </div>

            <div className="space-y-4">
              {trendingExams.map((exam, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-xl transition-all duration-300 hover:shadow-lg cursor-pointer ${
                    darkMode 
                      ? 'bg-gray-800 border border-gray-700 hover:bg-gray-750' 
                      : 'bg-white border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className={`text-lg font-semibold mr-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {exam.title}
                        </h3>
                        {exam.isNew && (
                          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                            New
                          </span>
                        )}
                      </div>
                      <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {exam.description}
                      </p>
                      <div className="flex items-center space-x-4">
                        <span className={`text-sm px-3 py-1 rounded-full ${
                          darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {exam.category}
                        </span>
                        <div className="flex items-center">
                          <Eye className={`h-4 w-4 mr-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {exam.views} views
                          </span>
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="h-4 w-4 mr-1 text-green-500" />
                          <span className="text-sm text-green-500">
                            {exam.trend}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button className={`ml-4 p-2 rounded-lg ${
                      darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
                    }`}>
                      <Bookmark className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links Sidebar */}
          <div>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Links
            </h2>
            
            <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                      darkMode 
                        ? 'hover:bg-gray-700 text-gray-300 hover:text-white' 
                        : 'hover:bg-gray-50 text-gray-700 hover:text-gray-900'
                    }`}
                  >
                    <span className="font-medium">{link}</span>
                    <Star className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Most Searched */}
            <div className={`mt-6 rounded-xl p-6 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
              <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Most Searched This Week
              </h3>
              <div className="space-y-2">
                {[
                  'SSC CGL Result 2024',
                  'IBPS PO Admit Card',
                  'Railway Group D Notification',
                  'UPSC IAS Syllabus',
                  'SBI Clerk Application Form'
                ].map((search, index) => (
                  <div
                    key={index}
                    className={`text-sm p-2 rounded ${
                      darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {index + 1}. {search}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}