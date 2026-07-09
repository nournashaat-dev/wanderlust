/*************************START WEATHER SECTION******************** */

// WMO Weather Code mapping -> icon + description + hero background class
let weatherCodeMap = {
  0: { desc: "Clear sky", icon: "fa-sun", hero: "weather-sunny" },
  1: { desc: "Mainly clear", icon: "fa-sun", hero: "weather-sunny" },
  2: { desc: "Partly cloudy", icon: "fa-cloud-sun", hero: "weather-cloudy" },
  3: { desc: "Overcast", icon: "fa-cloud", hero: "weather-cloudy" },
  45: { desc: "Fog", icon: "fa-smog", hero: "weather-foggy" },
  48: { desc: "Fog", icon: "fa-smog", hero: "weather-foggy" },
  51: { desc: "Light drizzle", icon: "fa-cloud-rain", hero: "weather-rainy" },
  53: { desc: "Drizzle", icon: "fa-cloud-rain", hero: "weather-rainy" },
  55: { desc: "Dense drizzle", icon: "fa-cloud-rain", hero: "weather-rainy" },
  61: { desc: "Slight rain", icon: "fa-cloud-rain", hero: "weather-rainy" },
  63: { desc: "Rain", icon: "fa-cloud-rain", hero: "weather-rainy" },
  65: {
    desc: "Heavy rain",
    icon: "fa-cloud-showers-heavy",
    hero: "weather-rainy",
  },
  71: { desc: "Slight snow", icon: "fa-snowflake", hero: "weather-snowy" },
  73: { desc: "Snow", icon: "fa-snowflake", hero: "weather-snowy" },
  75: { desc: "Heavy snow", icon: "fa-snowflake", hero: "weather-snowy" },
  80: { desc: "Rain showers", icon: "fa-cloud-rain", hero: "weather-rainy" },
  81: { desc: "Rain showers", icon: "fa-cloud-rain", hero: "weather-rainy" },
  82: {
    desc: "Violent showers",
    icon: "fa-cloud-showers-heavy",
    hero: "weather-rainy",
  },
  95: { desc: "Thunderstorm", icon: "fa-bolt", hero: "weather-stormy" },
  96: {
    desc: "Thunderstorm with hail",
    icon: "fa-bolt",
    hero: "weather-stormy",
  },
  99: {
    desc: "Thunderstorm with hail",
    icon: "fa-bolt",
    hero: "weather-stormy",
  },
};

function getWeatherInfo(code) {
  return (
    weatherCodeMap[code] || {
      desc: "Unknown",
      icon: "fa-cloud",
      hero: "weather-default",
    }
  );
}

/**************GET WEATHER************** */
async function getWeather(lat, lng, cityName) {
  try {
    let url =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      lat +
      "&longitude=" +
      lng +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
      "&hourly=temperature_2m,weather_code" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max" +
      "&timezone=auto&forecast_days=7";

    let req = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!req.ok) {
      console.log("Api error : " + req.status);
      return;
    }
    let result = await req.json();

    displayWeather(result, cityName);
  } catch (error) {
    console.log(error);
  }
}

/**************DISPLAY WEATHER************** */
function displayWeather(data, cityName) {
  let dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  /* ---------- HERO CARD ---------- */
  let current = data.current;
  let weatherInfo = getWeatherInfo(current.weather_code);
  let now = new Date();
  let todayLabel =
    dayNames[now.getDay()] +
    ", " +
    monthNames[now.getMonth()] +
    " " +
    now.getDate() +
    ", " +
    now.getFullYear();

  let todayMax = data.daily.temperature_2m_max[0];
  let todayMin = data.daily.temperature_2m_min[0];
  let uvToday = data.daily.uv_index_max[0];
  let precipToday = data.daily.precipitation_probability_max[0];

  let heroHtml = `<div class="weather-hero-card ${weatherInfo.hero}">
    <div class="weather-location">
      <i class="fa-solid fa-location-dot"></i>
      <span>${cityName}</span>
      <span class="weather-time">${todayLabel}</span>
    </div>
    <div class="weather-hero-main">
      <div class="weather-hero-left">
        <div class="weather-hero-icon"><i class="fa-solid ${weatherInfo.icon}"></i></div>
        <div class="weather-hero-temp">
          <span class="temp-value">${Math.round(current.temperature_2m)}</span>
          <span class="temp-unit">°C</span>
        </div>
      </div>
      <div class="weather-hero-right">
        <div class="weather-condition">${weatherInfo.desc}</div>
        <div class="weather-feels">Feels like ${Math.round(current.apparent_temperature)}°C</div>
        <div class="weather-high-low">
          <span class="high"><i class="fa-solid fa-arrow-up"></i> ${Math.round(todayMax)}°</span>
          <span class="low"><i class="fa-solid fa-arrow-down"></i> ${Math.round(todayMin)}°</span>
        </div>
      </div>
    </div>
  </div>`;

  /* ---------- DETAILS GRID ---------- */
  let detailsHtml = `<div class="weather-details-grid">
    <div class="weather-detail-card">
      <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
      <div class="detail-info">
        <span class="detail-label">Humidity</span>
        <span class="detail-value">${current.relative_humidity_2m}%</span>
      </div>
    </div>
    <div class="weather-detail-card">
      <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
      <div class="detail-info">
        <span class="detail-label">Wind</span>
        <span class="detail-value">${Math.round(current.wind_speed_10m)} km/h</span>
      </div>
    </div>
    <div class="weather-detail-card">
      <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
      <div class="detail-info">
        <span class="detail-label">UV Index</span>
        <span class="detail-value">${Math.round(uvToday)}</span>
      </div>
    </div>
    <div class="weather-detail-card">
      <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
      <div class="detail-info">
        <span class="detail-label">Precipitation</span>
        <span class="detail-value">${precipToday}%</span>
      </div>
    </div>
  </div>`;

  /* ---------- HOURLY FORECAST (next 8 hours from now) ---------- */
  let hourlyHtml = "";
  let nowHour = now.getHours();
  // find index of current hour in hourly.time array
  let startIndex = 0;
  for (let i = 0; i < data.hourly.time.length; i++) {
    let hourObj = new Date(data.hourly.time[i]);
    if (hourObj.getHours() === nowHour && hourObj.getDate() === now.getDate()) {
      startIndex = i;
      break;
    }
  }

  for (
    let i = startIndex;
    i < startIndex + 8 && i < data.hourly.time.length;
    i++
  ) {
    let hourTime = new Date(data.hourly.time[i]);
    let hourTemp = Math.round(data.hourly.temperature_2m[i]);
    let hourWeatherInfo = getWeatherInfo(data.hourly.weather_code[i]);

    let label;
    let nowClass = "";
    if (i === startIndex) {
      label = "Now";
      nowClass = " now";
    } else {
      let h = hourTime.getHours();
      let period = h >= 12 ? "PM" : "AM";
      let h12 = h % 12 === 0 ? 12 : h % 12;
      label = h12 + " " + period;
    }

    hourlyHtml += `<div class="hourly-item${nowClass}">
      <span class="hourly-time">${label}</span>
      <div class="hourly-icon"><i class="fa-solid ${hourWeatherInfo.icon}"></i></div>
      <span class="hourly-temp">${hourTemp}°</span>
    </div>`;
  }

  /* ---------- 7-DAY FORECAST ---------- */
  let forecastHtml = "";
  for (let i = 0; i < data.daily.time.length; i++) {
    let dayDate = new Date(data.daily.time[i]);
    let dayInfo = getWeatherInfo(data.daily.weather_code[i]);
    let maxT = Math.round(data.daily.temperature_2m_max[i]);
    let minT = Math.round(data.daily.temperature_2m_min[i]);
    let precip = data.daily.precipitation_probability_max[i];

    let dayLabel = i === 0 ? "Today" : dayNames[dayDate.getDay()];
    let todayClass = i === 0 ? " today" : "";

    let precipHtml =
      precip > 0
        ? `<i class="fa-solid fa-droplet"></i><span>${precip}%</span>`
        : "";

    forecastHtml += `<div class="forecast-day${todayClass}">
      <div class="forecast-day-name">
        <span class="day-label">${dayLabel}</span><span class="day-date">${dayDate.getDate()} ${monthNames[dayDate.getMonth()]}</span>
      </div>
      <div class="forecast-icon"><i class="fa-solid ${dayInfo.icon}"></i></div>
      <div class="forecast-temps">
        <span class="temp-max">${maxT}°</span><span class="temp-min">${minT}°</span>
      </div>
      <div class="forecast-precip">${precipHtml}</div>
    </div>`;
  }

  let fullHtml =
    heroHtml +
    detailsHtml +
    `<div class="weather-section">
      <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
      <div class="hourly-scroll">${hourlyHtml}</div>
    </div>
    <div class="weather-section">
      <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
      <div class="forecast-list">${forecastHtml}</div>
    </div>`;

  document.getElementById("weather-content").innerHTML = fullHtml;
}

export { getWeather };
/***********************END WEATHER SECTION********************* */

/********load weather******* */
let RC_API_KEY_WEATHER = "rc_live_d34b7e13bcae46f19c63682919520a24";

export async function loadWeather(countryCode) {
  try {
    let req = await fetch(
      `https://api.restcountries.com/countries/v5/codes.alpha_2/${countryCode}?response_fields=capitals`,
      {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + RC_API_KEY_WEATHER,
        },
      },
    );
    let data = await req.json();

    let lat = data.capitals[0].coordinates.lat;
    let lng = data.capitals[0].coordinates.lng;
    let cityName = data.capitals[0].name;

    getWeather(lat, lng, cityName);
  } catch (error) {
    console.log(error);
  }
}
