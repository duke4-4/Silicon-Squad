# E-Commerce Platform

A modern e-commerce platform built with Next.js, TypeScript, Prisma, and Neon database.

## Features

- 🛍️ Product catalog with filtering
- 🛒 Shopping cart functionality
- 🔐 User authentication (login/register)
- 💳 Payment processing with Stripe
- 📧 Email notifications
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Database:** Neon (PostgreSQL) with Prisma ORM
- **Authentication:** NextAuth.js
- **Payments:** Stripe
- **Email:** Nodemailer
- **Styling:** Tailwind CSS
- **State Management:** React Context

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Neon database account
- Stripe account (for payments)
- Email service (Gmail, SendGrid, etc.)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `env-example.txt` to `.env.local`
   - Fill in your database URL, auth secrets, email credentials, and Stripe keys

4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following main entities:
- **Users:** Customer accounts
- **Products:** Items for sale
- **Cart Items:** Shopping cart contents
- **Orders:** Purchase records

## API Routes

- `/api/auth/*` - Authentication endpoints
- `/api/products` - Product management
- `/api/cart` - Cart operations
- `/api/checkout` - Payment processing
- `/api/webhooks/stripe` - Stripe webhook handler

## Pages

- `/` - Home page
- `/products` - Product catalog with filtering
- `/cart` - Shopping cart
- `/checkout` - Payment page
- `/auth/login` - Login page
- `/auth/register` - Registration page

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
