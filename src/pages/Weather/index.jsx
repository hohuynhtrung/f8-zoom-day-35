import style from "./Weather.module.scss";
import React, { useState } from "react";

export default function Weather() {
  const [weatherData, setWeatherData] = useState({
    hanoi: { city: "Ha Noi", temp: 28, weather: "Sunny", humidity: 65 },
    hcm: {
      city: "Ho Chi Minh",
      temp: 32,
      weather: "Cloudy",
      humidity: 78,
    },
    danang: {
      city: "Da Nang",
      temp: 27,
      weather: "Light Rain",
      humidity: 82,
    },
    camau: {
      city: "Ca Mau",
      temp: 28,
      weather: "Cloudy",
      humidity: 69,
    },
  });

  const [selectCity, setSelectCity] = useState("hanoi");
  const getWeatherIcon = (status) => {
    switch (status) {
      case "Sunny":
        return "☀️";
      case "Cloudy":
        return "⛅";
      case "Light Rain":
        return "🌦️";
      default:
        return "⭐";
    }
  };

  const hanldeCityChange = (e) => {
    setSelectCity(e.target.value);
  };

  const handleRefresh = () => {
    const getRandomOffset = () => Math.floor(Math.random() * 11) - 5;
    setWeatherData((prevData) => {
      const updateData = { ...prevData };

      Object.keys(updateData).forEach((key) => {
        const nextHumidity = updateData[key].humidity + getRandomOffset();
        updateData[key] = {
          ...updateData[key],
          temp: Math.max(0, updateData[key].temp + getRandomOffset()),
          humidity: Math.min(100, Math.max(0, nextHumidity)),
        };
      });
      return updateData;
    });
  };

  const currentWeather = weatherData[selectCity];

  return (
    <div className={style["weather-container"]}>
      <h1>Weather App</h1>
      <div className={style["weather-box"]}>
        <select value={selectCity} onChange={hanldeCityChange}>
          <option value="hanoi">Ha Noi City</option>
          <option value="hcm">Ho Chi Minh City</option>
          <option value="danang">Da Nang City</option>
          <option value="camau">Ca Mau City</option>
        </select>

        {currentWeather && (
          <div className={style["weather-card"]}>
            <p className={style["city-name"]}>{currentWeather.city}</p>
            <span className={style["weather-icon"]}>
              {getWeatherIcon(currentWeather.weather)}
            </span>
            <p className={style["temp"]}>{currentWeather.temp}°C</p>
            <p className={style["status"]}>
              Condition: {currentWeather.weather}
            </p>
            <span className={style["details"]}>
              Humidity: {currentWeather.humidity}%
            </span>
          </div>
        )}
        <button className={style["refresh-btn"]} onClick={handleRefresh}>
          Refresh data
        </button>
      </div>
    </div>
  );
}
