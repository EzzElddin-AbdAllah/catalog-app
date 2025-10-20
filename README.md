# 🛍️ Catalog App

A modern React application for browsing, searching, and managing a catalog of items with advanced filtering, sorting, and favorites functionality. Built with React 19, TypeScript, and Tailwind CSS, this application demonstrates sophisticated frontend development practices with comprehensive features including drag-and-drop reordering, debounced search, and client-side pagination.

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Features](#-features)
  - [Core Functionality](#core-functionality)
  - [Bonus Features](#bonus-features)
- [Assumptions](#-assumptions)
- [Implementation Status](#-implementation-status)
  - [Completed](#completed)
  - [Not Implemented](#not-implemented)
- [Available Scripts](#-available-scripts)

---

## 🚀 Tech Stack

- **React** 19.1.1 with TypeScript
- **Vite** 7.1.7 for build tooling and development server
- **Tailwind CSS** 4.1.14 for styling
- **Jest** 30.2.0 with React Testing Library for testing
- **@dnd-kit** for drag & drop functionality
- **ESLint** for code linting and quality

---

## 🏁 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/EzzElddin-AbdAllah/catalog-app.git
   ```

2. Navigate to the project directory

   ```bash
   cd catalog-app
   ```

3. Install dependencies

   ```bash
   npm install
   ```

4. Start the development server

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser

   Or build and preview:

   ```bash
   npm run build
   npm run preview
   ```

   Open [http://localhost:4173](http://localhost:4173) in your browser

---

## ✨ Features

### Core Functionality

- 📋 **Item Catalog**: Browse items with name, category, price, and rating
- 🔍 **Searching**: Case-insensitive search with partial matching
- 🏷️ **Category Filtering**: Filter by category with "All" option
- 📊 **Sorting**: Sort by price and rating (ascending/descending)
- ⭐ **Favorites**: Mark items as favorites with localStorage persistence
- 👁️ **Favorites View**: Toggle to show only favorite items
- 📄 **Pagination**: Client-side pagination with 8 items per page
- 🌙 **Dark Theme**: Modern dark UI with smooth animations
- ⚡ **Loading States**: Shimmer skeleton effects during data loading
- 📱 **Responsive Design**: Mobile-first responsive layout

### Bonus Features

- ⚡ **Debounced Search**: Configurable search delays (300ms) for performance optimization
- 🎯 **Drag & Drop**: Intuitive drag-and-drop reordering with @dnd-kit
- ⚙️ **Settings Modal**: Configurable delays and preferences with localStorage persistence
- 🧪 **Unit Tests**: Comprehensive test coverage for critical hooks (useSearch, useFavorites, useSort)
- 🎨 **Enhanced UX**: Smooth animations, hover effects, and professional styling

---

## 📝 Assumptions

- **Unicode Stars**: Using Unicode stars (★/☆) for favorites - no external icon library required
- **Data Persistence**: localStorage for favorites and settings persistence
- **Mock Data**: Simulated API calls with loading delays (1-3 seconds)
- **Design Approach**: Mobile-first responsive design with Tailwind CSS
- **Accessibility**: Basic accessibility implementation (ARIA labels, keyboard navigation)

---

## 📊 Implementation Status

### Completed

✅ **All Core Requirements**:

- Item listing with name, category, price, rating, and favorite toggle
- Case-insensitive search with partial matching
- Category filtering with "All" option
- Price and rating sorting (ascending/descending)
- Favorites system with localStorage persistence
- "Show favorites only" toggle functionality
- Loading states with shimmer effects
- Empty states for no results
- Basic accessibility features

✅ **Bonus Features**:

- Debounced search with configurable delays
- Client-side pagination (8 items per page)
- Drag & drop reordering functionality
- Settings modal with preferences
- Comprehensive unit testing
- Modern dark theme with animations
- Enhanced loading states
- Professional UI/UX design

### Not Implemented

🔄 **App.tsx Refactoring**: The main App component could be split into smaller, more focused components for better maintainability.

---

## 🛠️ Available Scripts

- `npm run dev` - Start development server on [http://localhost:5173](http://localhost:5173)
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally on [http://localhost:4173](http://localhost:4173)
- `npm run lint` - Run ESLint for code quality checks
- `npm test` - Run unit tests with Jest and React Testing Library

---
