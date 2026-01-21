# Portfolio Management System with Role-Based Access Control

A full-stack MERN portfolio application with role-based authentication and CRUD operations for managing portfolio content.

## 🚀 Features

### 🔐 Authentication & Authorization
- **Role-Based Access Control** (User/Admin roles)
- **JWT Authentication** with secure token management
- **Protected Routes** for authenticated users
- **Role-Specific Redirects** after login

### 👥 User Roles

#### Admin Users
- **Full CRUD Operations** on all portfolio content
- **Projects Management**: Add/Delete projects
- **Skills Management**: Add/Delete skills  
- **Contacts Management**: Add/Delete contact messages
- **Feedback Management**: View/Delete feedback submissions
- **Portfolio Preview**: View portfolio from user perspective
- **Admin Dashboard**: Tabbed interface for easy content management

#### Regular Users
- **Read-Only Portfolio View**: Browse portfolio content
- **Feedback Submission**: Submit feedback forms
- **Contact Forms**: View contact information
- **Secure Logout**: Clean session termination

### 🎨 User Interface
- **Modern Design**: Clean, responsive UI with Poppins font
- **Color Scheme**: Professional gold (#d4af37) and dark theme
- **Navigation**: Fixed navbar with smooth scrolling
- **Responsive Layout**: Mobile-friendly design
- **Interactive Elements**: Hover effects and transitions

## 🛠️ Technical Stack

### Frontend
- **React 18.2.0**: Component-based UI framework
- **React Router DOM 7.9.1**: Client-side routing
- **React Scripts 5.0.1**: Build and development tools
- **React Scroll 1.9.3**: Smooth scrolling navigation

### Backend
- **Node.js**: JavaScript runtime environment
- **Express 5.1.0**: Web application framework
- **MongoDB 8.18.1**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT 9.0.2**: JSON Web Token authentication
- **bcryptjs 3.0.2**: Password hashing
- **CORS 2.8.5**: Cross-origin resource sharing
- **dotenv 17.2.2**: Environment variable management

### Development Tools
- **Nodemon 3.1.10**: Auto-restart development server
- **PowerShell**: Command line interface (Windows)

## 📁 Project Structure

```
portfolio/
├── my-portfolio/
│   ├── backend/
│   │   ├── models/
│   │   │   ├── User.js          # User schema with role field
│   │   │   ├── Project.js       # Project schema
│   │   │   ├── Skill.js         # Skill schema
│   │   │   ├── Contact.js       # Contact schema
│   │   │   └── Feedback.js      # Feedback schema
│   │   ├── routes/
│   │   │   ├── auth.js          # Authentication routes
│   │   │   ├── projects.js      # Project CRUD routes
│   │   │   ├── skills.js        # Skill CRUD routes
│   │   │   ├── contacts.js      # Contact CRUD routes
│   │   │   └── feedback.js     # Feedback CRUD routes
│   │   ├── .env               # Environment variables
│   │   ├── package.json        # Backend dependencies
│   │   └── server.js          # Express server setup
│   └── my-portfolio/
│       ├── public/
│       │   └── profile.jpg     # Profile image
│       ├── src/
│       │   └── App.js         # Main React application
│       └── package.json        # Frontend dependencies
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **Git** for version control

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd portfolio/my-portfolio
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../my-portfolio
   npm install
   ```

4. **Environment Setup**
   - Create `.env` file in `backend/` directory
   - Add the following environment variables:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/portfolioDB
   JWT_SECRET=your-super-secret-jwt-key-here
   PORT=5000
   ```

5. **Start MongoDB**
   - Ensure MongoDB is running on your system
   - Or use MongoDB Atlas with connection string in `.env`

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   - Server runs on `http://localhost:5000`
   - Nodemon enables auto-restart on file changes

2. **Start Frontend Development Server**
   ```bash
   cd ../my-portfolio
   npm start
   ```
   - Application runs on `http://localhost:3000`
   - Hot reload enabled for development

## 🔧 Technical Workflow

### Authentication Flow
1. **User Registration**
   - User selects role (User/Admin) during signup
   - Password hashed using bcryptjs
   - User data stored in MongoDB with role field

2. **User Login**
   - Credentials validated against database
   - JWT token generated with user ID and role
   - Token and role stored in localStorage
   - Redirect based on user role:
     - Admin → `/admin-portfolio`
     - User → `/user-portfolio`

3. **Protected Routes**
   - JWT token verified on protected routes
   - Role-based access control enforced
   - Automatic redirect to login if token invalid

### Data Management Flow

#### Admin Operations
1. **Create Operations**
   - Form submission to respective API endpoints
   - Data validation and MongoDB insertion
   - Real-time UI updates after successful operations

2. **Read Operations**
   - Fetch data from MongoDB via REST APIs
   - Display in tabbed interface
   - Separate sections for each data type

3. **Delete Operations**
   - Delete requests to API endpoints
   - MongoDB document removal
   - Immediate UI refresh

#### User Operations
1. **View Portfolio**
   - Read-only access to all portfolio content
   - Responsive layout with smooth scrolling
   - Feedback submission capability

2. **Feedback Submission**
   - Form validation and submission
   - Data stored in MongoDB
   - Real-time display in feedback section

### API Endpoints

#### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/profile` - Protected route verification

#### Portfolio Management
- `GET /api/projects` - Fetch all projects
- `POST /api/projects` - Create new project
- `DELETE /api/projects/:id` - Delete project

- `GET /api/skills` - Fetch all skills
- `POST /api/skills` - Create new skill
- `DELETE /api/skills/:id` - Delete skill

- `GET /api/contacts` - Fetch all contacts
- `POST /api/contacts` - Create new contact
- `DELETE /api/contacts/:id` - Delete contact

- `GET /api/feedback` - Fetch all feedback
- `POST /api/feedback` - Submit feedback
- `DELETE /api/feedback/:id` - Delete feedback

### Database Schema

#### User Model
```javascript
{
  username: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user')
}
```

#### Project Model
```javascript
{
  title: String (required),
  description: String (required),
  createdAt: Date (default),
  updatedAt: Date (default)
}
```

#### Skill Model
```javascript
{
  name: String (required),
  level: String (required),
  createdAt: Date (default),
  updatedAt: Date (default)
}
```

#### Contact Model
```javascript
{
  name: String (required),
  email: String (required),
  message: String (required),
  createdAt: Date (default)
}
```

#### Feedback Model
```javascript
{
  name: String (required),
  email: String (required),
  message: String (required),
  createdAt: Date (default)
}
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Stateless authentication with expiration
- **Role-Based Access Control**: Restrict access based on user roles
- **CORS Configuration**: Cross-origin request security
- **Input Validation**: Form validation on both client and server side
- **Environment Variables**: Secure configuration management

## 🎯 Development Best Practices

- **Component-Based Architecture**: Modular React components
- **RESTful API Design**: Standard HTTP methods and status codes
- **Error Handling**: Comprehensive error management
- **Responsive Design**: Mobile-first approach
- **Code Organization**: Logical file and folder structure
- **Version Control**: Git-based workflow
- **Environment Management**: Separate development and production configs

## 🚀 Deployment Considerations

### Production Setup
1. **Environment Variables**: Configure production database and secrets
2. **Build Optimization**: Create production build of React app
3. **HTTPS**: Enable SSL certificates
4. **Database Security**: Use MongoDB Atlas with proper authentication
5. **CORS Configuration**: Update for production domain

### Performance Optimization
- **Code Splitting**: Implement lazy loading for components
- **Image Optimization**: Compress portfolio images
- **API Caching**: Implement response caching where appropriate
- **Database Indexing**: Add indexes for frequently queried fields

## 🤝 Contributing Guidelines

1. **Fork the Repository**
2. **Create Feature Branch**: `git checkout -b feature-name`
3. **Make Changes**: Follow existing code style and patterns
4. **Test Thoroughly**: Ensure all functionality works correctly
5. **Commit Changes**: Use descriptive commit messages
6. **Push to Branch**: `git push origin feature-name`
7. **Create Pull Request**: Describe changes and improvements

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Contact

For any questions or support regarding this portfolio management system, please reach out through the contact form in the application or create an issue in the repository.

---

**Built with ❤️ using React, Node.js, Express, and MongoDB**
