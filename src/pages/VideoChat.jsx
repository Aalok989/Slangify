import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  VideoCameraIcon,
  VideoCameraSlashIcon,
  MicrophoneIcon,
  SpeakerWaveIcon,
  PhoneIcon,
  PhoneXMarkIcon,
  ChatBubbleLeftRightIcon,
  UsersIcon,
  ClockIcon,
  CurrencyDollarIcon,
  StarIcon,
  WifiIcon,
  SignalSlashIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

const VideoChat = () => {
  const { selectedLanguage, tokens, updateTokens } = useAuth();
  const [isInCall, setIsInCall] = useState(false);
  const [currentPartner, setCurrentPartner] = useState(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [tokensUsed, setTokensUsed] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('connected');

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const callDurationRef = useRef(null);

  // Mock available partners
  const availablePartners = [
    {
      id: 1,
      name: 'Sofia Martinez',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      nativeLanguage: 'Spanish',
      learningLanguage: 'English',
      rating: 4.9,
      totalCalls: 156,
      online: true,
      lastSeen: '2 minutes ago',
      interests: ['Travel', 'Music', 'Cooking'],
      level: 'Intermediate'
    },
    {
      id: 2,
      name: 'Miguel Santos',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      nativeLanguage: 'Spanish',
      learningLanguage: 'French',
      rating: 4.8,
      totalCalls: 89,
      online: true,
      lastSeen: '5 minutes ago',
      interests: ['Sports', 'Photography', 'Technology'],
      level: 'Advanced'
    },
    {
      id: 3,
      name: 'Isabella Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      nativeLanguage: 'Spanish',
      learningLanguage: 'Italian',
      rating: 4.7,
      totalCalls: 234,
      online: false,
      lastSeen: '1 hour ago',
      interests: ['Art', 'Literature', 'Travel'],
      level: 'Beginner'
    },
    {
      id: 4,
      name: 'Carlos Mendez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      nativeLanguage: 'Spanish',
      learningLanguage: 'German',
      rating: 4.6,
      totalCalls: 67,
      online: true,
      lastSeen: '1 minute ago',
      interests: ['Business', 'Technology', 'Music'],
      level: 'Intermediate'
    }
  ];

  // Token rate: 1 token per minute
  const TOKEN_RATE_PER_MINUTE = 1;

  useEffect(() => {
    if (isInCall) {
      callDurationRef.current = setInterval(() => {
        setCallDuration(prev => {
          const newDuration = prev + 1;
          const newTokensUsed = Math.floor(newDuration / 60) * TOKEN_RATE_PER_MINUTE;
          setTokensUsed(newTokensUsed);
          return newDuration;
        });
      }, 1000);
    } else {
      if (callDurationRef.current) {
        clearInterval(callDurationRef.current);
      }
    }

    return () => {
      if (callDurationRef.current) {
        clearInterval(callDurationRef.current);
      }
    };
  }, [isInCall]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startCall = (partner) => {
    setCurrentPartner(partner);
    setIsInCall(true);
    setCallDuration(0);
    setTokensUsed(0);
    setConnectionStatus('connecting');
    
    // Simulate connection establishment
    setTimeout(() => {
      setConnectionStatus('connected');
    }, 2000);
  };

  const endCall = () => {
    setIsInCall(false);
    setCurrentPartner(null);
    setCallDuration(0);
    setTokensUsed(0);
    setConnectionStatus('connected');
    setShowChat(false);
    setChatMessages([]);
    
    // Deduct tokens from user's balance
    if (tokensUsed > 0) {
      updateTokens(tokens - tokensUsed);
    }
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
    setIsMuted(!isMuted);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        text: newMessage,
        sender: 'me',
        timestamp: new Date().toLocaleTimeString()
      };
      setChatMessages([...chatMessages, message]);
      setNewMessage('');
    }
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

  if (isInCall) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col">
        {/* Call Header */}
        <div className="bg-black bg-opacity-50 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {connectionStatus === 'connected' ? (
                <WifiIcon className="w-5 h-5 text-green-400" />
              ) : (
                <SignalSlashIcon className="w-5 h-5 text-red-400" />
              )}
              <span className="text-sm">
                {connectionStatus === 'connected' ? 'Connected' : 'Connecting...'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <ClockIcon className="w-4 h-4" />
              <span className="text-sm">{formatTime(callDuration)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <CurrencyDollarIcon className="w-4 h-4" />
              <span className="text-sm">{tokensUsed} tokens used</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-medium">{currentPartner?.name}</p>
              <p className="text-sm text-gray-300">
                {getLanguageName(selectedLanguage)} • {currentPartner?.level}
              </p>
            </div>
            <img
              src={currentPartner?.avatar}
              alt={currentPartner?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
        </div>

        {/* Video Area */}
        <div className="flex-1 relative bg-gray-800">
          {/* Remote Video */}
          <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
            {isVideoEnabled ? (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <div className="text-center text-white">
                  <VideoCameraIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg">Partner's video feed</p>
                  <p className="text-sm text-gray-400">WebRTC connection would show here</p>
                </div>
              </div>
            ) : (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <div className="text-center text-white">
                  <VideoCameraSlashIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg">Video disabled</p>
                </div>
              </div>
            )}
          </div>

          {/* Local Video */}
          <div className="absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-lg overflow-hidden border-2 border-white">
            {isVideoEnabled ? (
              <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                <div className="text-center text-white text-sm">
                  <VideoCameraIcon className="w-8 h-8 mx-auto mb-2" />
                  <p>Your video</p>
                </div>
              </div>
            ) : (
              <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                <VideoCameraSlashIcon className="w-8 h-8 text-gray-400" />
              </div>
            )}
          </div>

          {/* Chat Panel */}
          {showChat && (
            <div className="absolute bottom-20 right-4 w-80 bg-white rounded-lg shadow-lg flex flex-col h-96">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Chat</h3>
                  <button
                    onClick={() => setShowChat(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg ${
                        message.sender === 'me'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-75 mt-1">{message.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={sendMessage} className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="btn-primary px-4 py-2"
                  >
                    Send
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Call Controls */}
        <div className="bg-black bg-opacity-50 p-6 flex items-center justify-center space-x-6">
          <button
            onClick={toggleVideo}
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isVideoEnabled ? 'bg-gray-600 hover:bg-gray-700' : 'bg-red-600 hover:bg-red-700'
            } text-white transition-colors`}
          >
            {isVideoEnabled ? (
              <VideoCameraIcon className="w-6 h-6" />
            ) : (
              <VideoCameraSlashIcon className="w-6 h-6" />
            )}
          </button>

          <button
            onClick={toggleAudio}
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isAudioEnabled ? 'bg-gray-600 hover:bg-gray-700' : 'bg-red-600 hover:bg-red-700'
            } text-white transition-colors`}
          >
            {isAudioEnabled ? (
              <MicrophoneIcon className="w-6 h-6" />
            ) : (
              <SpeakerWaveIcon className="w-6 h-6" />
            )}
          </button>

          <button
            onClick={() => setShowChat(!showChat)}
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              showChat ? 'bg-primary-600 hover:bg-primary-700' : 'bg-gray-600 hover:bg-gray-700'
            } text-white transition-colors`}
          >
            <ChatBubbleLeftRightIcon className="w-6 h-6" />
          </button>

          <button
            onClick={endCall}
            className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
          >
            <PhoneXMarkIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Practice {getLanguageName(selectedLanguage)} with Native Speakers
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Connect with language partners for real-time conversation practice
        </p>
        <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <CurrencyDollarIcon className="w-4 h-4" />
            <span>1 token per minute</span>
          </div>
          <div className="flex items-center space-x-2">
            <UsersIcon className="w-4 h-4" />
            <span>{availablePartners.filter(p => p.online).length} partners online</span>
          </div>
          <div className="flex items-center space-x-2">
            <CurrencyDollarIcon className="w-4 h-4" />
            <span>{tokens} tokens available</span>
          </div>
        </div>
      </div>

      {/* Token Warning */}
      {tokens < 10 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <CurrencyDollarIcon className="w-5 h-5 text-yellow-600 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-yellow-800">Low Token Balance</h3>
              <p className="text-sm text-yellow-700">
                You have {tokens} tokens remaining. Consider purchasing more to continue practicing.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Partners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availablePartners.map((partner) => (
          <div key={partner.id} className="card hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={partner.avatar}
                alt={partner.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="absolute top-4 right-4">
                <div className={`w-3 h-3 rounded-full ${
                  partner.online ? 'bg-green-500' : 'bg-gray-400'
                }`}></div>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                  {partner.level}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{partner.name}</h3>
                <p className="text-sm text-gray-600">
                  Native {partner.nativeLanguage} speaker
                </p>
                <p className="text-sm text-gray-500">
                  Learning {partner.learningLanguage}
                </p>
              </div>

              <div className="flex items-center space-x-1">
                <StarSolidIcon className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-900">{partner.rating}</span>
                <span className="text-sm text-gray-500">({partner.totalCalls} calls)</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Interests:</p>
                <div className="flex flex-wrap gap-1">
                  {partner.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{partner.online ? 'Online now' : `Last seen ${partner.lastSeen}`}</span>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => startCall(partner)}
                  disabled={!partner.online || tokens < 1}
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                    partner.online && tokens >= 1
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {!partner.online ? 'Offline' : tokens < 1 ? 'Insufficient Tokens' : 'Start Video Call'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="bg-primary-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Practice Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">0</div>
            <div className="text-sm text-gray-600">Total Practice Hours</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">0</div>
            <div className="text-sm text-gray-600">Partners Connected</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">0</div>
            <div className="text-sm text-gray-600">Tokens Used</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoChat;
