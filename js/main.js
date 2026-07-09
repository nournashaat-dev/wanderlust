/**************** MAIN FILE - CONNECTS EVERYTHING TOGETHER ***************** */
import "./navigation.js";
import { loadCountryInfo } from "./dashboard.js";

import { getCountries, countrySelect, yearSelect } from "./dashboard.js";
import { getHolidays } from "./holidays.js";
import { getEvents } from "./events.js";
import { getWeekEnd, displayLongWeekEnd } from "./longweekend.js";
import "./currency.js";
import { sunTimesView, loadSunTimes } from "./sun-times-view.js";
import { getWeather, loadWeather } from "./weather-view.js";
import "./my-plans.js";
// Run dashboard countries fetch on page load
getCountries();

/**************** EXPLORE BUTTON ************** */
let exploreBtn = document.getElementById("global-search-btn");
exploreBtn.addEventListener("click", function () {
  let selectedCountry = countrySelect.value;
  let selectedYear = yearSelect.value;
  let selectedCity = document.getElementById("global-city").value;
  loadCountryInfo(selectedCountry);
  getHolidays(selectedCountry, selectedYear);
  getEvents(selectedCity, selectedCountry);
  getWeekEnd(selectedCountry, selectedYear);
  loadSunTimes(selectedCountry);
  loadWeather(selectedCountry);
});
