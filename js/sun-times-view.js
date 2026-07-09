export async function sunTimesView(lat, lng, date, cityName) {
  try {
    let req = await fetch(
      `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${date}&formatted=0`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!req.ok) {
      console.log("Api error : " + req.status);
      return;
    }
    let result = await req.json();

    displaySunTimes(result, cityName, date);
  } catch (error) {
    console.log(error);
  }
}

/******************DISPLAY SUN TIMES******************** */
export function displaySunTimes(result, cityName, dateStr) {
  let times = result.results;

  // Helper: convert ISO UTC string to "06:42 AM" format
  function formatTime(isoString) {
    let dateObj = new Date(isoString);
    let hours = dateObj.getUTCHours();
    let minutes = dateObj.getUTCMinutes();

    let period = hours >= 12 ? "PM" : "AM";
    let hours12 = hours % 12;
    if (hours12 === 0) hours12 = 12;

    let minutesText = minutes < 10 ? "0" + minutes : minutes;

    return hours12 + ":" + minutesText + " " + period;
  }

  let dawnTime = formatTime(times.civil_twilight_begin);
  let sunriseTime = formatTime(times.sunrise);
  let noonTime = formatTime(times.solar_noon);
  let sunsetTime = formatTime(times.sunset);
  let duskTime = formatTime(times.civil_twilight_end);

  // Convert day_length (seconds) to hours and minutes
  let totalSeconds = times.day_length;
  let dayHours = Math.floor(totalSeconds / 3600);
  let dayMinutes = Math.floor((totalSeconds % 3600) / 60);
  let dayLengthText = dayHours + "h " + dayMinutes + "m";

  // Daylight percentage of 24 hours
  let dayPercent = ((totalSeconds / 86400) * 100).toFixed(1);

  // Darkness (remaining time)
  let darkSeconds = 86400 - totalSeconds;
  let darkHours = Math.floor(darkSeconds / 3600);
  let darkMinutes = Math.floor((darkSeconds % 3600) / 60);
  let darkLengthText = darkHours + "h " + darkMinutes + "m";

  let box = `<div class="sun-main-card">
      <div class="sun-main-header">
        <div class="sun-location">
          <h2><i class="fa-solid fa-location-dot"></i> ${cityName}</h2>
          <p>Sun times for your selected location</p>
        </div>
        <div class="sun-date-display">
          <div class="date">${dateStr}</div>
        </div>
      </div>

      <div class="sun-times-grid">
        <div class="sun-time-card dawn">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dawn</div>
          <div class="time">${dawnTime}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        <div class="sun-time-card sunrise">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunrise</div>
          <div class="time">${sunriseTime}</div>
          <div class="sub-label">Golden Hour Start</div>
        </div>
        <div class="sun-time-card noon">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Solar Noon</div>
          <div class="time">${noonTime}</div>
          <div class="sub-label">Sun at Highest</div>
        </div>
        <div class="sun-time-card sunset">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunset</div>
          <div class="time">${sunsetTime}</div>
          <div class="sub-label">Golden Hour End</div>
        </div>
        <div class="sun-time-card dusk">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dusk</div>
          <div class="time">${duskTime}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        <div class="sun-time-card daylight">
          <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
          <div class="label">Day Length</div>
          <div class="time">${dayLengthText}</div>
          <div class="sub-label">Total Daylight</div>
        </div>
      </div>
    </div>

    <div class="day-length-card">
      <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
      <div class="day-progress">
        <div class="day-progress-bar">
          <div class="day-progress-fill" style="width: ${dayPercent}%"></div>
        </div>
      </div>
      <div class="day-length-stats">
        <div class="day-stat">
          <div class="value">${dayLengthText}</div>
          <div class="label">Daylight</div>
        </div>
        <div class="day-stat">
          <div class="value">${dayPercent}%</div>
          <div class="label">of 24 Hours</div>
        </div>
        <div class="day-stat">
          <div class="value">${darkLengthText}</div>
          <div class="label">Darkness</div>
        </div>
      </div>
    </div>`;

  document.getElementById("sun-times-content").innerHTML = box;
}

/******************LOAD SUN TIMES********************* */
/******************LOAD SUN TIMES********************* */
let RC_API_KEY_SUN = "rc_live_d34b7e13bcae46f19c63682919520a24";

export async function loadSunTimes(countryCode) {
  try {
    let req = await fetch(
      `https://api.restcountries.com/countries/v5/codes.alpha_2/${countryCode}?response_fields=capitals`,
      {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + RC_API_KEY_SUN,
        },
      },
    );
    let data = await req.json();

    let lat = data.capitals[0].coordinates.lat;
    let lng = data.capitals[0].coordinates.lng;
    let cityName = data.capitals[0].name;

    let today = new Date().toISOString().split("T")[0];

    sunTimesView(lat, lng, today, cityName);
  } catch (error) {
    console.log(error);
  }
}
