# LearnHub - Course Selling & Digital Product Marketplace

A production-ready, full-stack course marketplace built with React, Vite, Express, TypeScript, Tailwind CSS, and Framer Motion. Complete with AWS integration placeholders and a modern dark theme with neon accents.

## 🎨 Design & Features

### Visual Design
- **Dark Theme**: Matte black background (#0B0B0C)
- **Neon Accents**: Purple (#6D59FF) and Cyan (#4AE7FF)
- **Soft Silver**: UI element borders (#D3D3D3)
- **Glassmorphism**: Modern glass-effect panels
- **Smooth Animations**: Framer Motion for micro-interactions

### Core Features
✅ **Public Pages**
- Homepage with hero, featured courses, stats, testimonials, categories, CTA
- Course listing with advanced filters and search
- Course detail pages with chapters and instructor info
- Digital products page
- About & Contact pages

✅ **Authentication** (AWS Cognito placeholders)
- Login page
- Signup page
- Password reset page

✅ **Protected Routes** (Dashboard)
- Dashboard home
- My Courses (purchased courses)
- Settings
- Admin Panel (admin only)

✅ **AWS Integration** (Placeholder functions)
- AWS Cognito (authentication)
- DynamoDB (database)
- S3 (file storage)
- Stripe (payments)

## 📁 Project Structure

```
client/
├── pages/
│   ├── Index.tsx                 # Homepage
│   ├── Courses.tsx               # Course listing with filters
│   ├── CourseDetail.tsx          # Individual course details
│   ├── Products.tsx              # Digital products page
│   ├── About.tsx                 # About page
│   ├── Contact.tsx               # Contact page
│   ├── Login.tsx                 # Login page
│   ├── Signup.tsx                # Signup page
│   ├── ForgotPassword.tsx        # Password reset page
│   ├── Dashboard.tsx             # Dashboard home
│   ├── PlaceholderPage.tsx       # Reusable placeholder component
│   └── NotFound.tsx              # 404 page
├── components/
│   ├── Navbar.tsx                # Navigation bar
│   ├── Footer.tsx                # Footer
│   ├── CourseCard.tsx            # Course card component
│   └── ui/                       # Radix UI components
├── contexts/
│   └── AuthContext.tsx           # Authentication context provider
├── hooks/
│   └── useAuth.ts                # useAuth hook
├── lib/
│   └── aws/
│       ├── auth.ts               # Cognito auth placeholders
│       ├── db.ts                 # DynamoDB placeholders
│       ├── storage.ts            # S3 storage placeholders
│       ├── payments.ts           # Stripe payment placeholders
│       └── index.ts              # Barrel export
├── App.tsx                       # Main app with routing
├── global.css                    # Tailwind theming
└── vite-env.d.ts                # Vite types

shared/
└── api.ts                        # Shared types

server/
├── index.ts                      # Express server setup
└── routes/                       # API route handlers

.env.example                      # Environment variables template
tailwind.config.ts                # Tailwind configuration
```

## 🚀 Quick Start

### Installation
```bash
pnpm install
```

### Development
```bash
pnpm dev
```
Open http://localhost:3000 in your browser.

### Build for Production
```bash
pnpm build
pnpm start
```

## 🔧 Configuration

### Environment Variables
Copy `.env.example` to `.env.local` and configure:

```bash
# AWS Cognito
NEXT_PUBLIC_COGNITO_REGION=us-east-1
NEXT_PUBLIC_COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxx
NEXT_PUBLIC_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxx

# AWS DynamoDB
NEXT_PUBLIC_DYNAMODB_TABLE_COURSES=courses
NEXT_PUBLIC_DYNAMODB_TABLE_USERS=users
NEXT_PUBLIC_DYNAMODB_TABLE_PURCHASES=purchases

# AWS S3
NEXT_PUBLIC_AWS_S3_BUCKET=your-bucket-name

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
```

## 🔌 AWS Integration Guide

All AWS integration functions are placeholders. To implement real functionality:

### 1. Authentication (AWS Cognito)
**File**: `client/lib/aws/auth.ts`

Replace placeholders with actual AWS SDK calls:
```typescript
import { CognitoIdentityProviderClient } from "@aws-sdk/client-cognito-identity-provider";

// TODO: Replace with real Cognito signUp call
export async function signUp(credentials: SignupCredentials): Promise<void> {
  const client = new CognitoIdentityProviderClient({...});
  // implement signup
}
```

### 2. Database (DynamoDB)
**File**: `client/lib/aws/db.ts`

Available functions:
- `createCourse()` - Add new course
- `updateCourse()` - Update course details
- `getCourseById()` - Fetch single course
- `listCourses()` - List all courses with pagination
- `purchaseCourse()` - Record course purchase
- `getUserPurchases()` - Get user's purchased courses

### 3. File Storage (S3)
**File**: `client/lib/aws/storage.ts`

Available functions:
- `uploadFile()` - Upload any file
- `uploadThumbnail()` - Upload course thumbnail
- `uploadVideo()` - Upload course video
- `uploadCourseFile()` - Upload course materials (PDF, ZIP)
- `getPresignedUrl()` - Get signed URL for downloads
- `deleteFile()` - Remove file from S3

### 4. Payments (Stripe)
**File**: `client/lib/aws/payments.ts`

Available functions:
- `createPaymentIntent()` - Create Stripe payment
- `confirmPayment()` - Confirm and process payment
- `getCharge()` - Get charge details
- `listCharges()` - List user charges
- `refundCharge()` - Process refund

## 🔐 Authentication Context

The app includes an `AuthProvider` context for managing authentication state.

### Usage
```typescript
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { isAuthenticated, session, isLoading } = useAuth();
  
  if (isLoading) return <div>Loading...</div>;
  if (!isAuthenticated) return <div>Please log in</div>;
  
  return <div>Welcome, {session?.userId}</div>;
}
```

### Wrap your app
```typescript
import { AuthProvider } from '@/contexts/AuthContext';

<AuthProvider>
  <App />
</AuthProvider>
```

## 🎨 Customization

### Colors
Edit `client/global.css` CSS variables:
```css
:root {
  --background: 0 0% 6%;
  --foreground: 0 0% 98%;
  --primary: 255 100% 61%;
  --primary-foreground: 0 0% 10%;
  /* ... more colors */
}
```

### Tailwind Theme
Edit `tailwind.config.ts`:
```typescript
extend: {
  colors: {
    neon: {
      purple: "#6D59FF",
      cyan: "#4AE7FF",
    },
  },
}
```

### Animations
All animations use Framer Motion. Add more in `global.css`:
```css
@layer components {
  .custom-animation {
    /* custom styles */
  }
}
```

## 📊 Routing

### Public Routes
- `/` - Homepage
- `/courses` - Course listing
- `/courses/:id` - Course details
- `/products` - Digital products
- `/about` - About page
- `/contact` - Contact page

### Auth Routes
- `/login` - Login page
- `/signup` - Signup page
- `/forgot-password` - Password reset

### Protected Routes (Dashboard)
- `/dashboard` - Dashboard home
- `/dashboard/courses` - My courses
- `/dashboard/settings` - User settings
- `/dashboard/admin` - Admin panel

## 🧪 Testing

Run tests with:
```bash
pnpm test
```

## 📦 Building

### Static Build
```bash
pnpm build
```

Output goes to `dist/` folder.

### Docker Deployment
The project includes Dockerfile configuration for cloud deployment.

## 🔍 Key Components

### Navbar
- Responsive mobile menu
- Navigation links
- Auth buttons
- Logo with gradient

### CourseCard
- Course thumbnail
- Title, instructor, rating
- Student count, duration
- Price or "Free" badge
- Category tag

### Course Detail Page
- Course thumbnail
- Title and description
- Instructor info
- Price and enroll button
- What's included section
- Chapters list
- Stats (rating, students, duration)

### Dashboard
- Quick links to courses, settings, admin
- Coming soon features
- Sign out button

## 🚨 Important Notes

1. **AWS Services are Placeholders**: All AWS integration code contains `// TODO` comments. Replace with actual AWS SDK calls.

2. **No Real Authentication**: Login/signup pages are UI only. Connect to AWS Cognito to enable real authentication.

3. **Sample Data**: Course data is hardcoded for demo purposes. Connect to DynamoDB for real data.

4. **File Uploads**: Upload components are UI only. Implement S3 integration for actual file handling.

5. **Payments**: Payment processing is stubbed. Connect to Stripe for real payments.

## 📚 Dependencies

Key packages:
- **React** 18.3.1 - UI library
- **React Router** 6.30.1 - Routing
- **Vite** 7.1.2 - Build tool
- **Tailwind CSS** 3.4.17 - Styling
- **Framer Motion** 12.23.12 - Animations
- **TypeScript** 5.9.2 - Type safety
- **Radix UI** - Accessible components
- **TanStack Query** 5.84.2 - Data fetching
- **Express** 5.1.0 - Backend server

## 🤝 Contributing

When adding features:
1. Follow the existing component structure
2. Use Framer Motion for animations
3. Add TypeScript types
4. Update this documentation
5. Test on both mobile and desktop

## 📝 License

MIT

## 🎯 Next Steps

1. **Connect AWS Services**
   - Set up AWS Cognito user pool
   - Create DynamoDB tables
   - Create S3 bucket
   - Set up Stripe account

2. **Implement Real Features**
   - Replace auth placeholders with Cognito
   - Connect database operations to DynamoDB
   - Implement file uploads to S3
   - Add Stripe payment processing

3. **Add More Courses**
   - Create course creation admin interface
   - Implement chapter management
   - Add video uploads
   - Create progress tracking

4. **Deploy**
   - Deploy to AWS, Netlify, or Vercel
   - Set up CI/CD pipeline
   - Configure CDN
   - Monitor performance

---

Built with ❤️ for course creators and learners worldwide.
