# Slangify - Language Learning Platform

A comprehensive language learning website built with React, Vite, JavaScript, and Tailwind CSS. Slangify provides an immersive, all-in-one experience for learners with structured lessons, live classes, and peer-to-peer video chat practice.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure login/signup system with user profiles
- **Language Selection**: Choose from 12+ languages with personalized dashboards
- **Recorded Lectures**: Extensive library of video courses with filtering and search
- **Live Class Sessions**: Interactive instructor-led classes with enrollment system
- **Peer-to-Peer Video Chat**: Real-time practice with native speakers using token-based system
- **Token Management**: Flexible payment system for video chat sessions

### User Experience
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, intuitive interface built with Tailwind CSS
- **Progress Tracking**: Monitor learning progress and achievements
- **Personalized Dashboard**: Customized content based on selected language

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router DOM
- **Icons**: Heroicons
- **State Management**: React Context API
- **Build Tool**: Vite
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Slangify
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Project Structure

```
src/
├── components/
│   └── Layout/
│       ├── Header.jsx          # Navigation header
│       └── Layout.jsx          # Main layout wrapper
├── pages/
│   ├── Landing.jsx             # Homepage/landing page
│   ├── Login.jsx               # User login
│   ├── Signup.jsx              # User registration
│   ├── LanguageSelection.jsx   # Language preference setup
│   ├── Dashboard.jsx           # User dashboard
│   ├── Courses.jsx             # Course catalog
│   ├── LiveClasses.jsx         # Live class schedule
│   ├── VideoChat.jsx           # Video chat interface
│   ├── Tokens.jsx              # Token purchase page
│   └── Profile.jsx             # User profile management
├── context/
│   └── AuthContext.jsx         # Authentication context
├── hooks/                      # Custom React hooks
├── utils/                      # Utility functions
├── assets/                     # Static assets
└── App.jsx                     # Main application component
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Key Features Breakdown

### Authentication System
- User registration and login
- Protected routes with context-based authentication
- Persistent user sessions with localStorage
- Demo account for testing

### Language Learning Features
- **Course Catalog**: Browse and filter courses by level, category, and rating
- **Live Classes**: Schedule and enroll in interactive sessions
- **Video Chat**: Connect with native speakers for practice
- **Progress Tracking**: Monitor learning achievements and statistics

### Token System
- Pay-per-use model for video chat sessions
- Multiple token packages with bonus tokens
- Real-time token balance tracking
- Secure payment integration (demo mode)

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized layouts
- Touch-friendly interface elements
- Consistent design system

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (#0ea5e9 to #0369a1)
- **Secondary**: Gray scale (#f8fafc to #0f172a)
- **Accent**: Green, yellow, red for status indicators

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- Consistent button styles (primary, secondary)
- Card-based layouts with subtle shadows
- Form inputs with focus states
- Responsive grid systems

## 🚀 Getting Started

1. **Visit the homepage** at `http://localhost:5173`
2. **Sign up** for a new account or use demo credentials:
   - Email: `demo@slangify.com`
   - Password: `demo123`
3. **Select your learning language** from 12+ options
4. **Explore the dashboard** to see personalized content
5. **Browse courses** and enroll in your preferred learning path
6. **Purchase tokens** to start video chat practice
7. **Connect with native speakers** for real-time conversation

## 🔮 Future Enhancements

### Backend Integration
- Node.js/Express API server
- MongoDB database integration
- Real-time WebRTC video chat
- Payment gateway integration
- User authentication with JWT

### Advanced Features
- AI-powered conversation practice
- Speech recognition and pronunciation feedback
- Gamification with badges and leaderboards
- Social features and community forums
- Mobile app development

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Heroicons](https://heroicons.com/) for the beautiful icon set
- [React](https://reactjs.org/) for the amazing UI library
- [Vite](https://vitejs.dev/) for the fast build tool

---

**Slangify** - Master languages through immersive learning experiences! 🌍✨