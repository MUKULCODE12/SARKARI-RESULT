import React, { useState } from 'react';
import { Bell, MessageSquare, Mail, Smartphone, Settings } from 'lucide-react';

interface NotificationCenterProps {
  darkMode: boolean;
}

export default function NotificationCenter({ darkMode }: NotificationCenterProps) {
  const [activeTab, setActiveTab] = useState('setup');
  const [notifications, setNotifications] = useState({
    whatsapp: false,
    email: false,
    sms: false
  });

  const [selectedExams] = useState([
    'SSC CGL 2025',
    'IBPS PO 2025',
    'UPSC Prelims 2025',
    'Railway NTPC 2025'
  ]);

  const handleNotificationToggle = (type: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  return (
    <section className={`py-12 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Notification Center
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Never miss important exam updates
          </p>
        </div>

        <div className={`rounded-xl shadow-lg ${darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'}`}>
          {/* Tabs */}
          <div className={`flex border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <button
              onClick={() => setActiveTab('setup')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'setup'
                  ? darkMode ? 'bg-gray-800 text-sky-400 border-b-2 border-sky-400' : 'bg-gray-50 text-sky-600 border-b-2 border-sky-600'
                  : darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Settings className="h-5 w-5 mx-auto mb-1" />
              Setup Alerts
            </button>
            <button
              onClick={() => setActiveTab('recent')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'recent'
                  ? darkMode ? 'bg-gray-800 text-sky-400 border-b-2 border-sky-400' : 'bg-gray-50 text-sky-600 border-b-2 border-sky-600'
                  : darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Bell className="h-5 w-5 mx-auto mb-1" />
              Recent Alerts
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'setup' && (
              <div className="space-y-6">
                {/* Notification Methods */}
                <div>
                  <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Choose Notification Methods
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { key: 'whatsapp', icon: MessageSquare, label: 'WhatsApp', description: 'Get instant updates on WhatsApp' },
                      { key: 'email', icon: Mail, label: 'Email', description: 'Receive detailed notifications via email' },
                      { key: 'sms', icon: Smartphone, label: 'SMS', description: 'Quick alerts via text message' }
                    ].map(({ key, icon: Icon, label, description }) => (
                      <div
                        key={key}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          notifications[key as keyof typeof notifications]
                            ? darkMode ? 'border-sky-500 bg-sky-500/10' : 'border-sky-500 bg-sky-50'
                            : darkMode ? 'border-gray-600 bg-gray-800' : 'border-gray-200 bg-gray-50'
                        }`}
                        onClick={() => handleNotificationToggle(key as keyof typeof notifications)}
                      >
                        <Icon className={`h-8 w-8 mb-3 ${
                          notifications[key as keyof typeof notifications]
                            ? 'text-sky-500'
                            : darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`} />
                        <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {label}
                        </h4>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exam Selection */}
                <div>
                  <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Your Tracked Exams
                  </h3>
                  <div className="space-y-2">
                    {selectedExams.map((exam) => (
                      <div
                        key={exam}
                        className={`flex items-center justify-between p-3 rounded-lg ${
                          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'
                        }`}
                      >
                        <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {exam}
                        </span>
                        <button className={`text-sm px-3 py-1 rounded-full ${
                          darkMode ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-red-100 hover:bg-red-200 text-red-700'
                        }`}>
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <button className={`mt-4 w-full py-2 px-4 rounded-lg border-2 border-dashed font-medium transition-colors ${
                    darkMode 
                      ? 'border-gray-600 text-gray-400 hover:border-gray-500 hover:text-gray-300' 
                      : 'border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-700'
                  }`}>
                    + Add More Exams
                  </button>
                </div>

                {/* Save Settings */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    darkMode 
                      ? 'bg-sky-600 hover:bg-sky-700 text-white' 
                      : 'bg-sky-600 hover:bg-sky-700 text-white'
                  }`}>
                    Save Notification Settings
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'recent' && (
              <div className="space-y-4">
                {[
                  { title: 'SSC CGL Admit Card Released', time: '2 hours ago', type: 'admit', urgent: true },
                  { title: 'IBPS PO Result Declared', time: '1 day ago', type: 'result', urgent: false },
                  { title: 'Railway NTPC Application Extended', time: '2 days ago', type: 'application', urgent: true },
                  { title: 'UPSC Prelims Date Announced', time: '3 days ago', type: 'exam', urgent: false }
                ].map((notification, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${
                      notification.urgent
                        ? darkMode ? 'border-red-500/30 bg-red-500/10' : 'border-red-200 bg-red-50'
                        : darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {notification.title}
                        </h4>
                        <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {notification.time}
                        </p>
                      </div>
                      {notification.urgent && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          Urgent
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}