/*************************START HOLIDAYS SECTION ******************** */
let holiday = [];

async function getHolidays(countryCode, year) {
  try {
    let req = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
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

    holiday = result;
    displayHolidays(holiday);
  } catch (error) {
    console.log(error);
  }
}

//DISPLAY HOLIDAYS
function displayHolidays(holiday) {
  let box = "";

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
  let dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  for (let j = 0; j < holiday.length; j++) {
    let dateObj = new Date(holiday[j].date);
    let dayNumber = dateObj.getDate();
    let monthText = monthNames[dateObj.getMonth()];
    let dayText = dayNames[dateObj.getDay()];

    box += ` <div class="holiday-card">
                <div class="holiday-card-header">
                  <div class="holiday-date-box">
                    <span class="day">${dayNumber}</span><span class="month">${monthText}</span>
                  </div>
                  <button class="holiday-action-btn" data-type="holiday" data-title="${holiday[j].name}" data-subtitle="${holiday[j].localName}" data-date="${dayText}, ${monthText} ${dayNumber}">
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <h3>${holiday[j].name}</h3>
                <p class="holiday-name">${holiday[j].localName}</p>
                <div class="holiday-card-footer">
                  <span class="holiday-day-badge"
                    ><i class="fa-regular fa-calendar"></i> ${dayText}</span
                  >
                  <span class="holiday-type-badge">${holiday[j].types[0]}</span>
                </div>
              </div> `;
  }
  document.getElementById("holidays-content").innerHTML = box;
}

/*************SAVE TO MY PLANS********** */
import { savePlan } from "./my-plans.js";

document
  .getElementById("holidays-content")
  .addEventListener("click", function (e) {
    let btn = e.target.closest(".holiday-action-btn");
    if (!btn) return;

    // Visual feedback (fill the heart red)
    let icon = btn.querySelector("i");
    icon.classList.remove("fa-regular");
    icon.classList.add("fa-solid");
    icon.style.color = "#ef4444";

    savePlan({
      type: "holiday",
      icon: "🔴",
      title: btn.getAttribute("data-title"),
      subtitle: btn.getAttribute("data-subtitle"),
      date: btn.getAttribute("data-date"),
    });
  });

export { getHolidays };
/************************END HOLIAYS SECTION*********************** */
