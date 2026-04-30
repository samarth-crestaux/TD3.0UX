# Topic Discovery Web Application

A modern web application for topic management built with Next.js, Mantine, and Tabler Icons, based on Figma designs.

## 🚀 Features

- **Modern UI**: Built with Mantine v7 component library
- **Icon Library**: Tabler Icons for consistent iconography
- **Responsive Design**: Fully responsive layout matching Figma specifications
- **Type-Safe**: Written in TypeScript for better developer experience
- **Fast Refresh**: Next.js with Turbopack for instant updates

## 📦 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: Mantine v7
- **Icons**: Tabler Icons
- **Language**: TypeScript
- **Styling**: Mantine CSS-in-JS + Tailwind CSS

## 🎨 Design Files

The application is based on the following Figma designs:

1. **Main UI**: [TD-3.0 Design](https://www.figma.com/design/YbizvhqbRHUI24dR4CXYDT/TD-3.0?node-id=0-1)
2. **Design System**: [Design System Components](https://www.figma.com/design/SxXFisCTu8K4RVyrVRUMdx/Design-System?node-id=15346-21358)
3. **Icon Library**: [Tabler Icons - Cresta Fork](https://www.figma.com/design/Qyl1FBzdcHfvuwRsmZPNuw/Tabler-Icons--Cresta-Fork-)

## 🛠️ Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Mantine provider
│   ├── page.tsx            # Main topics page
│   └── globals.css         # Global styles
└── components/
    ├── Navigation.tsx      # Sidebar navigation
    ├── Header.tsx          # Page header with tabs
    └── EmptyState.tsx      # Empty state illustration
```

## 🎯 Components

### Navigation
- Fixed sidebar with app navigation
- Icon-based menu items using Tabler Icons
- Logo and user actions

### Header
- Page title and user profile dropdown
- Tab navigation (Topics, Questions & Answers, Automations)
- Responsive design

### Empty State
- Custom SVG illustration
- Informative messaging
- Encourages user action

### Topics Page
- Search functionality
- "New Topic discovery" action button
- Data table area (currently showing empty state)

## 🎨 Design System

The application uses a consistent design system matching the Figma specifications:

### Colors
- Primary: `#304ffe`, `#205ae3`
- Gray Scale: `#f8f9fa`, `#dee2e6`, `#ced4da`, `#495057`, `#212121`
- Navigation: `#001529`, `#06213f`

### Typography
- Font Family: Inter
- Sizes: 14px (body), 16px (tabs), 24px (headings)
- Weights: 400 (regular), 500 (medium), 550 (semi-bold), 600 (bold)

### Spacing
- Base unit: 8px
- Common gaps: 8px, 12px, 16px, 20px, 40px

## 🔧 Configuration

### Mantine Theme
The Mantine theme is configured in `src/app/layout.tsx` with custom colors and typography settings.

### TypeScript
TypeScript is configured with strict mode for type safety. See `tsconfig.json` for details.

## 📝 Development Notes

- The application uses the Next.js App Router (not Pages Router)
- All components are client components (`'use client'` directive)
- Mantine v7 is used with the new styling approach
- Icons are from `@tabler/icons-react` package

## 🚧 Future Enhancements

- [ ] Add topic creation flow
- [ ] Implement data table with actual data
- [ ] Add filtering and sorting functionality
- [ ] Implement search functionality
- [ ] Add automation workflows
- [ ] Create questions & answers section
- [ ] Add user authentication
- [ ] Implement API integration

## 📄 License

This project is part of the Topic Discovery 3.0 initiative.

---

Built with ❤️ using Next.js and Mantine
