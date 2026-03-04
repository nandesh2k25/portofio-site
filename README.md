## Pete McPherson — Portfolio

A clean, minimal, conversion-focused personal site for Pete McPherson built with Next.js (App Router) and Tailwind CSS.

### Tech Stack

- **Framework**: Next.js (App Router, static pages)
- **Styling**: Tailwind CSS
- **Language**: JavaScript (no TypeScript)
- **Deployment**: Vercel

### Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

   Then open `http://localhost:3000` in your browser.

3. **Create a production build**

   ```bash
   npm run build
   npm start
   ```

### Deploying to Vercel

1. Install the Vercel CLI if you have not already:

   ```bash
   npm install -g vercel
   ```

2. From the project root, run:

   ```bash
   vercel
   ```

   Follow the prompts to create a new project and link it to your Vercel account.

3. For subsequent deployments, you can run:

   ```bash
   vercel --prod
   ```

The default settings (Next.js app, root directory, `npm run build`) are compatible with the free Vercel plan.

