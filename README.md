# DonateConnect — NGO Donation Management Platform

A full-stack (MERN) platform bridging compassionate donors with verified NGOs.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v16+)
- MongoDB (Running locally or MongoDB Atlas)

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory (template provided in the project).
```bash
npm run dev
```
To populate the database with sample Indian NGO data:
```bash
npm run seed
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## 🏗️ Project Structure
- **/client**: React.js frontend built with Bootstrap.
  - **/src/components**: Reusable UI elements (Navbar, Cards, Modals).
  - **/src/pages**: Main views (Home, NGO List, Dashboards).
  - **/src/context**: Auth state management.
- **/server**: Node.js & Express.js backend.
  - **/models**: Mongoose schemas for Users, NGOs, and Donations.
  - **/controllers**: API logic.
  - **/routes**: API endpoints.
  - **/middleware**: JWT Authentication & Role Authorization.

## 🔑 Demo Credentials
- **Admin**: `admin@demo.com` / `admin123`
- **Donor/NGO**: Use the registration forms to create live accounts.

## ✨ Features
- **Centralized NGO Discovery**: Search verified NGOs by city or donation category.
- **Direct Donation Requests**: Connect with NGOs via built-in forms.
- **Donor Dashboard**: Track all your donation history and status.
- **NGO Dashboard**: Manage incoming requests and update organization needs.
- **Admin Panel**: Review and approve new NGO registrations.
