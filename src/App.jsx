import React from 'react'
import WeatherCard from './Components/WeatherCard'
import SearchBar from './Components/SearchBar'
import {useState} from 'react'


const getWeatherIcon = (code) => {
  const icons = {
    0: "☀️", // Clear sky
    1: "🌤️", // Mainly clear
    2: "⛅", // Partly cloudy
    3: "☁️", // Overcast
    45: "🌫️", // Fog
    48: "🌫️",
    51: "🌦️", // Drizzle
    61: "🌧️", // Rain
    71: "🌨️", // Snow
    95: "⛈️", // Thunderstorm
  };
  return icons[code] || "🌍"; // fallback
};

const App = () => {
  const[weather, setWeather] = useState(null);
  const[loading, setLoading]=useState(false);
  const[error, setError]=useState(null);


  //Get latitudes and logitudes 
  const fetchWeather = async(city)=>{
    try{
    setLoading(true);
    setError(null);

    const geoResponse = await fetch( `https://geocoding-api.open-meteo.com/v1/search?name=${city}`);

    const geoData = await geoResponse.json();
    if(!geoData.results || geoData.results.length ===0){
      throw new Error("City not found");
    }

    const{latitude,longitude,name,country} = geoData.results[0];
  
  

  //Get Current Weather
  const weatherResponse = await fetch( `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);

  const weatherData= await weatherResponse.json();

  setWeather({
    city:`${name}, ${country}`,
    temp:weatherData.current_weather.temperature,
    wind:weatherData.current_weather.windspeed,
    code:weatherData.current_weather.weathercode,
  });
} catch(err){
  setError(err.message);
} finally{
  setLoading(false);
}
};


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600 p-4">
      {/*Weather Icon + Heading*/}
            <div className="flex flex-col items-center">
        {weather && (
          <div className="text-6xl sm:text-7xl mb-2">
            {getWeatherIcon(weather.code)}
          </div>
        )}
        <h1 className="text-5xl font-bold bg-gradient-to-r from-green-300 via-yellow-500 to-pink-500 bg-clip-text text-transparent">
          Weather Report
        </h1>
      </div>
      {/*<h1 className="text-5xl font-bold bg-gradient-to-r from-green-300 via-yellow-500 to-pink-500 bg-clip-text text-transparent">Weather Report</h1>*/}
        <SearchBar onSearch={fetchWeather}/>
        {loading && <p className="text-white mt-4">Loading....</p>}
        {error && <p className="text-red-300 mt-4">{error}</p>}
      {weather && <WeatherCard data={weather}/>}
    
      </div>
  );
}


export default App;