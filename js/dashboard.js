/****************** START DASHBOARD SECTION **************** */
let countries = [];

let countrySelect = document.getElementById("global-country");
let yearSelect = document.getElementById("global-year");

async function getCountries() {
  try {
    let response = await fetch(
      "https://date.nager.at/api/v3/AvailableCountries",
      {
        method: "GET",
        headers: { Accept: "application/json" },
      },
    );

    if (!response.ok) {
      console.log("Api error : " + response.status);
      return;
    }
    let data = await response.json();

    countries = data.flat();
    populateCountries();
  } catch (error) {
    console.log(error);
  }
}

function populateCountries() {
  if (countries.length === 0) {
    return;
  }
  for (let i = 0; i < countries.length; i++) {
    let option = document.createElement("option");
    option.value = countries[i].countryCode;
    option.textContent =
      "(" + countries[i].countryCode + ") " + countries[i].name;
    countrySelect.appendChild(option);
  }
}

export { getCountries, countrySelect, yearSelect };

/************************* START COUNTRY INFO SECTION ******************** */

async function loadCountryInfo(countryCode) {
  try {
    // تم تأكيد الرابط مع الشرطة المائلة لحل مشكلة الـ CORS والـ Redirect تماماً
    let req = await fetch(
      `https://restcountries.com/v3.1/alpha/${countryCode}/`,
    );

    if (!req.ok) {
      console.log("Api error : " + req.status);
      return;
    }

    let data = await req.json();

    displayCountryInfo(data[0]);
  } catch (error) {
    console.log("Fetch error: ", error);
  }
}

function displayCountryInfo(data) {
  // 1. CURRENCY
  let currencyHtml = "";
  if (data.currencies) {
    Object.keys(data.currencies).forEach((code) => {
      let curr = data.currencies[code];
      currencyHtml += `<span class="extra-tag">${curr.name} (${code} ${curr.symbol || ""})</span>`;
    });
  }

  // 2. LANGUAGES
  let languageHtml = "";
  if (data.languages) {
    Object.keys(data.languages).forEach((key) => {
      languageHtml += `<span class="extra-tag">${data.languages[key]}</span>`;
    });
  }

  // 3. BORDERS
  let bordersHtml = "";
  if (data.borders && data.borders.length > 0) {
    for (let i = 0; i < data.borders.length; i++) {
      bordersHtml += `<span class="extra-tag border-tag">${data.borders[i]}</span>`;
    }
  }

  // 4. DRIVING SIDE
  let drivingSide = "N/A";
  if (data.car && data.car.side) {
    drivingSide =
      data.car.side.charAt(0).toUpperCase() + data.car.side.slice(1);
  }

  // 5. CONTINENT
  let continentName =
    data.continents && data.continents[0] ? data.continents[0] : "N/A";

  // 6. CALLING CODE
  let callingCode = "N/A";
  if (data.idd && data.idd.root) {
    callingCode =
      data.idd.root + (data.idd.suffixes ? data.idd.suffixes[0] : "");
  }

  // 7. CAPITAL
  let capitalName = data.capital && data.capital[0] ? data.capital[0] : "N/A";

  // 8. FLAG
  let flagUrl = data.flags ? data.flags.png || data.flags.svg : "";

  // 9. MAP LINK (تم تصحيح الـ Typo هنا واستبدال الـ 1 بعلامة $)
  let mapLink =
    data.maps && data.maps.googleMaps
      ? data.maps.googleMaps
      : `http://googleusercontent.com/maps.google.com/${encodeURIComponent(data.name.common)}`;

  // بناء الـ HTML وضخه (تم مسح النص الغريب "5ف1ذ")
  let box = `<div class="dashboard-country-header">
      <img src="${flagUrl}" alt="${data.name.common}" class="dashboard-country-flag" />
      <div class="dashboard-country-title">
        <h3>${data.name.common}</h3>
        <p class="official-name">${data.name.official}</p>
        <span class="region"><i class="fa-solid fa-location-dot"></i> ${data.region || "N/A"} • ${data.subregion || "N/A"}</span>
      </div>
    </div>

    <div class="dashboard-country-grid">
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-building-columns"></i>
        <span class="label">Capital</span>
        <span class="value">${capitalName}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-users"></i>
        <span class="label">Population</span>
        <span class="value">${data.population ? data.population.toLocaleString() : 0}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-ruler-combined"></i>
        <span class="label">Area</span>
        <span class="value">${data.area ? data.area.toLocaleString() : 0} km²</span>
      </div>
      <div class="dashboard-country-grid">
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-globe"></i>
        <span class="label">Continent</span>
        <span class="value">${continentName}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-phone"></i>
        <span class="label">Calling Code</span>
        <span class="value">${callingCode}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-car"></i>
        <span class="label">Driving Side</span>
        <span class="value">${drivingSide}</span>
      </div>
    </div>

    <div class="dashboard-country-extras">
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-coins"></i> Currency</h4>
        <div class="extra-tags">${currencyHtml || "<span class='extra-tag'>N/A</span>"}</div>
      </div>
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-language"></i> Languages</h4>
        <div class="extra-tags">${languageHtml || "<span class='extra-tag'>N/A</span>"}</div>
      </div>
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
        <div class="extra-tags">${bordersHtml || "<span class='extra-tag'>No neighbors</span>"}</div>
      </div>
    </div>

    <div class="dashboard-country-actions">
      <a href="${mapLink}" target="_blank" class="btn-map-link">
        <i class="fa-solid fa-map"></i> View on Google Maps
      </a>
    </div>`;

  document.getElementById("dashboard-country-info").innerHTML = box;
}

export { loadCountryInfo };
/*********************** END COUNTRY INFO SECTION ********************* */

/************* UPDATE SELECTED DESTINATION LIVE ********** */
countrySelect.addEventListener("change", function () {
  let countryCode = countrySelect.value;
  if (!countryCode) return;

  let selectedOption = countrySelect.options[countrySelect.selectedIndex];
  let fullText = selectedOption.textContent;
  let countryName = fullText.split(") ")[1] || fullText;

  document.getElementById("selected-country-flag").src =
    "https://flagcdn.com/w80/" + countryCode.toLowerCase() + ".png";
  document.getElementById("selected-country-name").textContent = countryName;

  loadCountryInfo(countryCode);
});
