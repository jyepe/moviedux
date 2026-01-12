# MOVIEDUX Project Context

## Project Overview

**moviedux** is a web application built with the modern Next.js 16 framework, utilizing the App Router architecture. It is designed to be a movie-related application (implied by the name). The project is set up with TypeScript for type safety and Tailwind CSS v4 for styling.

### Key Technologies
*   **Framework:** Next.js 16.1.1 (App Router)
*   **UI Library:** React 19.2.3
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS v4
*   **Fonts:** `next/font` (Geist Sans, Geist Mono)
*   **Linting:** ESLint

## Building and Running

The project uses `npm` for dependency management and script execution.

### Key Commands

*   **Development Server:**
    ```bash
    npm run dev
    ```
    Starts the application in development mode at `http://localhost:3000`.

*   **Production Build:**
    ```bash
    npm run build
    ```
    Compiles the application for production deployment.

*   **Start Production Server:**
    ```bash
    npm run start
    ```
    Runs the built application in production mode.

*   **Linting:**
    ```bash
    npm run lint
    ```
    Runs ESLint to check for code quality and style issues.

## Development Conventions

### File Structure & Architecture
*   **`app/` Directory:** Follows the Next.js App Router conventions.
    *   `layout.tsx`: Root layout definition (HTML/Body structure, fonts).
    *   `page.tsx`: The main landing page.
    *   `globals.css`: Global styles and Tailwind directives.
*   **`public/`:** Static assets like images and SVGs.
*   **Configuration:**
    *   `next.config.ts`: Next.js configuration.
    *   `tailwind.config.ts` (or via CSS variables in v4): Tailwind configuration.
    *   `tsconfig.json`: TypeScript configuration.

### Styling
*   **Tailwind CSS:** Utility-first CSS framework.
*   **Dark Mode:** The project comes pre-configured with support for dark mode (using `dark:` variants and media queries).

### Code Quality
*   **Strict Mode:** React strict mode is enabled.
*   **TypeScript:** Strong typing is encouraged throughout the application.
*   **ESLint:** Standard Next.js linting rules are applied.
