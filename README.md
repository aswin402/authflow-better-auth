# AuthFlow Better-Auth

A modern, full-stack authentication application built with **Better-Auth**, **Hono**, **Next.js**, and **PostgreSQL**. Features a complete authentication flow with secure session management and a responsive user interface.

## ✨ Features

- **🔐 Complete Authentication Flow**: Registration, login, logout, and session management
- **💾 Persistent Sessions**: Secure 7-day sessions with automatic renewal
- **🛡️ Form Validation**: Client and server-side validation with Zod schemas
- **📱 Responsive Design**: Modern UI built with Tailwind CSS and Shadcn/ui
- **🔒 Protected Routes**: Automatic redirects for authenticated/unauthenticated users
- **⚡ Real-time State**: React Query integration for seamless auth state management
- **🎯 Type Safety**: Full TypeScript implementation across frontend and backend

## 🏗️ Architecture

### **Backend** (Port 5000)
- **Runtime**: Bun with Hono web framework
- **Authentication**: Better-Auth with PostgreSQL adapter
- **Database**: Prisma ORM with PostgreSQL
- **API**: RESTful endpoints for auth operations

### **Frontend** (Port 3000)
- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS with Shadcn/ui components
- **State Management**: React Query + Zustand
- **Forms**: React Hook Form with Zod validation

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/) runtime
- PostgreSQL database
- Node.js 18+ (for compatibility)

### Installation & Setup

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd authflow-better-auth
   
   # Install backend dependencies
   cd backend && bun install
   
   # Install frontend dependencies
   cd ../frontend && bun install
   ```

2. **Configure Environment**
   ```bash
   # Copy and configure backend environment
   cd backend
   cp .env.example .env
   # Edit .env with your PostgreSQL connection string and secrets
   ```

3. **Setup Database**
   ```bash
   # Generate Prisma client and push schema
   cd backend
   bunx prisma generate
   bunx prisma db push
   ```

4. **Start Development Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend && bun run dev
   
   # Terminal 2 - Frontend  
   cd frontend && bun run dev
   ```

5. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
authflow-better-auth/
├── backend/                    # Hono API server
│   ├── src/
│   │   ├── auth/
│   │   │   └── better-auth.ts  # Better-Auth configuration
│   │   ├── routes/             # API route handlers
│   │   ├── middleware/         # Custom middleware
│   │   ├── utils/
│   │   │   └── prisma.ts       # Database client
│   │   └── server.ts           # Main server entry
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   └── .env                    # Environment variables
│
├── frontend/                   # Next.js application
│   ├── app/
│   │   ├── login/              # Login page
│   │   ├── signup/             # Registration page
│   │   ├── dashboard/          # Protected dashboard
│   │   └── layout.tsx          # Root layout
│   ├── components/             # Reusable UI components
│   └── lib/
│       ├── auth.api.ts         # API client functions
│       ├── auth.hooks.ts       # React Query hooks
│       └── api.ts              # Axios configuration
│
└── test_auth_flow.sh          # Automated API testing
```

## 🔄 Authentication Flow

1. **Registration**: Create account with email, password, and name
2. **Login**: Authenticate with credentials to receive session token
3. **Session**: Automatic session validation on protected routes
4. **Dashboard**: Access user profile and session information
5. **Logout**: Secure session termination

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Runtime** | Bun, Node.js |
| **Backend** | Hono, Better-Auth, Prisma |
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Database** | PostgreSQL |
| **Styling** | Tailwind CSS, Shadcn/ui |
| **State** | React Query, Zustand |
| **Validation** | Zod |
| **Forms** | React Hook Form |

## 🧪 Testing

Run the automated API test suite:
```bash
./test_auth_flow.sh
```

**Manual Testing Flow:**
1. Visit http://localhost:3000
2. Register a new user account
3. Login with your credentials  
4. Access the protected dashboard
5. View user and session information
6. Test logout functionality

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|---------|-------------|
| `/api/auth/sign-up` | POST | User registration |
| `/api/auth/sign-in` | POST | User login |
| `/api/auth/sign-out` | POST | User logout |
| `/api/auth/session` | GET | Get current session |

## 🔧 Available Scripts

**Backend:**
```bash
bun run dev      # Start development server
bun run start    # Start production server
```

**Frontend:**
```bash
bun run dev        # Start development server
bun run build      # Build for production
bun run start      # Start production server
bun run typecheck  # Run TypeScript checks
bun run lint       # Run ESLint
```

## 📄 License

This project is private and not licensed for public use.

---

**Built with ❤️ using Better-Auth and modern web technologies**