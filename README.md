# CookFit'nFlex - AI-Powered Meal Planning & Nutrition Tracking

A modern web application for personalized meal planning, recipe discovery, pantry management, and nutrition tracking.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 20.12+ recommended)
- **npm** or **yarn** package manager
- **Supabase account** (optional, for database features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd cookfit-flex-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (Optional)
   
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
   ```
   
   > **Note**: The app will work without Supabase credentials, but database features will be disabled.

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:8080`

5. **Build for production**
   ```bash
   npm run build
   ```

   The production build will be in the `dist` folder.

## 📋 Available Scripts

- `npm run dev` - Start development server (port 8080)
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🛠️ Technologies Used

- **Vite** - Build tool and dev server
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **React Router** - Routing
- **Supabase** - Backend and database
- **React Query** - Data fetching and caching
- **Lucide React** - Icons

## 📁 Project Structure

```
cookfit-flex-ai/
├── src/
│   ├── components/     # React components
│   │   ├── ui/        # shadcn/ui components
│   │   └── Navbar.tsx # Navigation component
│   ├── pages/         # Page components
│   │   ├── Home.tsx
│   │   ├── Recipes.tsx
│   │   ├── Dashboard.tsx
│   │   └── ...
│   ├── integrations/  # External integrations
│   │   └── supabase/  # Supabase client and types
│   ├── lib/           # Utility functions
│   └── hooks/         # Custom React hooks
├── public/            # Static assets
└── supabase/          # Supabase migrations
```

## 🔧 Troubleshooting

### Port already in use
If port 8080 is already in use, edit `vite.config.ts` and change the port number.

### Build errors
- Make sure all dependencies are installed: `npm install`
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`

### TypeScript errors
- Ensure `@types/node` is installed
- Check that all imports are correct

## 📝 Features

- 🍳 **Recipe Discovery** - Browse and search recipes
- 📅 **Meal Planning** - Plan your weekly meals
- 🥘 **Pantry Management** - Track ingredients and expiration dates
- 📊 **Nutrition Dashboard** - Track calories and macros
- 🛒 **Grocery Lists** - Auto-generated shopping lists
- 🏆 **Gamification** - Earn badges and track progress

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/91b00bda-0835-401a-adfd-064be1b16d61) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
