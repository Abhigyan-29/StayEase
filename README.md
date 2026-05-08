# StayEase - PG & Hostel Management Platform

A complete MERN stack application for managing PGs and hostels.

## Features
- **Role-based Access**: Tenant and Admin roles.
- **Room Management**: Search, filter, and view room details.
- **Booking System**: Check availability and book rooms.
- **Payments**: Razorpay integration for rent payments.
- **Complaints & Notices**: Real-time management and resolution.
- **Dashboards**: Dedicated overview for tenants and analytics for admins.
- **Modern UI**: Built with React, Tailwind CSS, and Framer Motion.

## Project Structure
- `/client`: React + Vite frontend application.
- `/server`: Node.js + Express backend application.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas URI

### Backend Setup
1. Navigate to the `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and fill in your credentials.
4. Start the server: `npm run server` (starts on port 5000 with nodemon)

### Frontend Setup
1. Navigate to the `client` directory: `cd client`
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env`.
4. Start the development server: `npm run dev`

## Technologies Used
- MongoDB, Express.js, React.js, Node.js
- Tailwind CSS, Framer Motion, Lucide Icons
- Socket.io, Razorpay, JWT, bcrypt
