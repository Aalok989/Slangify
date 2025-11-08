import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckIcon } from '@heroicons/react/24/outline';

const languages = [
  { code: 'es', name: 'Spanish', flag: '🇪🇸', learners: 125000 },
  { code: 'fr', name: 'French', flag: '🇫🇷', learners: 98000 },
  { code: 'de', name: 'German', flag: '🇩🇪', learners: 87000 },
  { code: 'it', name: 'Italian', flag: '🇮🇹', learners: 65000 },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹', learners: 54000 },
  { code: 'ru', name: 'Russian', flag: '🇷🇺', learners: 43000 },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', learners: 78000 },
  { code: 'ko', name: 'Korean', flag: '🇰🇷', learners: 56000 },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳', learners: 92000 },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦', learners: 38000 },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳', learners: 29000 },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷', learners: 22000 },
];

const LanguageSelection = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [loading, setLoading] = useState(false);
  const { updateLanguage } = useAuth();
  const navigate = useNavigate();

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
  };

  const handleContinue = async () => {
    if (!selectedLanguage) return;
    
    setLoading(true);
    try {
      updateLanguage(selectedLanguage.code);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving language preference:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">S</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Language
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select the language you want to learn. This will personalize your learning experience 
            and help us connect you with the right content and practice partners.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageSelect(language)}
              className={`relative p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                selectedLanguage?.code === language.code
                  ? 'border-primary-500 bg-primary-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
              }`}
            >
              {selectedLanguage?.code === language.code && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                    <CheckIcon className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}
              
              <div className="flex items-center space-x-4">
                <span className="text-4xl">{language.flag}</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {language.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {language.learners.toLocaleString()} learners
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selectedLanguage || loading}
            className="btn-primary text-lg px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Setting up...' : 'Continue to Dashboard'}
          </button>
          
          <p className="mt-4 text-sm text-gray-500">
            You can change your language preference anytime in your profile settings.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            What happens next?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 font-bold text-lg">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Personalized Dashboard
              </h3>
              <p className="text-gray-600">
                Your dashboard will be customized with content and recommendations for {selectedLanguage?.name || 'your chosen language'}.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 font-bold text-lg">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Practice Partners
              </h3>
              <p className="text-gray-600">
                Connect with native speakers and fellow learners who are practicing the same language.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 font-bold text-lg">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Progress Tracking
              </h3>
              <p className="text-gray-600">
                Track your learning progress and celebrate milestones as you master your new language.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;

