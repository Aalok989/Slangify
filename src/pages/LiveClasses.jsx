import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CalendarIcon,
  ClockIcon,
  UsersIcon,
  VideoCameraIcon,
  StarIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlayIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

const LiveClasses = () => {
  const { selectedLanguage, user } = useAuth();
  const [selectedDate, setSelectedDate] = useState('today');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const liveClasses = [
    {
      id: 1,
      title: 'Spanish Conversation Practice',
      instructor: 'Ana Garcia',
      instructorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      description: 'Practice conversational Spanish in a supportive group environment. Perfect for intermediate learners.',
      thumbnail: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop',
      date: '2024-09-23',
      time: '15:00',
      duration: 60,
      level: 'intermediate',
      category: 'conversation',
      maxStudents: 12,
      enrolledStudents: 8,
      price: 15.99,
      rating: 4.8,
      isEnrolled: true,
      isLive: false,
      timezone: 'EST'
    },
    {
      id: 2,
      title: 'Spanish Pronunciation Workshop',
      instructor: 'Diego Lopez',
      instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      description: 'Master Spanish pronunciation with expert guidance and interactive exercises.',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      date: '2024-09-24',
      time: '10:00',
      duration: 45,
      level: 'beginner',
      category: 'pronunciation',
      maxStudents: 15,
      enrolledStudents: 12,
      price: 12.99,
      rating: 4.9,
      isEnrolled: false,
      isLive: false,
      timezone: 'EST'
    },
    {
      id: 3,
      title: 'Spanish Business Communication',
      instructor: 'Carlos Mendez',
      instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      description: 'Learn professional Spanish for business meetings and presentations.',
      thumbnail: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop',
      date: '2024-09-25',
      time: '14:00',
      duration: 90,
      level: 'advanced',
      category: 'business',
      maxStudents: 8,
      enrolledStudents: 6,
      price: 25.99,
      rating: 4.7,
      isEnrolled: false,
      isLive: false,
      timezone: 'EST'
    },
    {
      id: 4,
      title: 'Spanish Grammar Deep Dive',
      instructor: 'Maria Rodriguez',
      instructorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      description: 'Comprehensive grammar session covering complex tenses and structures.',
      thumbnail: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop',
      date: '2024-09-23',
      time: '19:00',
      duration: 75,
      level: 'intermediate',
      category: 'grammar',
      maxStudents: 20,
      enrolledStudents: 15,
      price: 18.99,
      rating: 4.6,
      isEnrolled: true,
      isLive: true,
      timezone: 'EST'
    },
    {
      id: 5,
      title: 'Spanish Culture & Traditions',
      instructor: 'Sofia Martinez',
      instructorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      description: 'Explore Spanish culture, traditions, and customs while practicing language skills.',
      thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      date: '2024-09-26',
      time: '16:30',
      duration: 60,
      level: 'intermediate',
      category: 'culture',
      maxStudents: 18,
      enrolledStudents: 14,
      price: 16.99,
      rating: 4.8,
      isEnrolled: false,
      isLive: false,
      timezone: 'EST'
    },
    {
      id: 6,
      title: 'Spanish for Travelers',
      instructor: 'Isabella Rodriguez',
      instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      description: 'Essential Spanish phrases and vocabulary for travelers and tourists.',
      thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      date: '2024-09-27',
      time: '11:00',
      duration: 45,
      level: 'beginner',
      category: 'travel',
      maxStudents: 25,
      enrolledStudents: 22,
      price: 9.99,
      rating: 4.5,
      isEnrolled: false,
      isLive: false,
      timezone: 'EST'
    }
  ];

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'conversation', label: 'Conversation' },
    { value: 'pronunciation', label: 'Pronunciation' },
    { value: 'business', label: 'Business' },
    { value: 'grammar', label: 'Grammar' },
    { value: 'culture', label: 'Culture' },
    { value: 'travel', label: 'Travel' }
  ];

  const dateFilters = [
    { value: 'today', label: 'Today' },
    { value: 'tomorrow', label: 'Tomorrow' },
    { value: 'this-week', label: 'This Week' },
    { value: 'all', label: 'All Classes' }
  ];

  const filteredClasses = useMemo(() => {
    let filtered = liveClasses.filter(classItem => {
      const matchesLevel = selectedLevel === 'all' || classItem.level === selectedLevel;
      const matchesCategory = selectedCategory === 'all' || classItem.category === selectedCategory;
      
      // Date filtering logic
      const today = new Date();
      const classDate = new Date(classItem.date);
      let matchesDate = true;
      
      switch (selectedDate) {
        case 'today':
          matchesDate = classDate.toDateString() === today.toDateString();
          break;
        case 'tomorrow':
          const tomorrow = new Date(today);
          tomorrow.setDate(tomorrow.getDate() + 1);
          matchesDate = classDate.toDateString() === tomorrow.toDateString();
          break;
        case 'this-week':
          const weekEnd = new Date(today);
          weekEnd.setDate(weekEnd.getDate() + 7);
          matchesDate = classDate >= today && classDate <= weekEnd;
          break;
        case 'all':
        default:
          matchesDate = true;
      }
      
      return matchesLevel && matchesCategory && matchesDate;
    });

    // Sort by date and time
    filtered.sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);
      return dateA - dateB;
    });

    return filtered;
  }, [liveClasses, selectedDate, selectedLevel, selectedCategory]);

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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleEnrollment = (classId) => {
    // This would typically make an API call
    console.log(`Enrolling in class ${classId}`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {getLanguageName(selectedLanguage)} Live Classes
        </h1>
        <p className="text-lg text-gray-600">
          Join interactive live sessions with expert instructors
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Date Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
            <select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {dateFilters.map(filter => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>

          {/* Level Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {levels.map(level => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex items-end">
            <button className="w-full btn-secondary">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Calendar View
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          {filteredClasses.length} class{filteredClasses.length !== 1 ? 'es' : ''} found
        </p>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredClasses.map((classItem) => (
          <div key={classItem.id} className="card hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={classItem.thumbnail}
                alt={classItem.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="absolute top-4 left-4 flex space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  classItem.level === 'beginner' ? 'bg-green-100 text-green-800' :
                  classItem.level === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {classItem.level.charAt(0).toUpperCase() + classItem.level.slice(1)}
                </span>
                {classItem.isLive && (
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-1 animate-pulse"></div>
                    LIVE
                  </span>
                )}
              </div>
              <div className="absolute top-4 right-4">
                {classItem.isEnrolled ? (
                  <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
                    Enrolled
                  </span>
                ) : (
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                    Available
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {classItem.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {classItem.description}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <img
                  src={classItem.instructorAvatar}
                  alt={classItem.instructor}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900">{classItem.instructor}</p>
                  <div className="flex items-center space-x-1">
                    <StarSolidIcon className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{classItem.rating}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center text-gray-600">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  <span>{formatDate(classItem.date)}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <ClockIcon className="w-4 h-4 mr-2" />
                  <span>{formatTime(classItem.time)} {classItem.timezone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <VideoCameraIcon className="w-4 h-4 mr-2" />
                  <span>{classItem.duration} min</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <UsersIcon className="w-4 h-4 mr-2" />
                  <span>{classItem.enrolledStudents}/{classItem.maxStudents}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-2xl font-bold text-gray-900">
                  ${classItem.price}
                </div>
                <div className="flex space-x-2">
                  {classItem.isEnrolled ? (
                    <>
                      {classItem.isLive ? (
                        <button className="btn-primary flex items-center">
                          <PlayIcon className="w-4 h-4 mr-2" />
                          Join Live
                        </button>
                      ) : (
                        <button className="btn-secondary flex items-center">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          View Details
                        </button>
                      )}
                    </>
                  ) : (
                    <button 
                      onClick={() => handleEnrollment(classItem.id)}
                      className="btn-primary flex items-center"
                    >
                      <CurrencyDollarIcon className="w-4 h-4 mr-2" />
                      Enroll Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredClasses.length === 0 && (
        <div className="text-center py-12">
          <CalendarIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No classes found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your filters or check back later for new classes.
          </p>
          <button
            onClick={() => {
              setSelectedDate('all');
              setSelectedLevel('all');
              setSelectedCategory('all');
            }}
            className="btn-primary"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default LiveClasses;

