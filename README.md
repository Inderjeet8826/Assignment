# Premium Store Landing Page (Figma Recreation)

A clean, responsive React landing page built with Vite and vanilla CSS. It recreates three design layouts from the Figma mockups and populates them using product data fetched dynamically from a retail API.

## API Reference
This project utilizes the **Fake Store API** to retrieve catalog products:
* URL: `https://fakestoreapi.com/products`

## Development Approach
The approach recreates three key layouts from the design frames using vanilla CSS, utilizing React states and lifecycle hooks to dynamically populate the content with fetched product data. Standard layout strategies (CSS Grid and Flexbox) were used to maintain clean alignments while keeping the codebase minimal, readable, and free of external visual frameworks.

## Setup Instructions


### Installation
1. Install the project dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the printed address (default is `http://localhost:5173`).

### Production Build
To compile the application into static files for production deployment:
```bash
npm run build
```
The output files will be built in the `dist` directory.
