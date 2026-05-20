# Pixel-Perfect React Dashboard Assignment

A high-fidelity, responsive implementation of the design assignment using React JS and Tailwind CSS.

## Live Demo
- **Hosted App:** [Pending Vercel Deployment]

## Tech Stack
- Vite
- React JS
- Tailwind CSS
- Lucide React
- Framer Motion
- Recharts
- React Router DOM

## Folder Structure

```
figma-assignment/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── dashboard/
│   │   │   ├── AnalyticsCard.jsx
│   │   │   ├── DataTable.jsx
│   │   │   └── Tabs.jsx
│   │   └── layout/
│   │       ├── Header.jsx
│   │       ├── LayoutWrapper.jsx
│   │       └── Sidebar.jsx
│   ├── pages/
│   │   ├── DashboardOverview.jsx
│   │   └── PlaceholderPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## How to Run Locally

```bash
git clone <repository-url>
cd figma-assignment
npm install
npm run dev
npm run build
```

## Features
- **Responsive Layout:** Works flawlessly across Mobile (320px+), Tablet (768px+), and Desktop (1024px+).
- **Interactive Sidebar:** Collapsible navigation menu with a mobile hamburger toggle.
- **Dynamic Data Table:** Sortable and searchable customer transaction table.
- **Advanced Charts:** Integrated Recharts to display Line, Bar, Pie, and Area graphs.
- **Dark Mode:** Fully supported dark theme toggle integrated seamlessly with Tailwind.
- **Dropdowns & Modals:** Fully functional user profile, notifications, and reporting dialogs.
- **Smooth Animations:** Framer Motion implemented for polished hover effects and page transitions.

## Assignment Requirements
- Pixel-perfect conversion matching Figma design tokens.
- Reusable React components built structurally.
- Clean and modern routing setup avoiding any broken links.
- Maintainable and clean folder structure.

## Deployment
This project is configured and ready for automatic deployment via Vercel or Netlify. Simply import the repository and set the framework preset to Vite.

## Author
NovaPanel Dashboard Developer
