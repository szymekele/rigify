# Rigify

Rigify is a web application built with React for assembling custom PC configurations, filtering hardware components, validating compatibility, and comparing prices across selected parts.

**Live Application:** [https://tryrigify.vercel.app](https://tryrigify.vercel.app)

## Table of Contents

- [Overview](#overview)
- [Development Approach](#development-approach)
- [Live Deployment](#live-deployment)
- [Architecture and Modules](#architecture-and-modules)
- [Core Functionality](#core-functionality)
- [Tech Stack and Tooling](#tech-stack-and-tooling)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Deployment](#deployment)
- [Repository Maintenance](#repository-maintenance)

## Overview

Rigify provides an interactive browser-based workflow for planning and reviewing computer builds. Users can browse hardware selections, narrow down options with filtering controls, inspect detailed component data, compare configuration sections, and review a consolidated build summary before finalizing a setup.

The application is structured around modular UI views and component bundles that separate hardware discovery, side-by-side comparison, modal inspection, and build-level aggregation.

## Development Approach

Rigify was built using a **vibe coding** workflow—iteratively designing, generating, and refining the codebase through AI-assisted prompting, rapid prototyping, and conversational iteration rather than traditional manual line-by-line authoring.

- **Rapid Iteration**: UI components, filtering logic, compatibility checks, and styling were prototyped and adjusted through fast prompt-driven feedback loops.
- **Human-in-the-Loop Verification**: Architecture decisions, feature scope, repository organization, and deployment pipelines were guided, tested, and verified manually across local builds and production previews.

## Live Deployment

The production instance of Rigify is hosted on Vercel and accessible at:

- **Production URL:** `https://tryrigify.vercel.app`
- **Source Repository:** `https://github.com/szymekele/rigify`

## Architecture and Modules

Based on the project structure and compiled application bundles, the interface is organized around several functional areas:

- **Filter Controls (`FilterBar`)**: Provides interactive filtering to narrow down hardware components by relevant attributes and constraints.
- **Component Listing (`PartList`)**: Displays selectable hardware items in a structured list for browsing and configuration assembly.
- **Comparison Views (`CompareSections`)**: Enables side-by-side evaluation across configuration sections or component choices.
- **Detail Inspection (`PartModal`)**: Presents focused details for individual hardware entries inside a modal dialog without leaving the main configuration flow.
- **Build Summary (`BuildSummary`)**: Aggregates the selected components and overall configuration state into a summary view.

## Core Functionality

- **Hardware Filtering**: Filter available parts dynamically to isolate components matching specific build requirements.
- **Compatibility Verification**: Validate component relationships and configuration constraints to catch mismatches early in the planning process.
- **Price Comparison**: Compare pricing across hardware options and build configurations to evaluate cost trade-offs.
- **Configuration Review**: Inspect individual component specifications in modals and review the complete build in a dedicated summary view.

## Tech Stack and Tooling

- **Frontend Framework**: React (`react`, `react-dom`)
- **Build and Bundling**: Vite with Rolldown bundling pipeline (`vite`, `rolldown`)
- **Static Analysis and Linting**: Oxlint configured via `.oxlintrc.json`
- **Styles and Visual Assets**: Bundled stylesheet output alongside `bootstrap-icons`, `icons.svg`, `favicon.svg`, and `logo.png`
- **Hosting and CI/CD**: Vercel (`https://tryrigify.vercel.app`) connected to GitHub (`https://github.com/szymekele/rigify`)

## Repository Structure

```text
rigify/
├── .git/
├── .gitignore
├── .oxlintrc.json
├── index.html
├── dist/
│   ├── index.html
│   ├── favicon.svg
│   ├── icons.svg
│   ├── logo.png
│   └── assets/
│       ├── index-*.js
│       ├── index-*.css
│       ├── BuildSummary-*.js
│       ├── CompareSections-*.js
│       ├── FilterBar-*.js
│       ├── PartList-*.js
│       ├── PartModal-*.js
│       └── bootstrap-icons-*.woff*
└── node_modules/
```

## Getting Started

### Prerequisites

Before setting up the project locally, make sure you have the following installed:

- **Node.js** (LTS version recommended) and **npm**
- **Git** for cloning and managing changes against the repository

### Installation

1. Clone the repository from GitHub:

```bash
git clone https://github.com/szymekele/rigify.git
cd rigify
```

2. Install project dependencies:

```bash
npm install
```

3. Start the local development server:

```bash
npm run dev
```

## Development Workflow

### Running Local Development

Start the Vite development server to preview changes with hot module replacement:

```bash
npm run dev
```

### Building for Production

Compile and bundle the application into the `dist/` directory:

```bash
npm run build
```

To preview the production build locally if configured in `package.json`:

```bash
npm run preview
```

### Code Linting

Run Oxlint against the codebase using the repository configuration in `.oxlintrc.json`:

```bash
npx oxlint
```

## Deployment

Rigify uses continuous deployment via Vercel linked to the `main` branch of the GitHub repository:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Production Domain:** `https://tryrigify.vercel.app`

Every push to `main` triggers an automated production build and updates `https://tryrigify.vercel.app`. Feature branches and pull requests generate isolated preview deployments before merging.

## Repository Maintenance

- **Ignored Artifacts**: Keep generated build outputs (`dist/`), dependency directories (`node_modules/`), and environment files (`.env`, `.env.local`) listed in `.gitignore` so local build artifacts do not clutter version control.
- **Dependency Consistency**: Update `package.json` and the lockfile together whenever dependencies are added, removed, or upgraded, and verify both linting and production builds before pushing changes.
- **Branching and Commits**: Work on focused branches or clear, descriptive commits so changes to filtering, compatibility logic, price comparison, and UI components remain easy to audit.
