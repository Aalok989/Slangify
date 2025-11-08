import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  PlayIcon,
  ClockIcon,
  StarIcon,
  UserIcon,
  AcademicCapIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

const Courses = () => {
  const { selectedLanguage } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const courses = [
    {
      id: 1,
      title: 'Complete Spanish Beginner Course',
      instructor: 'Maria Rodriguez',
      instructorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      description: 'Master the fundamentals of Spanish with this comprehensive beginner course covering grammar, vocabulary, and pronunciation.',
      thumbnail: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop',
      duration: '12 hours',
      level: 'beginner',
      category: 'grammar',
      rating: 4.8,
      students: 12500,
      price: 49.99,
      isPurchased: false,
      progress: 0,
      lessons: 45
    },
    {
      id: 2,
      title: 'Spanish Conversation Mastery',
      instructor: 'Carlos Mendez',
      instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      description: 'Develop fluent conversation skills through real-world scenarios and practical exercises.',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      duration: '8 hours',
      level: 'intermediate',
      category: 'conversation',
      rating: 4.9,
      students: 8900,
      price: 39.99,
      isPurchased: true,
      progress: 75,
      lessons: 32
    },
    {
      id: 3,
      title: 'Spanish Business Communication',
      instructor: 'Ana Garcia',
      instructorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      description: 'Learn professional Spanish for business meetings, presentations, and workplace communication.',
      thumbnail: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop',
      duration: '6 hours',
      level: 'advanced',
      category: 'business',
      rating: 4.7,
      students: 5600,
      price: 59.99,
      isPurchased: false,
      progress: 0,
      lessons: 28
    },
    {
      id: 4,
      title: 'Spanish Pronunciation & Accent',
      instructor: 'Diego Lopez',
      instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      description: 'Perfect your Spanish pronunciation and develop a native-like accent.',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      duration: '4 hours',
      level: 'intermediate',
      category: 'pronunciation',
      rating: 4.6,
      students: 7200,
      price: 29.99,
      isPurchased: false,
      progress: 0,
      lessons: 18
    },
    {
      id: 5,
      title: 'Spanish Travel Essentials',
      instructor: 'Sofia Martinez',
      instructorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      description: 'Essential Spanish phrases and vocabulary for travelers and tourists.',
      thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      duration: '3 hours',
      level: 'beginner',
      category: 'travel',
      rating: 4.5,
      students: 9800,
      price: 19.99,
      isPurchased: true,
      progress: 100,
      lessons: 15
    },
    {
      id: 6,
      title: 'Spanish Literature & Culture',
      instructor: 'Isabella Rodriguez',
      instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      description: 'Explore Spanish literature, culture, and history while improving your language skills.',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      duration: '10 hours',
      level: 'advanced',
      category: 'culture',
      rating: 4.8,
      students: 3400,
      price: 69.99,
      isPurchased: false,
      progress: 0,
      lessons: 40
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
    { value: 'grammar', label: 'Grammar' },
    { value: 'conversation', label: 'Conversation' },
    { value: 'business', label: 'Business' },
    { value: 'pronunciation', label: 'Pronunciation' },
    { value: 'travel', label: 'Travel' },
    { value: 'culture', label: 'Culture' }
  ];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' }
  ];

  const filteredAndSortedCourses = useMemo(() => {
    let filtered = courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
      const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
      
      return matchesSearch && matchesLevel && matchesCategory;
    });

    // Sort courses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.id - a.id;
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'popular':
        default:
          return b.students - a.students;
      }
    });

    return filtered;
  }, [courses, searchTerm, selectedLevel, selectedCategory, sortBy]);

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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {getLanguageName(selectedLanguage)} Courses
        </h1>
        <p className="text-lg text-gray-600">
          Master {getLanguageName(selectedLanguage)} with our comprehensive course library
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Level Filter */}
          <div>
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

          {/* Sort */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          {filteredAndSortedCourses.length} course{filteredAndSortedCourses.length !== 1 ? 's' : ''} found
        </p>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <FunnelIcon className="w-4 h-4" />
          <span>Filtered by: {selectedLevel !== 'all' && levels.find(l => l.value === selectedLevel)?.label} {selectedCategory !== 'all' && categories.find(c => c.value === selectedCategory)?.label}</span>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedCourses.map((course) => (
          <div key={course.id} className="card hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  course.level === 'beginner' ? 'bg-green-100 text-green-800' :
                  course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                </span>
              </div>
              {course.isPurchased && (
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
                    Purchased
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                {course.title}
              </h3>
              
              <p className="text-gray-600 text-sm line-clamp-2">
                {course.description}
              </p>

              <div className="flex items-center space-x-2">
                <img
                  src={course.instructorAvatar}
                  alt={course.instructor}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className="text-sm text-gray-600">{course.instructor}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <AcademicCapIcon className="w-4 h-4 mr-1" />
                    <span>{course.lessons} lessons</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <StarSolidIcon className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-900">{course.rating}</span>
                  <span className="text-sm text-gray-500">({course.students.toLocaleString()})</span>
                </div>
                <div className="text-lg font-bold text-gray-900">
                  ${course.price}
                </div>
              </div>

              {/* Progress Bar for Purchased Courses */}
              {course.isPurchased && course.progress > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="text-gray-900 font-medium">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4">
                {course.isPurchased ? (
                  <button className="w-full btn-primary flex items-center justify-center">
                    <PlayIcon className="w-4 h-4 mr-2" />
                    {course.progress === 100 ? 'Review Course' : 'Continue Learning'}
                  </button>
                ) : (
                  <button className="w-full btn-primary flex items-center justify-center">
                    <CurrencyDollarIcon className="w-4 h-4 mr-2" />
                    Purchase Course
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAndSortedCourses.length === 0 && (
        <div className="text-center py-12">
          <AcademicCapIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search criteria or browse all courses.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedLevel('all');
              setSelectedCategory('all');
              setSortBy('popular');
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

export default Courses;

