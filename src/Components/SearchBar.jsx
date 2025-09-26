import React from "react";
import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() === "") return;
    onSearch(city);
    setCity("");
  };

  return (
  <form onSubmit ={handleSubmit} className="flex flex-col sm:flex-row gap-2 mt-4 w-full max-w-md">
                    <input 
                    type="text"
                    value={city}
                    placeholder="Enter which city weather...."
                    onChange={(e)=>setCity(e.target.value)} 
                    className="flex-1 px-4 py-2 rounded-lg border focus:outline-none placeholder:text-sm w-full "/>
                    <button 
                    type="submit"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 w-full sm:w-auto">Search</button>
  </form>
);
};

export default SearchBar;
