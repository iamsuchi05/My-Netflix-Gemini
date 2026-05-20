# Netflix-GPT Clone 🍿🎥

A premium, highly interactive Netflix clone powered by **React**, **Vite**, **Redux Toolkit**, **Firebase**, **Google Gemini AI**, and **TMDB API**, integrated with custom AI search suggestions.

This application delivers a cinema-like experience where users can sign in, browse live movie lists, perform intelligent AI-powered searches, click movie cards to instantly update the background movie trailer, and enjoy a fully responsive layout optimized for all device sizes (mobile, tablet, and desktop).

---

## 🌟 Key Features

1. **AI-Powered Gemini Movie Search 🤖 (State-of-the-Art)**
   - Fully integrated with the Google Generative AI SDK (`@google/generative-ai`) using the high-performance **`gemini-2.5-flash`** model.
   - Intelligent search capabilities that act as a personal movie recommendation concierge.
   - Translates open-ended semantic user prompts (e.g., *"funny retro 90s comedy"* or *"suspenseful space sci-fi"*) into specific curated movie titles.
   - Connects recommendations seamlessly to TMDB search queries to fetch and render movie posters instantly in carousels.

2. **Authentication (Firebase Auth)**
   - Secure and fully integrated Sign In / Sign Up flows.
   - User profile auto-redirection and session persistence via Redux state updates.

3. **Dynamic Background Trailer Playback 🎬**
   - Click on any movie card in the browse rows to instantly update the main hero background video trailer and text information (title and synopsis) with a smooth scroll-to-top transition.
   - Fallback system that defaults to the main trending movie upon initial launch.

4. **Complete Responsive Layout 📱💻**
   - Exquisitely tuned responsive design using curated, customized vanilla CSS media queries.
   - Flexible navigation bar (logo and profile actions) that collapses gracefully on smaller screens.
   - Fully optimized movie row grids, responsive trailer heights, and mobile-friendly overlays.
   - Custom-tailored GPT Search bar layout that auto-adapts without design breakages on any mobile viewport.

5. **Multi-Category Movie Feeds**
   - Populated dynamically with high-resolution posters fetched directly from TMDB.
   - Scrollable carousels under lists: *Now Playing*, *Top Rated*, *Popular*, *Upcoming*, and specialized genres.

---

## 🛠️ Architecture & Technology Stack

- **Frontend Core**: React 18 & Vite (For ultra-fast Hot Module Replacement)
- **Styling**: Premium Vanilla CSS System (Vibrant colors, dark backdrop theme, dynamic micro-animations)
- **State Management**: Redux Toolkit (Slices for user sessions, TMDB movie feeds, trailer configurations, and GPT views)
- **AI Integration**: Google Generative AI SDK (`@google/generative-ai`, model: `gemini-2.5-flash`)
- **Database & Auth**: Firebase v10 SDK
- **Data Source**: TMDB API (The Movie Database)

---

## 📁 Repository Overview

```bash
netflix-project/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images and local SVGs
│   ├── components/         # React presentation & layout components
│   │   ├── Browse.jsx              # Core logged-in landing interface
│   │   ├── Header.jsx              # Navigation logo, language toggle & profile actions
│   │   ├── Login.jsx               # Authentication login/registration forms
│   │   ├── MainContainer.jsx       # Hero video display & movie summary
│   │   ├── VideoBackground.jsx    # Embedded YouTube player for the dynamic trailer
│   │   ├── VideoTitle.jsx         # Movie title and synopsis overlay
│   │   ├── SecondaryContainer.jsx  # Lists of movie grids (Now Playing, Top Rated...)
│   │   ├── MovieList.jsx           # Row containers for carousel cards
│   │   └── MovieCard.jsx           # Individual movie tiles with click-to-play trigger
│   ├── hooks/              # Custom React hooks (Data fetching & listeners)
│   │   ├── useMovieTrailer.js      # Fetches specific TMDB video trailers dynamically
│   │   ├── useNowPlayingMovies.jsx # Fetches Now Playing collection
│   │   ├── usePopularMovies.js     # Fetches Popular collections
│   │   └── useTopRated/Upcoming    # Fetches other key categories
│   ├── utils/              # State slices and helper files
│   │   ├── appStore.js             # Redux central store config
│   │   ├── movieSlice.js           # Slice managing lists & activeMovie state
│   │   ├── gptSlice.js             # Handles GPT search triggers
│   │   ├── firebase.js             # Initializes Firebase client instance
│   │   ├── openAi.js               # Initializes Gemini Generative AI client configuration
│   │   └── constants.js            # Hardcoded API keys, URLs, and static image assets
│   ├── App.jsx             # Root layout router
│   ├── main.jsx            # Entry point mount
│   └── index.css           # Global custom stylesheet & responsive breakpoints
├── package.json            # Scripts & project dependencies
└── vite.config.js          # Vite build config
```

---

## 🔧 Added Functionalities & Changes Log

### 1. Google Gemini AI Search Integration 🤖
- **Generative AI Configuration (`src/utils/openAi.js`)**:
  - Leverages `@google/generative-ai` package to initialize the Google Generative AI class client with a secure API key variable `GEMINI_AI_KEY`.
- **Search Logic (`src/components/GptSearchBar.jsx`)**:
  - Implemented the highly efficient model **`gemini-2.5-flash`** for instant query responses.
  - Setup semantic prompt engineering: *"Act as a Movie Recommendation system and suggest some movies for the query: [User Text]. Only give me names of 5 movies, comma separated..."*
  - Extracted results using `response.text()` and parsed them into a clean array using `split(",")`.
  - Created a concurrent asynchronous promise fetch array mapping each movie recommendation to the TMDB API search endpoint: `const promiseArray = movies.map((movie) => searchMovieTMDB(movie))`.
  - Resolved all TMDB searches in parallel via `Promise.all(promiseArray)` to guarantee near-instant loading times.
  - Dispatched retrieved movies and corresponding poster information to the Redux store (`addGptMovieResults`) to render recommendation carousels dynamically under the search bar.

### 2. Click-to-Play Dynamic Video Trailer
- **Redux Slice Addition (`src/utils/movieSlice.js`)**:
  - Added an `activeMovie` parameter to `initialState`.
  - Added a `setActiveMovie` reducer action to dispatch the clicked movie state to the central store.
- **Hook Modification (`src/hooks/useMovieTrailer.js`)**:
  - Included `movieId` inside the dependency array of the `useEffect` trigger inside `useMovieTrailer`, allowing the application to re-fetch the correct video key whenever a new movie is selected.
- **Container Refactoring (`src/components/MainContainer.jsx`)**:
  - Configured `MainContainer` to dynamically fetch `activeMovie` from the Redux store.
  - Setup a robust fallback mechanism: `const mainMovie = activeMovie || movies[0]`. This ensures the first trending movie plays automatically on page load, and updates immediately when any card is clicked.
- **Card Interactive Trigger (`src/components/MovieCard.jsx`)**:
  - Wrapped `MovieCard` in a clickable handler that dispatches the clicked movie object into `setActiveMovie` in Redux.
  - Added an automated window scroll-to-top execution with a `smooth` behavior, instantly pulling the view to the top where the background video begins playing.
  - Added premium `cursor-pointer` utility styling to the images so users intuitively know they are clickable.

### 3. Fully Responsive Styling & Media Breakpoints (`src/index.css`)
- Added comprehensive responsive media rules at the bottom of `src/index.css`:
  - **`@media (max-width: 1024px)`**: Scales down the hero header padding and adjusts the movie row container's negative top margin to avoid overlaps.
  - **`@media (max-width: 768px)`**:
    - Reduces font sizes (hero titles to `22px` and synopses with a clean 3-line truncation) and stacks elements compactly.
    - Centers and scales down action buttons (Play, More Info).
    - Decreases movie card widths to `130px` to keep row items visible.
    - Redesigns the Sign In/Sign Up forms from a static `500px` width to a fluid percentage-based system.
    - Restructures the GPT search box layout by stacking inputs and buttons vertically.
    - Sets profile image to `35px` for a comfortable medium ratio.
  - **`@media (max-width: 480px)`**:
    - Converts `.logo-container` to a column layout to cleanly space user actions.
    - Sets the main trailer frame size to `70vh` height for a beautiful mobile theatrical view.
    - Limits movie title to `18px` and clips synopsis text using `-webkit-line-clamp: 3` to save vertical space.
    - Profile image set to `32px` for comfortable readability.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your local machine.

### Installation

1. Clone the project repository and open it.
2. Install the standard dependencies:
   ```bash
   npm install
   ```

3. Configure your API keys in `src/utils/constants.js`:
   - Fill in your `GEMINI_AI_KEY` with your official Google AI Studio key.
   - Configure TMDB `API_OPTIONS` authorization headers.

4. Run the hot-reloading development server locally:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser and enjoy the ultimate AI movie search experience! 🍿
