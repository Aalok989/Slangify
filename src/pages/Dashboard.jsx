import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  PlayIcon, 
  UsersIcon, 
  VideoCameraIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  ClockIcon,
  FireIcon,
  ChartBarIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user, selectedLanguage, tokens } = useAuth();
  const [stats, setStats] = useState({
    coursesCompleted: 3,
    hoursLearned: 24,
    streakDays: 7,
    tokensEarned: 150
  });

  const recentCourses = [
    {
      id: 1,
      title: 'Basic Spanish Conversation',
      instructor: 'Maria Rodriguez',
      duration: '2h 30m',
      progress: 75,
      thumbnail: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Spanish Grammar Essentials',
      instructor: 'Carlos Mendez',
      duration: '1h 45m',
      progress: 45,
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop'
    }
  ];

  const upcomingClasses = [
    {
      id: 1,
      title: 'Spanish Conversation Practice',
      instructor: 'Ana Garcia',
      time: 'Today, 3:00 PM',
      duration: '1 hour',
      enrolled: true
    },
    {
      id: 2,
      title: 'Spanish Pronunciation Workshop',
      instructor: 'Diego Lopez',
      time: 'Tomorrow, 10:00 AM',
      duration: '45 minutes',
      enrolled: false
    }
  ];

  const availablePartners = [
    {
      id: 1,
      name: 'Sofia Martinez',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      nativeLanguage: 'Spanish',
      learningLanguage: 'English',
      rating: 4.9,
      online: true
    },
    {
      id: 2,
      name: 'Miguel Santos',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      nativeLanguage: 'Spanish',
      learningLanguage: 'French',
      rating: 4.8,
      online: false
    },
    {
      id: 3,
      name: 'Isabella Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      nativeLanguage: 'Spanish',
      learningLanguage: 'Italian',
      rating: 4.7,
      online: true
    }
  ];

  const getLanguageFlag = (langCode) => {
    const flags = {
      'es': '🇪🇸',
      'fr': '🇫🇷',
      'de': '🇩🇪',
      'it': '🇮🇹',
      'pt': '🇵🇹',
      'ru': '🇷🇺',
      'ja': '🇯🇵',
      'ko': '🇰🇷',
      'zh': '🇨🇳',
      'ar': '🇸🇦',
      'hi': '🇮🇳',
      'tr': '🇹🇷'
    };
    return flags[langCode] || '🌍';
  };

  const getLanguageName = (langCode) => {
    const names = {
      'es': 'Spanish',
      'fr': 'French',
      'de': 'German',
      'it': 'Italian',
      'pt': 'Portuguese',
      'ru': 'Russian',
      'ja': 'Japanese',
      'ko': 'Korean',
      'zh': 'Chinese',
      'ar': 'Arabic',
      'hi': 'Hindi',
      'tr': 'Turkish'
    };
    return names[langCode] || 'Language';
  };

  if (!selectedLanguage) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Slangify!</h2>
          <p className="text-gray-600 mb-6">Please select your learning language to get started.</p>
          <Link to="/language-selection" className="btn-primary">
            Choose Language
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name?.split(' ')[0]}!
            </h1>
            <p className="text-primary-100 text-lg">
              Ready to continue learning {getLanguageName(selectedLanguage)} {getLanguageFlag(selectedLanguage)}?
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white bg-opacity-20 rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <CurrencyDollarIcon className="w-6 h-6" />
                <span className="text-2xl font-bold">{tokens}</span>
                <span className="text-primary-100">tokens</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AcademicCapIcon className="w-8 h-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Courses Completed</p>
              <p className="text-2xl font-bold text-gray-900">{stats.coursesCompleted}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ClockIcon className="w-8 h-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Hours Learned</p>
              <p className="text-2xl font-bold text-gray-900">{stats.hoursLearned}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FireIcon className="w-8 h-8 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Streak Days</p>
              <p className="text-2xl font-bold text-gray-900">{stats.streakDays}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ChartBarIcon className="w-8 h-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Tokens Earned</p>
              <p className="text-2xl font-bold text-gray-900">{stats.tokensEarned}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Courses */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Continue Learning</h2>
            <Link to="/courses" className="text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.id} className="card">
                <div className="flex items-center space-x-4">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                    <p className="text-gray-600">by {course.instructor}</p>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className="text-sm text-gray-500">{course.duration}</span>
                    <button className="btn-primary text-sm">
                      Continue
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          {/* Upcoming Classes */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Classes</h3>
            <div className="space-y-3">
              {upcomingClasses.map((classItem) => (
                <div key={classItem.id} className="card">
                  <h4 className="font-medium text-gray-900">{classItem.title}</h4>
                  <p className="text-sm text-gray-600">by {classItem.instructor}</p>
                  <p className="text-sm text-gray-500">{classItem.time}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-gray-500">{classItem.duration}</span>
                    <button
                      className={`text-xs px-3 py-1 rounded-full ${
                        classItem.enrolled
                          ? 'bg-green-100 text-green-800'
                          : 'bg-primary-100 text-primary-800 hover:bg-primary-200'
                      }`}
                    >
                      {classItem.enrolled ? 'Enrolled' : 'Enroll'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/live-classes" className="block text-center text-primary-600 hover:text-primary-700 font-medium mt-4">
              View Schedule
            </Link>
          </div>

          {/* Practice Partners */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Practice Partners</h3>
            <div className="space-y-3">
              {availablePartners.map((partner) => (
                <div key={partner.id} className="card">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={partner.avatar}
                        alt={partner.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                        partner.online ? 'bg-green-500' : 'bg-gray-400'
                      }`}></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{partner.name}</h4>
                      <div className="flex items-center space-x-1">
                        <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{partner.rating}</span>
                      </div>
                    </div>
                    <button className="btn-primary text-sm">
                      Chat
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/video-chat" className="block text-center text-primary-600 hover:text-primary-700 font-medium mt-4">
              Find More Partners
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/courses" className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <AcademicCapIcon className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Browse Courses</h3>
              <p className="text-gray-600">Explore our library of recorded lectures</p>
            </div>
          </div>
        </Link>

        <Link to="/live-classes" className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Live Classes</h3>
              <p className="text-gray-600">Join interactive sessions with instructors</p>
            </div>
          </div>
        </Link>

        <Link to="/video-chat" className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <VideoCameraIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Practice Chat</h3>
              <p className="text-gray-600">Connect with native speakers</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
