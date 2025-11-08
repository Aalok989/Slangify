import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [tokens, setTokens] = useState(0);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('slangify_user');
    const savedLanguage = localStorage.getItem('slangify_language');
    const savedTokens = localStorage.getItem('slangify_tokens');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
    }
    if (savedTokens) {
      setTokens(parseInt(savedTokens));
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call
    const mockUser = {
      id: '1',
      name: 'John Doe',
      email: email,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      joinedAt: new Date().toISOString(),
    };

    setUser(mockUser);
    localStorage.setItem('slangify_user', JSON.stringify(mockUser));
    localStorage.setItem('slangify_tokens', '100'); // Start with 100 tokens
    setTokens(100);
    return mockUser;
  };

  const signup = async (name, email, password) => {
    // Simulate API call
    const mockUser = {
      id: Date.now().toString(),
      name: name,
      email: email,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      joinedAt: new Date().toISOString(),
    };

    setUser(mockUser);
    localStorage.setItem('slangify_user', JSON.stringify(mockUser));
    localStorage.setItem('slangify_tokens', '50'); // Start with 50 tokens
    setTokens(50);
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    setSelectedLanguage(null);
    setTokens(0);
    localStorage.removeItem('slangify_user');
    localStorage.removeItem('slangify_language');
    localStorage.removeItem('slangify_tokens');
  };

  const updateLanguage = (language) => {
    setSelectedLanguage(language);
    localStorage.setItem('slangify_language', language);
  };

  const updateTokens = (newTokens) => {
    setTokens(newTokens);
    localStorage.setItem('slangify_tokens', newTokens.toString());
  };

  const value = {
    user,
    loading,
    selectedLanguage,
    tokens,
    login,
    signup,
    logout,
    updateLanguage,
    updateTokens,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

