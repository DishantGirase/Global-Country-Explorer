Global Country Explorer
A sleek, responsive web application that allows users to explore data about countries around the world. Built entirely with vanilla HTML, CSS, and JavaScript, the application fetches real-time country metrics—including flags, populations, regions, and capitals—directly from the REST Countries API.

🚀 Features
Real-time Data Fetching: Integrates with the restcountries.com API to pull accurate, current data.

Smart Search: Filter countries dynamically by typing their common names and pressing Enter.

Regional Filters: Categorize and drill down into country datasets using a continent dropdown selector.

Fully Responsive Grid Layout: Uses CSS Grid (auto-fill) to automatically adapt card layouts cleanly across mobile, tablet, and desktop viewports.

Polished UX: High-quality visual cues like smooth elevation hover transitions on cards, skeleton-like image bounding boxes, and explicit error/loading states.

🛠️ Tech Stack
Structure: HTML5

Styling: CSS3 (Flexbox, CSS Grid, Custom font integration via Google Fonts)

Icons: Google Material Symbols (Outlined)

Functionality: Vanilla JavaScript (ES6+, Async/Await Fetch API)

Data Source: REST Countries API

📦 Project Structure
Plaintext
├── index.html # Main application structure
├── index.css # Layout styles and custom transitions
└── index.js # API handling, filtering mechanisms, and DOM rendering
⚙️ Getting Started
Follow these steps to run the project locally:

Clone or Download the Repository:
Save the project files (index.html, index.css, index.js) together in a single folder on your local computer.

Open the Project:
Double-click the index.html file to open it instantly in any modern web browser.
(Alternatively, use an extension like Live Server in VS Code for automated hot-reloading).

Explore:

Look through the generated country cards.

Filter by region using the dropdown menu.

Type a country name into the search bar and press Enter to search.

🔍 Code Insights

1. Layout Flexibility
   The card grid utilizes CSS grid properties to achieve effortless responsiveness without relying on heavy frontend frameworks:

CSS
grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));

2. Defensive UI Rendering
   Capital cities are safely rendered by evaluating array presence, preventing application crashes on countries that lack an officially designated capital city:

JavaScript
const capitalCity = country.capital && country.capital.length > 0 ? country.capital[0] : "N/A";
