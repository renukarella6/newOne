# Slooze Commodities Management System

A role-based commodities management dashboard built with Next.js, TypeScript, Tailwind CSS, and Apollo Client.

## 🚀 Features
- **Role-Based Access Control (RBAC):** Distinct interfaces for Managers and Store Keepers. Front-end router guards apply strict layout capabilities. 
- **Dark Mode:** Integrated Theme toggling using `next-themes`.
- **GraphQL Integration:** Real codebase implementation of `@apollo/client` utilizing Next.js internal API routes as a pseudo-backend resolving data.
- **Modern UI:** Uses highly polished glassmorphism aesthetics with standard Tailwind utility classes.

## 💻 Getting Started locally

1. Ensure you have **Node.js 18+** installed on your system.
2. Clone this repository to your local machine.
3. Open a terminal in the root directory and install dependencies:
   ```bash
   npm install
   ```
4. Run the local development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your web browser.

## 🔐 Credentials for Demo

You can test the Role-Based capabilities of the UI by logging in with either of the following accounts:

**Manager (Full Access)**
- Email: `manager@slooze.com`
- Password: `password`
- *Abilities: Can view the Dashboard, access Navigation metrics, and Add/Edit Products.*

**Store Keeper (Restricted Access)**
- Email: `keeper@slooze.com`
- Password: `password`
- *Abilities: Cannot view or enter the Dashboard area. Confined to viewing and modifying the Products inventory list.*
