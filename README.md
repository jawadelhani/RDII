# 🏛️ Portail de la Réglementation des Douanes et Impôts Indirects

**Internship Project - Web Development**

A comprehensive web portal developed during an internship for managing and accessing customs and indirect tax regulations documentation. This application provides a structured interface for browsing titles, chapters, and sections of customs regulations with user authentication and PDF export functionality.

## 🎯 Project Context

This project was developed during my internship at the Customs and Indirect Taxes Administration. The goal was to create a modern, user-friendly web portal that allows authorized personnel to access, search, and export customs regulations in a structured format.

### 🎓 Learning Objectives
- **Full-stack development** with modern technologies
- **Database design** and management
- **User authentication** and security implementation
- **Containerization** with Docker
- **API development** and integration
- **Modern frontend** frameworks and state management

## ✨ Features

- **🔐 User Authentication**: Secure registration and login system with JWT tokens
- **📚 Document Hierarchy**: Organized structure of Titles → Chapters → Sections
- **🔍 Search Functionality**: Real-time search across titles, chapters, and sections
- **📄 PDF Export**: Download sections as formatted PDF documents
- **📱 Responsive Design**: Mobile-friendly interface using Bootstrap
- **🎨 Modern UI**: Clean and professional design with custom styling
- **🔒 Protected Routes**: Authentication-based access control

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **React Router DOM** for navigation
- **TanStack Query** for data fetching and caching
- **Zustand** for state management
- **Bootstrap 5** for styling
- **Axios** for HTTP requests
- **Zod** for form validation
- **jsPDF** for PDF generation
- **React Toastify** for notifications

### Backend
- **Node.js** with Express.js
- **MySQL** database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests
- **dotenv** for environment variables

### DevOps
- **Docker** & **Docker Compose** for containerization
- **MySQL 5.7** database container
- **Vite dev server** with hot reload

## 📁 Project Structure

```
douane-portal/
├── backend/
│   ├── routes/
│   │   ├── Authroute.js          # Authentication routes
│   │   └── routes.js             # Main application routes
│   ├── middleware/
│   │   └── auth.js               # JWT verification middleware
│   ├── db.js                     # Database connection
│   ├── server.js                 # Express server setup
│   ├── Dockerfile                # Backend container config
│   └── package.json              # Backend dependencies
├── frontend/
│   ├── src/
│   │   ├── components/           # Reusable React components
│   │   ├── pages/                # Page components
│   │   ├── hooks/                # Custom React hooks
│   │   ├── services/             # API and utility services
│   │   ├── data/                 # Static data
│   │   ├── store.ts              # Zustand state management
│   │   └── main.tsx              # React app entry point
│   ├── Dockerfile                # Frontend container config
│   └── package.json              # Frontend dependencies
├── docker-compose.yaml           # Multi-container orchestration
└── README.md                     # Project documentation
```

## 🔧 Prerequisites

- **Node.js** (v18 or higher)
- **Docker** and **Docker Compose**
- **MySQL** 
- **Git**

## 🚀 Installation & Setup

### Option 1: Docker Compose (Recommended)

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd douane-portal
   ```

2. **Create environment file:**
   ```bash
   # Create backend/.env
   DB_HOST=db
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=db_name
   ACCESS_TOKEN_SECRET=your_super_secret_jwt_key_make_it_at_least_32_characters_long
   PORT=5000
   ```

3. **Start the application:**
   ```bash
   docker-compose up --build
   ```

4. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

### Option 2: Local Development

1. **Setup Backend:**
   ```bash
   cd backend
   npm install
   
   # Create .env file with local MySQL credentials
   npm start
   ```

2. **Setup Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Setup Database:**
   ```sql
   CREATE DATABASE douane;
   -- Run the SQL schema (see Database Schema section)
   ```

## 📖 Usage

### User Registration & Login

1. **Register**: Create a new account with email and password
2. **Login**: Access the system with your credentials
3. **Navigate**: Browse through titles, chapters, and sections
4. **Search**: Use the search bar to find specific content
5. **Export**: Click on sections to download them as PDF

### Navigation Flow

```
Home Page (Titles) → Chapters → Sections → PDF Export
```

## 🛡️ API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Protected Routes (Require JWT Token)
- `GET /api/chapitres/:titre_id` - Get chapters by title ID
- `GET /api/sections/:chapitre_id` - Get sections by chapter ID

### Authentication Header
```javascript
Authorization: Bearer <jwt_token>
```

## 🗄️ Database Schema

```sql
-- Users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Titles table
CREATE TABLE titres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(500) NOT NULL
);

-- Chapters table
CREATE TABLE chapitres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre_id INT,
  nom VARCHAR(500) NOT NULL,
  FOREIGN KEY (titre_id) REFERENCES titres(id)
);

-- Sections table
CREATE TABLE sections (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapitre_id INT,
  nom VARCHAR(500) NOT NULL,
  contenu TEXT,
  FOREIGN KEY (chapitre_id) REFERENCES chapitres(id)
);
```


## 🔧 Environment Variables

### Backend (.env)
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=douane
ACCESS_TOKEN_SECRET=your_jwt_secret
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
```


## 📞 Contact & Acknowledgments

### Internship Information
- **Organization**: Administration des Douanes et Impôts Indirects.
- **Duration**: 1 month

### Acknowledgments
Special thanks to the Customs and Indirect Taxes Administration team for providing the opportunity to work on this project and for their guidance throughout the development process.

---

**Developed during internship at the Customs and Indirect Taxes Administration**  
**Academic Project - Full Stack Web Development**