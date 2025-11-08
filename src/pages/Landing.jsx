import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  PlayIcon, 
  UsersIcon, 
  VideoCameraIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  SparklesIcon,
  HeartIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  ClockIcon,
  StarIcon,
  ChatBubbleLeftRightIcon,
  BookOpenIcon,
  UserGroupIcon,
  TrophyIcon,
  FireIcon,
  BoltIcon,
  LanguageIcon,
  MicrophoneIcon,
  EyeIcon,
  SpeakerWaveIcon
} from '@heroicons/react/24/outline';

const Landing = () => {
  const scrollRef = useRef(null);
  const animationRef = useRef(null);
  const lastTimeRef = useRef(0);
  const scrollOffsetRef = useRef(0);

  const totalCards = 13; // Number of language cards
  const cardWidth = 192; // w-48 = 192px
  const gap = 24; // space-x-6 = 24px
  const totalWidth = totalCards * (cardWidth + gap);
  const scrollSpeed = 0.05; // pixels per millisecond

  const scrollToPosition = (position) => {
    if (scrollRef.current) {
      scrollRef.current.style.transform = `translateX(${position}px)`;
      scrollOffsetRef.current = position;
    }
  };

  const scrollLeft = () => {
    // Move cards to the left (show next cards)
    const newPosition = scrollOffsetRef.current - (cardWidth + gap);
    scrollToPosition(newPosition);
  };

  const scrollRight = () => {
    // Move cards to the right (show previous cards)
    const newPosition = scrollOffsetRef.current + (cardWidth + gap);
    scrollToPosition(newPosition);
  };

  const animate = (currentTime) => {
    if (!lastTimeRef.current) {
      lastTimeRef.current = currentTime;
    }
    
    const deltaTime = currentTime - lastTimeRef.current;
    lastTimeRef.current = currentTime;
    
    const newPosition = scrollOffsetRef.current - (scrollSpeed * deltaTime);
    
    // Seamless loop - when we've scrolled past one complete set, reset
    if (newPosition < -totalWidth) {
      scrollToPosition(newPosition + totalWidth);
    } else {
      scrollToPosition(newPosition);
    }
    
    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-blue-500 rounded-xl flex items-center justify-center shadow-2xl">
                <LanguageIcon className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent font-serif">Slangify</span>
            </div>
            <div className="hidden md:flex items-center space-x-10">
              <a href="#features" className="text-white/80 hover:text-red-400 transition-all duration-300 font-medium">Features</a>
              <a href="#method" className="text-white/80 hover:text-red-400 transition-all duration-300 font-medium">Method</a>
              <a href="#languages" className="text-white/80 hover:text-red-400 transition-all duration-300 font-medium">Languages</a>
              <a href="#pricing" className="text-white/80 hover:text-red-400 transition-all duration-300 font-medium">Pricing</a>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/login" className="text-white/80 hover:text-red-400 transition-all duration-300 font-medium">
                Sign In
              </Link>
              <Link to="/signup" className="bg-gradient-to-r from-red-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                Start Learning
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(14,165,233,0.1),transparent_50%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500/20 to-blue-500/20 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium">
                  <SparklesIcon className="w-5 h-5 mr-3 text-red-400" />
                  Join 100,000+ language learners worldwide
                </div>
                <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="text-white">Master</span>{' '}
                  <span className="bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent">
                    Any Language
                  </span>{' '}
                  <span className="text-white">in</span>{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                    30 Days
                  </span>
                </h1>
                <p className="text-xl text-white/80 leading-relaxed max-w-2xl">
                  Experience the most effective language learning platform that combines AI-powered lessons, 
                  live conversations with native speakers, and personalized learning paths. 
                  Start speaking confidently from day one.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <Link
                  to="/signup"
                  className="group bg-gradient-to-r from-red-500 to-blue-500 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                >
                  Start Your Journey
                  <ArrowRightIcon className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
                <button className="group bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-10 py-5 rounded-2xl text-xl font-semibold hover:bg-white/20 hover:border-red-400/50 transition-all duration-300 flex items-center justify-center">
                  <PlayIcon className="w-6 h-6 mr-3" />
                  Watch Demo
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-400 mb-2">25+</div>
                  <div className="text-white/60 text-sm">Languages</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">100K+</div>
                  <div className="text-white/60 text-sm">Active Learners</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">95%</div>
                  <div className="text-white/60 text-sm">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Language Learning"
                  className="rounded-3xl shadow-2xl border border-white/20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-3xl"></div>
                
                {/* Floating Stats Cards */}
                <div className="absolute -top-8 -right-8 bg-gradient-to-br from-red-500/90 to-red-600/90 backdrop-blur-sm rounded-2xl p-6 border border-red-400/30 shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                      <UsersIcon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">12,000+</div>
                      <div className="text-crimson-100 text-sm">Native Speakers</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-8 -left-8 bg-gradient-to-br from-blue-500/90 to-blue-600/90 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/30 shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                      <StarIcon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">4.9/5</div>
                      <div className="text-royal-100 text-sm">User Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500/20 to-blue-500/20 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium mb-8">
              <SparklesIcon className="w-5 h-5 mr-3 text-red-400" />
              Revolutionary Learning Features
            </div>
            <h2 className="text-5xl font-bold text-white mb-6 font-serif">
              Why <span className="bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent">Slangify</span> Works
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Our scientifically-proven method combines the best of technology and human interaction 
              to deliver unprecedented language learning results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:border-red-400/50 transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-2xl">
                <AcademicCapIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">AI-Powered Lessons</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Personalized curriculum that adapts to your learning style, pace, and goals. 
                Advanced algorithms ensure optimal retention and progress tracking.
              </p>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Adaptive learning paths</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Spaced repetition system</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Progress analytics</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-2xl">
                <VideoCameraIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Live Conversations</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Practice with native speakers in real-time video conversations. 
                Build confidence through authentic interactions and cultural exchange.
              </p>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Native speaker network</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Instant matching</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Cultural immersion</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:border-red-400/50 transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-2xl">
                <MicrophoneIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Speech Recognition</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Advanced pronunciation training with instant feedback. 
                Perfect your accent and speaking confidence with AI-powered speech analysis.
              </p>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Real-time feedback</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Accent training</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Pronunciation scoring</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-2xl">
                <UsersIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Expert Instructors</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Learn from certified language teachers and native speakers. 
                Join live classes and get personalized guidance from experts.
              </p>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Certified teachers</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Live group classes</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>One-on-one sessions</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:border-red-400/50 transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-2xl">
                <GlobeAltIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">25+ Languages</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Master any language from Spanish and French to Mandarin and Arabic. 
                Comprehensive courses for all skill levels and learning goals.
              </p>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Popular languages</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Rare languages</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-3" />
                  <span>Business languages</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-2xl">
                <TrophyIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Gamified Learning</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Stay motivated with achievements, streaks, and leaderboards. 
                Learning becomes addictive with our engaging reward system.
              </p>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Daily challenges</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Progress streaks</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Certificates</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="py-32 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500/20 to-blue-500/20 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium mb-8">
              <GlobeAltIcon className="w-5 h-5 mr-3 text-blue-400" />
              Choose Your Language
            </div>
            <h2 className="text-5xl font-bold text-white mb-6 font-serif">
              Master <span className="bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent">Any Language</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              From popular languages like Spanish and French to business languages like Mandarin and Arabic. 
              Start your journey to fluency today.
            </p>
          </div>

          <div className="relative">
             {/* Left Arrow */}
             <button 
               onClick={scrollLeft}
               className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-black/80 backdrop-blur-sm rounded-full p-3 border border-white/20 hover:bg-white/10 hover:border-red-400/50 transition-all duration-300 group active:scale-95"
               title="Scroll left (show previous languages)"
             >
               <svg className="w-6 h-6 text-white group-hover:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
               </svg>
             </button>
             
             {/* Right Arrow */}
             <button 
               onClick={scrollRight}
               className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-black/80 backdrop-blur-sm rounded-full p-3 border border-white/20 hover:bg-white/10 hover:border-red-400/50 transition-all duration-300 group active:scale-95"
               title="Scroll right (show next languages)"
             >
               <svg className="w-6 h-6 text-white group-hover:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
               </svg>
             </button>
             
             <div className="overflow-hidden py-4 mx-16">
               <div ref={scrollRef} className="flex space-x-6">
               {/* First set of cards */}
               {[
                 { name: 'English', flag: 'GB', learners: '50K+' },
                 { name: 'Spanish', flag: 'ES', learners: '45K+' },
                 { name: 'French', flag: 'FR', learners: '32K+' },
                 { name: 'German', flag: 'DE', learners: '28K+' },
                 { name: 'Italian', flag: 'IT', learners: '22K+' },
                 { name: 'Portuguese', flag: 'PT', learners: '18K+' },
                 { name: 'Russian', flag: 'RU', learners: '15K+' },
                 { name: 'Japanese', flag: 'JP', learners: '35K+' },
                 { name: 'Korean', flag: 'KR', learners: '25K+' },
                 { name: 'Chinese', flag: 'CN', learners: '40K+' },
                 { name: 'Arabic', flag: 'SA', learners: '12K+' },
                 { name: 'Hindi', flag: 'IN', learners: '8K+' },
                 { name: 'Turkish', flag: 'TR', learners: '6K+' }
               ].map((language, index) => (
                 <div 
                   key={`first-${index}`}
                   className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-red-400/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex-shrink-0 w-48"
                 >
                   <div className="text-center">
                     <div className="w-16 h-12 mx-auto mb-3 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                       <img 
                         src={`https://flagcdn.com/w40/${language.flag.toLowerCase()}.png`}
                         alt={`${language.name} flag`}
                         className="w-12 h-8 object-cover rounded-sm"
                         onError={(e) => {
                           e.target.style.display = 'none';
                           e.target.nextSibling.style.display = 'block';
                         }}
                       />
                       <span className="text-white font-bold text-sm hidden">{language.flag}</span>
                     </div>
                     <h3 className="text-lg font-bold text-white mb-2">{language.name}</h3>
                     <p className="text-sm text-white/60">{language.learners} learners</p>
                   </div>
                 </div>
               ))}
               
               {/* Duplicate set for seamless loop */}
               {[
                 { name: 'English', flag: 'GB', learners: '50K+' },
                 { name: 'Spanish', flag: 'ES', learners: '45K+' },
                 { name: 'French', flag: 'FR', learners: '32K+' },
                 { name: 'German', flag: 'DE', learners: '28K+' },
                 { name: 'Italian', flag: 'IT', learners: '22K+' },
                 { name: 'Portuguese', flag: 'PT', learners: '18K+' },
                 { name: 'Russian', flag: 'RU', learners: '15K+' },
                 { name: 'Japanese', flag: 'JP', learners: '35K+' },
                 { name: 'Korean', flag: 'KR', learners: '25K+' },
                 { name: 'Chinese', flag: 'CN', learners: '40K+' },
                 { name: 'Arabic', flag: 'SA', learners: '12K+' },
                 { name: 'Hindi', flag: 'IN', learners: '8K+' },
                 { name: 'Turkish', flag: 'TR', learners: '6K+' }
               ].map((language, index) => (
                 <div 
                   key={`second-${index}`}
                   className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-red-400/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex-shrink-0 w-48"
                 >
                   <div className="text-center">
                     <div className="w-16 h-12 mx-auto mb-3 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                       <img 
                         src={`https://flagcdn.com/w40/${language.flag.toLowerCase()}.png`}
                         alt={`${language.name} flag`}
                         className="w-12 h-8 object-cover rounded-sm"
                         onError={(e) => {
                           e.target.style.display = 'none';
                           e.target.nextSibling.style.display = 'block';
                         }}
                       />
                       <span className="text-white font-bold text-sm hidden">{language.flag}</span>
                     </div>
                     <h3 className="text-lg font-bold text-white mb-2">{language.name}</h3>
                     <p className="text-sm text-white/60">{language.learners} learners</p>
                   </div>
                 </div>
               ))}
             </div>
           </div>
          </div>
        </div>
      </section>

      {/* Method Section */}
      <section id="method" className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500/20 to-blue-500/20 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium mb-8">
              <RocketLaunchIcon className="w-5 h-5 mr-3 text-red-400" />
              Proven Learning Method
            </div>
            <h2 className="text-5xl font-bold text-white mb-6 font-serif">
              Learn <span className="bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent">Faster</span> Than Ever
            </h2>
            <p className="text-xl text-white/70">
              Our 4-step method has helped thousands achieve fluency in record time
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="relative mb-10">
                <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold text-white group-hover:scale-110 transition-transform shadow-2xl">
                  1
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Foundation</h3>
              <p className="text-white/70 leading-relaxed">
                Build strong fundamentals with grammar, vocabulary, and pronunciation. 
                Our AI creates a personalized learning path based on your goals.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-10">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold text-white group-hover:scale-110 transition-transform shadow-2xl">
                  2
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Practice</h3>
              <p className="text-white/70 leading-relaxed">
                Engage in interactive exercises, conversations, and real-world scenarios. 
                Practice makes perfect with our immersive learning environment.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-10">
                <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold text-white group-hover:scale-110 transition-transform shadow-2xl">
                  3
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Conversation</h3>
              <p className="text-white/70 leading-relaxed">
                Connect with native speakers for real-time practice. 
                Build confidence through authentic conversations and cultural exchange.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-10">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold text-white group-hover:scale-110 transition-transform shadow-2xl">
                  4
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <TrophyIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">Mastery</h3>
              <p className="text-white/70 leading-relaxed">
                Achieve fluency and earn certifications. 
                Join our community of successful language learners and continue growing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500/20 to-blue-500/20 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium mb-8">
              <CurrencyDollarIcon className="w-5 h-5 mr-3 text-red-400" />
              Choose Your Plan
            </div>
            <h2 className="text-5xl font-bold text-white mb-6 font-serif">
              Start <span className="bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent">Learning Today</span>
            </h2>
            <p className="text-xl text-white/70">
              Flexible plans designed for every learning style and budget
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-10 hover:border-red-400/50 transition-all duration-500">
              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <BookOpenIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-serif">Free</h3>
                <div className="text-5xl font-bold text-white mb-2">$0</div>
                <p className="text-white/60">Perfect for beginners</p>
              </div>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                  <span className="text-white/80">3 beginner courses</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                  <span className="text-white/80">Basic progress tracking</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                  <span className="text-white/80">Community access</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                  <span className="text-white/80">Mobile app</span>
                </li>
              </ul>
              <Link to="/signup" className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 block text-center">
                Get Started Free
              </Link>
            </div>

            <div className="relative transform scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/30 to-blue-500/30 rounded-3xl blur opacity-75"></div>
              <div className="relative bg-gradient-to-br from-red-500/20 to-blue-500/20 backdrop-blur-sm border-2 border-red-400/50 rounded-3xl p-10 shadow-2xl">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-red-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
                <div className="text-center mb-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                    <StarIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 font-serif">Pro</h3>
                  <div className="text-5xl font-bold text-white mb-2">$29<span className="text-lg">/month</span></div>
                  <p className="text-white/80">For serious learners</p>
                </div>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                    <span className="text-white/90">Unlimited courses</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                    <span className="text-white/90">Live conversations</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                    <span className="text-white/90">Speech recognition</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                    <span className="text-white/90">Advanced analytics</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 text-red-400 mr-4" />
                    <span className="text-white/90">Priority support</span>
                  </li>
                </ul>
                <Link to="/signup" className="w-full bg-gradient-to-r from-red-500 to-blue-500 hover:from-red-600 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl block text-center">
                  Start Pro Trial
                </Link>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-10 hover:border-blue-400/50 transition-all duration-500">
              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500/50 to-blue-600/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <TrophyIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-serif">Enterprise</h3>
                <div className="text-5xl font-bold text-white mb-2">Custom</div>
                <p className="text-white/60">For teams & organizations</p>
              </div>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-4" />
                  <span className="text-white/80">Everything in Pro</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-4" />
                  <span className="text-white/80">Team management</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-4" />
                  <span className="text-white/80">Custom integrations</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-4" />
                  <span className="text-white/80">Dedicated support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-4" />
                  <span className="text-white/80">Advanced reporting</span>
                </li>
              </ul>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-3xl p-12 shadow-2xl">
            {/* Icon */}
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
              <LanguageIcon className="w-8 h-8 text-white" />
            </div>
            
            {/* Headline */}
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Master Languages?
            </h2>
            
            {/* Description */}
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join 100,000+ learners who have transformed their lives through our revolutionary language learning platform.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link
                to="/signup"
                className="bg-gradient-to-r from-red-500 to-blue-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center"
              >
                Start Learning Now
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
              
              <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center">
                <PlayIcon className="w-5 h-5 mr-2" />
                Watch Demo
              </button>
            </div>
            
            {/* Trust Indicators */}
            <p className="text-sm text-white/60">
              No credit card required • Cancel anytime • 30-day money-back guarantee
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-blue-500 rounded-xl flex items-center justify-center shadow-2xl">
                  <LanguageIcon className="w-7 h-7 text-white" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent font-serif">Slangify</span>
              </div>
              <p className="text-white/70 mb-8 max-w-md text-lg leading-relaxed">
                The most effective language learning platform that combines AI-powered lessons, 
                live conversations with native speakers, and personalized learning paths.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-colors">
                  <span className="text-sm font-bold">f</span>
                </a>
                <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-colors">
                  <span className="text-sm font-bold">t</span>
                </a>
                <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-colors">
                  <span className="text-sm font-bold">in</span>
                </a>
                <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-colors">
                  <span className="text-sm font-bold">ig</span>
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-white text-xl mb-8 font-serif">Learn</h3>
              <ul className="space-y-4 text-white/80">
                <li><Link to="/courses" className="hover:text-red-400 transition-colors">All Courses</Link></li>
                <li><Link to="/live-classes" className="hover:text-red-400 transition-colors">Live Classes</Link></li>
                <li><Link to="/video-chat" className="hover:text-red-400 transition-colors">Conversations</Link></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Mobile App</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white text-xl mb-8 font-serif">Support</h3>
              <ul className="space-y-4 text-white/80">
                <li><a href="#" className="hover:text-red-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-lg">
              &copy; 2024 Slangify. All rights reserved.
            </p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <a href="#" className="text-white/60 hover:text-red-400 text-lg transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-red-400 text-lg transition-colors">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-red-400 text-lg transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;