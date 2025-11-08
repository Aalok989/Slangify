import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  UserCircleIcon,
  PencilIcon,
  CameraIcon,
  CurrencyDollarIcon,
  AcademicCapIcon,
  ClockIcon,
  StarIcon,
  CheckCircleIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const Profile = () => {
  const { user, selectedLanguage, tokens, updateLanguage } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Language learning enthusiast passionate about connecting with people from different cultures.',
    interests: ['Travel', 'Music', 'Photography', 'Cooking'],
    learningGoals: 'To become fluent in Spanish and connect with native speakers around the world.'
  });

  const languages = [
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'tr', name: 'Turkish', flag: '🇹🇷' }
  ];

  const stats = {
    coursesCompleted: 3,
    totalHours: 24,
    streakDays: 7,
    tokensEarned: 150,
    partnersConnected: 12,
    averageRating: 4.8
  };

  const achievements = [
    {
      id: 1,
      title: 'First Course Complete',
      description: 'Completed your first language course',
      icon: '🎓',
      unlocked: true,
      date: '2024-09-15'
    },
    {
      id: 2,
      title: '7-Day Streak',
      description: 'Maintained a 7-day learning streak',
      icon: '🔥',
      unlocked: true,
      date: '2024-09-22'
    },
    {
      id: 3,
      title: 'Social Butterfly',
      description: 'Connected with 10+ language partners',
      icon: '👥',
      unlocked: true,
      date: '2024-09-20'
    },
    {
      id: 4,
      title: 'Grammar Master',
      description: 'Complete 5 grammar-focused lessons',
      icon: '📚',
      unlocked: false,
      date: null
    },
    {
      id: 5,
      title: 'Conversation Pro',
      description: 'Spend 10 hours in video conversations',
      icon: '💬',
      unlocked: false,
      date: null
    }
  ];

  const handleSave = () => {
    // In a real app, this would save to the backend
    setIsEditing(false);
    console.log('Profile saved:', profileData);
  };

  const handleLanguageChange = (languageCode) => {
    updateLanguage(languageCode);
  };

  const getLanguageName = (langCode) => {
    return languages.find(lang => lang.code === langCode)?.name || 'Language';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">My Profile</h1>
        <p className="text-lg text-gray-600">Manage your account and track your progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <div className="card">
            <div className="flex items-start space-x-6">
              <div className="relative">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-24 h-24 rounded-full object-cover"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white hover:bg-primary-700 transition-colors">
                  <CameraIcon className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="btn-secondary flex items-center"
                  >
                    <PencilIcon className="w-4 h-4 mr-2" />
                    {isEditing ? 'Cancel' : 'Edit'}
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <GlobeAltIcon className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Learning {getLanguageName(selectedLanguage)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CurrencyDollarIcon className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">{tokens} tokens available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ClockIcon className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Member since {new Date(user?.joinedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {isEditing && (
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio
                  </label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    rows={3}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Learning Goals
                  </label>
                  <textarea
                    value={profileData.learningGoals}
                    onChange={(e) => setProfileData({...profileData, learningGoals: e.target.value})}
                    rows={2}
                    className="input-field"
                  />
                </div>
                <div className="flex space-x-3">
                  <button onClick={handleSave} className="btn-primary">
                    Save Changes
                  </button>
                  <button onClick={() => setIsEditing(false)} className="btn-secondary">
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="card text-center">
              <AcademicCapIcon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{stats.coursesCompleted}</div>
              <div className="text-sm text-gray-600">Courses Completed</div>
            </div>
            <div className="card text-center">
              <ClockIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{stats.totalHours}</div>
              <div className="text-sm text-gray-600">Hours Learned</div>
            </div>
            <div className="card text-center">
              <StarIcon className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{stats.averageRating}</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Language Selection */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Language</h3>
            <div className="space-y-2">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    selectedLanguage === language.code
                      ? 'bg-primary-50 border border-primary-200'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <span className="text-2xl">{language.flag}</span>
                  <span className="font-medium">{language.name}</span>
                  {selectedLanguage === language.code && (
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    achievement.unlocked
                      ? 'bg-green-50 border border-green-200'
                      : 'bg-gray-50 border border-gray-200 opacity-60'
                  }`}
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                    {achievement.unlocked && achievement.date && (
                      <p className="text-xs text-green-600 mt-1">
                        Unlocked {new Date(achievement.date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-primary">
                <CurrencyDollarIcon className="w-4 h-4 mr-2" />
                Buy Tokens
              </button>
              <button className="w-full btn-secondary">
                <AcademicCapIcon className="w-4 h-4 mr-2" />
                View Certificates
              </button>
              <button className="w-full btn-secondary">
                <UserCircleIcon className="w-4 h-4 mr-2" />
                Privacy Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

