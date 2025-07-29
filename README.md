[![Nazaakat Screenshot](https://github.com/mohammadoftadeh/repo-assets/blob/main/nazaakat-cover.png?raw=true)](https://next-ecommerce-nazaakat.vercel.app/)

# Nazaakat

Nazaakat is a catalogue website for a jewellery brand that creates beautiful jewellery pieces out of resin. Founded by **Anuja**, this brand showcases unique handcrafted resin jewellery designs through a modern, responsive e-commerce platform. The website is developed by **ERROR503 Team** and utilizes **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, **Redux**, **Framer Motion**, and **ShadCN UI** to deliver a modern, scalable, and optimized solution.

## Table of Contents

- [Nazaakat](#nazaakat)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Demo](#demo)
  - [Features](#features)
  - [Technologies](#technologies)
  - [Installation](#installation)
  - [Usage](#usage)
  - [Project Structure](#project-structure)
  - [Contributing](#contributing)
  - [Issues](#issues)
  - [License](#license)
  - [Contact](#contact)

## Overview

Nazaakat bridges the gap between traditional jewellery retail and modern e-commerce by providing a beautiful catalogue platform for resin jewellery. The project follows best practices for **SEO**, **performance optimization**, and **accessibility**, making it a perfect showcase for Anuja's unique resin jewellery creations while providing customers with an excellent shopping experience.

## Demo

Check out the live demo: [Nazaakat Demo](https://next-ecommerce-nazaakat.vercel.app/)

<!-- [![Nazaakat Screenshot](https://github.com/mohammadoftadeh/repo-assets/blob/main/nazaakat-cover.png?raw=true)](https://next-ecommerce-nazaakat.vercel.app/) -->

## Features

- **Next.js 14**: Server-side rendering (SSR), Static Site Generation (SSG), optimized routing, and API integrations.
- **TypeScript**: Strongly typed code for better error detection and maintainability.
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development.
- **Redux**: State management for managing the shopping cart and other global states.
- **Framer Motion**: Smooth animations and transitions for an enhanced user experience.
- **ShadCN UI**: Beautifully styled, accessible, and customizable UI components.
- **Fully Responsive**: Mobile-first design ensuring the layout adapts across devices.
- **Performance Optimized**: Best practices followed for fast loading and interaction.
- **Accessible**: Built with accessibility standards to provide an inclusive experience.

## Technologies

- **Next.js 14** - A popular React framework with built-in SSR and optimization.
- **TypeScript** - A superset of JavaScript for strong typing and code consistency.
- **Tailwind CSS** - A utility-first CSS framework for fast, responsive design.
- **Redux** - A state management library used for the shopping cart and global app state.
- **Framer Motion** - A library for animations and interactions in React.
- **ShadCN UI** - A collection of beautiful, accessible, and customizable UI components.
- **Figma** - The design tool used as the source of the project’s layout. The [Figma file](https://www.figma.com/community/file/1273571982885059508/e-commerce-website-template-freebie) designed by [Hamza Naeem](https://www.figma.com/@hamzauix)

## Installation

To get started with Nazaakat jewellery catalogue locally, follow these steps:

1. **Clone the repository:**

   ```bash
   git clone https://github.com/mohammadoftadeh/next-ecommerce-nazaakat.git
   cd next-ecommerce-nazaakat
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

   ```bash
   yarn install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   ```bash
   yarn dev
   ```

4. **Open in your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the app.

## Usage

- To explore or modify the code, navigate through the `components`, `features`, and `app` directories.
- The shopping cart logic is managed using **Redux**. You can find the store configuration and cart actions in the `src/lib/features` directory.
- **ShadCN UI** components are used across the app. They can be customized in the `src/components/ui` directory.
- The catalogue showcases Anuja's resin jewellery collection with detailed product pages and smooth shopping experience.
- You can easily modify and extend the project to add more jewellery categories or enhance the shopping experience.

## Project Structure

```bash
Nazaakat/
│
├── public/                # Static assets
├── src/
│   ├── app/               # Next.js App Router
│   ├── components/        # Reusable components (including ShadCN UI components)
│   └── lib/
│       ├── features/      # The Redux logics for features (e.g., shopping cart)
│       ├── hooks/         # Custom React hooks
│       ├── store.ts       # Redux store
│       ├── utils.ts       # Utility functions
│   ├── styles/            # Tailwind CSS styles (global, utilities and fonts)
│   ├── types/             # TypeScript types
│
├── components.json         # ShadCN UI configuration
├── next.config.mjs         # Next.js configuration
├── package.json            # Node.js dependencies and scripts
├── postcss.config.mjs      # Post CSS configuration
└── README.md               # Project documentation
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
```

## Contributing

This project is developed by **ERROR503 Team** for Anuja's resin jewellery brand. For any technical inquiries or collaboration opportunities, please contact the development team.



## Issues

For any technical issues or feature requests related to the website, please contact the ERROR503 Team. For jewellery-related inquiries, please contact Anuja directly.

## License

This project is licensed under the MIT License - see the [LICENSE](https://opensource.org/licenses/MIT) file for details.

## Contact

**Jewellery Brand Owner:**
- **Name**: Anuja
- **Brand**: Nazaakat - Resin Jewellery

**Development Team:**
- **Team**: ERROR503 Team
- **Project**: Nazaakat Jewellery Catalogue Website
