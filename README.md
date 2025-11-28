# Movie Site Project

Welcome to the Movie Site project! This is a React application designed to provide users with an engaging platform to explore movies. The project features a stylish black and red color scheme, ensuring a modern and visually appealing user experience.

## Project Structure

The project is organized as follows:

```
movie-site
├── src
│   ├── main.tsx          # Entry point of the application
│   ├── App.tsx           # Main App component with routing
│   ├── index.css         # Global CSS styles
│   ├── components         # Reusable components
│   │   ├── Navbar.tsx    # Navigation bar
│   │   ├── Footer.tsx     # Footer component
│   │   ├── MovieCard.tsx  # Displays individual movie information
│   │   ├── MovieGrid.tsx  # Grid layout for movies
│   │   ├── SearchBar.tsx  # Search functionality
│   │   └── Modal.tsx      # Modal for movie details
│   ├── pages              # Page components
│   │   ├── Home.tsx      # Landing page
│   │   ├── Movies.tsx    # List of movies
│   │   ├── MovieDetails.tsx # Detailed view of a movie
│   │   └── About.tsx     # About page
│   ├── hooks              # Custom hooks
│   │   └── useMovies.ts   # Hook for fetching movie data
│   ├── services           # API services
│   │   └── api.ts        # Functions for API calls
│   ├── styles             # CSS styles
│   │   ├── theme.css      # Theme-specific styles
│   │   └── variables.css   # CSS variables
│   ├── types              # TypeScript types
│   │   └── index.ts      # Type definitions
│   └── utils              # Utility functions
│       └── format.ts     # Data formatting functions
├── public
│   └── index.html        # Main HTML template
├── package.json          # NPM configuration
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
├── tailwind.config.cjs   # Tailwind CSS configuration
├── postcss.config.cjs    # PostCSS configuration
└── README.md             # Project documentation
```

## Getting Started

To get started with the Movie Site project, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd movie-site
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000` to view the application.

## Features

- Browse a collection of movies with detailed information.
- Search for movies using the search bar.
- Responsive design that works on various devices.
- Stylish black and red color scheme for a modern look.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.