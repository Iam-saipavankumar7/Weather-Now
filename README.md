# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Weather Report App

A simple and responsive **React weather application** built on Vite that fetches real-time weather data using the **Open-Meteo API**. Users can search for a city, and the app displays the current temperature, wind speed, and an appropriate weather icon.

---

##  Features
-  Search weather by city name
-  Automatic geocoding for latitude & longitude
-  Weather icons based on weather condition codes
-  Displays:
  - Temperature (°C)
  - Wind speed (km/hr)
-  Responsive UI with **Tailwind CSS**
-  Error handling for invalid cities
-  Loading state while fetching data

---

##  Tech Stack
- **React** (Functional Components, Hooks)
- **Tailwind CSS** for styling
- **Open-Meteo API** for weather and geocoding data

---

##  Installation & Setup

1. Clone the repository:

git clone https://github.com/your-username/weather-report-app.git
cd weather-report-app

## Install dependencies:
npm install

## Start the app:
npm start

## Open in your browser:
http://localhost:3000

##  Project Structure
/src
  ├── App.js              # Main app component
  ├── Components/
  │     ├── SearchBar.js  # City search input
  │     └── WeatherCard.js # Weather info card
  └── index.js            # React entry point


## Future Improvements
 - Multi-day forecast

 - Dark mode toggle

 - Save last searched city in localStorage

 - Auto-detect user location for weather

## License
This project is licensed under the MIT License.

## Author
Developed by Banala Sai Pavan Kumar 


