import React from 'react'

const WeatherCard = ({data}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6 text-center w-full sm:w-80">
                    <h2 className="text-lg sm:text-xl font-semibold mb-2">{data.city}</h2>
                    <p className="text-3xl sm:text-4xl font-bold">{data.temp} °C</p>
                    <p className="text-gray-600 mt-2">💨Wind:{data.wind} km/hr</p>
    </div>
  );
}

export default WeatherCard;