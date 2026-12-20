# WedPlan — Wedding Planning Platform

WedPlan is a full-stack wedding planning platform designed to connect customers with professional wedding service providers. Customers can explore and book wedding services, vendors can manage their services and booking requests, and administrators can manage users, services, and transactions.

## Features

### Customer
- Browse approved and active wedding services.
- Search services by name, category, and location.
- Sort services by price (low to high and high to low).
- View detailed service information.
- Submit booking requests to vendors.
- Track booking statuses: Pending, Accepted, Rejected, and Cancelled.
- Cancel pending booking requests.
- Update profile name and profile image.

### Vendor
- Create, update, and delete services.
- Submit services for administrator approval.
- Activate or deactivate approved services.
- View and manage customer booking requests.
- Accept or reject booking requests.
- Manage vendor profile information.
- Upgrade to the Premium subscription using Stripe.
- Access unlimited active services with Premium.
- View Premium subscription status and expiration date.

### Admin
- View dashboard statistics.
- Manage customer and vendor accounts.
- Block and unblock users.
- Review, approve, reject, and delete services.
- View transaction records.
- Manage customer contact messages.
- Mark contact messages as read or unread.
- Delete contact messages.

### Additional Features
- Email and password authentication.
- Google authentication.
- Role-based access control.
- Protected dashboards and routes.
- Image uploads using ImgBB.
- Stripe Checkout integration.
- Stripe webhook-based payment verification.
- Responsive design for desktop, tablet, and mobile.
- Animated UI elements using Framer Motion.
- Loading, error, and empty states.

## Technology Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lucide React

**Backend and Services**
- Node.js
- Express.js
- MongoDB
- Better Auth
- Stripe
- ImgBB

## Project Structure

```text
wedplan-client/
├── public/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── browse-services/
│   │   ├── services/
│   │   ├── customer/
│   │   ├── vendor/
│   │   ├── admin/
│   │   └── layout.tsx
│   ├── components/
│   │   ├── shared/
│   │   └── ui/
│   └── ...
├── .env.local
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB database access

### 1. Clone the Repository

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd wedplan-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

The API URL should point to your running WedPlan backend. Configure any additional authentication or service-specific variables required by your local setup.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Backend Setup

The frontend requires the WedPlan Express.js backend to be running.

1. Navigate to your backend project directory.
2. Install backend dependencies using `npm install`.
3. Configure the backend environment variables.
4. Start the backend development server.

The backend runs on port `5000` in the local development setup.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## User Roles

| Role | Main Responsibilities |
|---|---|
| Customer | Browse services and manage bookings |
| Vendor | Manage services and booking requests |
| Admin | Manage users, services, transactions, and messages |

## Subscription Plans

| Feature | Free Plan | Premium Plan |
|---|---|---|
| Active Services | Up to 3 | Unlimited |
| Service Management | Yes | Yes |
| Booking Management | Yes | Yes |
| Premium Status | No | Yes |

Premium subscription payments are processed through Stripe Checkout. The backend verifies successful payments through Stripe webhooks before activating Premium access.

## Security

- Role-based authorization for protected features.
- Backend validation for important operations.
- Vendor ownership checks for service management.
- Customer and vendor access restrictions.
- Stripe webhook signature verification.
- Sensitive credentials are stored in environment variables.

## Important Notes

- Never commit `.env` or `.env.local` files.
- Do not expose secret API keys or database credentials.
- Stripe integration should be tested using Stripe Test Mode.
- The backend must be running for API-dependent features to work.

## Deployment

The application can be deployed using a Next.js-compatible hosting platform such as [Vercel](https://vercel.com/).

Before deployment:

1. Configure the production backend API URL.
2. Add the required environment variables.
3. Configure the backend CORS origin.
4. Configure the production authentication URL.
5. Configure Stripe webhook and redirect URLs.
6. Run a production build and test the deployed application.

## Author

**Delowar Hossain Samrat**

- GitHub: [github.com/dhsamrat](https://github.com/dhsamrat)
- LinkedIn: [linkedin.com/in/dhsamrat](https://linkedin.com/in/dhsamrat)

---

**WedPlan — Plan Your Perfect Wedding.**