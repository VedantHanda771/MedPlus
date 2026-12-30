![MedPlus](screenshot.png)

# MedPlus

A web app built to connect patients and doctors.

## Features

- Doctor discovery through the “Find a Doctor” entry point.
- Patient and doctor connection.
- Appointment booking.
- Access to medical records.

## Tech Stack

| Technology / Library | Purpose |
| --- | --- |
| React 19 | UI library |
| TypeScript 5.7 | Type-safe JavaScript |
| Vite 6 | Development server and build tool |
| React Router DOM | Client-side routing |
| Firebase | Backend services |
| Axios | HTTP requests |
| Material UI, Emotion | UI components and styling |
| Bootstrap, Bootstrap Icons | Styling and icons |
| Lucide React | Icons |
| Three.js, React Three Fiber, Drei, Spline | 3D graphics |
| Framer Motion | Animations |
| RSuite | UI components |

## Prerequisites

- Node.js and npm installed.
- TODO: Confirm the supported Node.js version for this project.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Open the project directory:
   ```bash
   cd medplus
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. TODO: Add the required environment variables (see below).
5. Start the development server:
   ```bash
   npm run dev
   ```

<!-- ## Environment Variables

TODO: Add the environment variable names used by the project. Do not commit secret values. -->

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Runs the TypeScript build checks and creates the production build. |
| `npm run lint` | Runs ESLint. |
| `npm run preview` | Previews the production build locally. |

## Deploy to Vercel

1. Push the project to a Git repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Select **Vite** as the framework preset if it is not detected automatically.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Add the environment variable names and values required by your project in Vercel's project settings.
7. Deploy.

TODO: Confirm any project-specific Vercel settings or backend configuration.

