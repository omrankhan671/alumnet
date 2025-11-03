# AlumNet 🎓

**A stunning 3D alumni networking platform with immersive WebGL experiences**

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](http://localhost:4000)
[![Three.js](https://img.shields.io/badge/Three.js-r128-blue)](https://threejs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

![AlumNet Preview](https://img.shields.io/badge/Preview-3D_Experience-purple)

---

## ✨ Features

### 🌌 Immersive 3D Experience
- **5,000+ animated particles** forming a spiral galaxy
- **6 floating geometric shapes** with independent animations
- **Click ripple effects** - Interactive visual feedback
- **Dynamic lighting system** - 4 lights + sweeping spotlight
- **Atmospheric fog & shadows** for realistic depth
- **Mouse parallax** - 3D camera movement

### 🎨 Premium UI/UX
- **Glassmorphism design** - Modern frosted-glass aesthetic
- **Smooth GSAP animations** - Professional transitions
- **Responsive layouts** - Mobile-friendly Bootstrap 5
- **Custom scrollbar** - Gradient purple/pink styling
- **Loading animations** - Polished user experience

### 🔐 Secure Backend
- **JWT authentication** - Token-based security
- **bcrypt password hashing** - Industry-standard encryption
- **SQLite database** - Lightweight and efficient
- **Express.js server** - RESTful API architecture
- **Helmet CSP** - Content Security Policy protection

### 📱 Full-Featured Platform
- **User Management** - Registration, login, profiles
- **Events System** - Browse and register for alumni events
- **Job Board** - Career opportunities from alumni network
- **Success Stories** - Inspirational alumni achievements
- **Donation Platform** - Support scholarships and initiatives

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Modern web browser with WebGL support

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/alumnet.git
cd alumnet
```

2. **Install dependencies**
```bash
cd backend
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start the server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:4000
```

---

## 📁 Project Structure

```
alumnet/
├── backend/
│   ├── index.js              # Express server
│   ├── db.js                 # SQLite database
│   ├── routes/
│   │   ├── auth.js           # Authentication endpoints
│   │   └── users.js          # User management
│   ├── package.json
│   └── README.md
├── assets/
│   ├── css/
│   │   ├── 3d-styles.css              # Standard styling
│   │   └── 3d-styles-enhanced.css     # Premium styling
│   └── js/
│       ├── 3d-background.js           # Standard 3D (3K particles)
│       └── 3d-background-enhanced.js  # Enhanced 3D (5K particles)
├── 3d-home.html               # Landing page (standard)
├── 3d-home-enhanced.html      # Landing page (enhanced)
├── register-3d.html           # User registration
├── login-3d.html              # User login
├── dashboard-3d.html          # Main dashboard
├── profile-3d.html            # User profile
├── edit-profile-3d.html       # Profile editing
├── events-3d.html             # Events listing
├── jobs-3d.html               # Job board
├── stories-3d.html            # Success stories
├── donate-3d.html             # Donation page
└── README.md                  # This file
```

---

## 🎮 Usage

### Standard vs Enhanced Version

**Standard Version** (3,000 particles)
- Use: `3d-background.js` + `3d-styles.css`
- Best for: General pages, maximum compatibility
- Performance: Excellent on all devices

**Enhanced Version** (5,000 particles)
- Use: `3d-background-enhanced.js` + `3d-styles-enhanced.css`
- Best for: Landing pages, demos, showcases
- Features: Click ripples, floating shapes, fog, shadows
- Performance: Great on modern hardware

### Switching Versions

In any HTML file, change:
```html
<!-- Standard -->
<link href="/assets/css/3d-styles.css" rel="stylesheet">
<script src="/assets/js/3d-background.js"></script>

<!-- Enhanced -->
<link href="/assets/css/3d-styles-enhanced.css" rel="stylesheet">
<script src="/assets/js/3d-background-enhanced.js"></script>
```

---

## 🔧 API Endpoints

### Authentication
```
POST /api/auth/register    # Create new account
POST /api/auth/login       # Sign in
```

### Users
```
GET  /api/users/me         # Get current user (protected)
```

### Health Check
```
GET  /api/health           # Server status
```

---

## 🎨 Technologies

### Frontend
- **Three.js r128** - 3D graphics engine
- **GSAP 3.12** - Animation library
- **Bootstrap 5.3** - UI framework
- **Bootstrap Icons** - Icon library
- **Vanilla JavaScript** - No framework overhead

### Backend
- **Node.js 16+** - Runtime environment
- **Express 5.1.0** - Web framework
- **SQLite** - Database (better-sqlite3)
- **JWT** - Authentication (jsonwebtoken)
- **bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin support

---

## 📊 Performance

- **60 FPS** on modern hardware
- **Optimized particle system** with BufferGeometry
- **Efficient animation loops** using RequestAnimationFrame
- **Responsive design** for all screen sizes
- **Lazy loading** of assets
- **Compressed textures** and optimized shaders

---

## 🎯 Features Breakdown

### 3D Enhancements
✅ 5,000 animated particles  
✅ 5-arm spiral galaxy formation  
✅ Individual particle velocities  
✅ 6 floating geometric shapes  
✅ Click ripple interactions  
✅ Dynamic lighting (4 lights + spotlight)  
✅ Atmospheric fog for depth  
✅ Shadow mapping  
✅ Pulsing globe animation  
✅ Mouse parallax camera  

### UI/UX Features
✅ Glassmorphism design  
✅ Smooth page transitions  
✅ Loading animations  
✅ Form validation  
✅ Error handling  
✅ Success notifications  
✅ Responsive navigation  
✅ Custom scrollbar  
✅ Tooltip system  

### Backend Features
✅ JWT authentication  
✅ Password encryption  
✅ Protected routes  
✅ RESTful API  
✅ Error middleware  
✅ Security headers  
✅ CORS enabled  
✅ SQLite database  

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 Documentation

- **[Complete Documentation](3D-PAGES-DOCUMENTATION.md)** - Comprehensive guide
- **[Quick Reference](QUICK-REFERENCE.md)** - Navigation and features
- **[Enhancement Guide](ENHANCEMENTS-DOCUMENTATION.md)** - Advanced features
- **[Backend README](backend/README.md)** - API documentation

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Three.js** - Amazing 3D library
- **GSAP** - Smooth animation engine
- **Bootstrap** - Responsive framework
- **Express.js** - Web framework
- Community contributors and testers

---

## ⭐ Star This Repository

If you find this project useful, please give it a star! ⭐

---

<p align="center">
  Made with ❤️ and WebGL magic
</p>

<p align="center">
  © 2025 AlumNet | Powered by Three.js
</p>