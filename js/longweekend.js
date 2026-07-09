export let longWeek = [];
export async function getWeekEnd(countryCode, year) {
  try {
    let req = await fetch(
      `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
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

    longWeek = result;
    displayLongWeekEnd();
  } catch (error) {
    console.log(error);
  }
}

export function displayLongWeekEnd() {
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

  let dayNamesShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  for (let i = 0; i < longWeek.length; i++) {
    let startObj = new Date(longWeek[i].startDate);
    let endObj = new Date(longWeek[i].endDate);

    let startMonth = monthNames[startObj.getMonth()];
    let startDay = startObj.getDate();
    let endMonth = monthNames[endObj.getMonth()];
    let endDay = endObj.getDate();
    let endYear = endObj.getFullYear();

    let infoClass = "success";
    let infoText = "No extra days off needed!";
    let infoIcon = "fa-solid fa-check-circle";

    if (longWeek[i].needBridgeDay) {
      infoClass = "warning";
      infoText = "Requires taking a bridge day off";
      infoIcon = "fa-solid fa-info-circle";
    }

    let daysHtml = "";
    let currentDay = new Date(longWeek[i].startDate);
    let lastDay = new Date(longWeek[i].endDate);

    while (currentDay <= lastDay) {
      let dayIndex = currentDay.getDay();
      let dayName = dayNamesShort[dayIndex];
      let dayNum = currentDay.getDate();

      let isWeekend = dayIndex === 0 || dayIndex === 6;
      let weekendClass = isWeekend ? " weekend" : "";

      daysHtml += `<div class="lw-day${weekendClass}">
                    <span class="name">${dayName}</span><span class="num">${dayNum}</span>
                  </div>`;

      currentDay.setDate(currentDay.getDate() + 1);
    }

    box += ` <div class="lw-card">
                <div class="lw-card-header">
                  <span class="lw-badge"
                    ><i class="fa-solid fa-calendar-days"></i> ${longWeek[i].dayCount} Days</span
                  >
                  <button class="holiday-action-btn" data-type="longweekend" data-title="Long Weekend #${i + 1}" data-subtitle="${infoText}" data-date="${startMonth} ${startDay} - ${endMonth} ${endDay}, ${endYear}">
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <h3>Long Weekend #${i + 1}</h3>
                <div class="lw-dates">
                  <i class="fa-regular fa-calendar"></i> ${startMonth} ${startDay} - ${endMonth} ${endDay}, ${endYear}
                </div>
                <div class="lw-info-box ${infoClass}">
                  <i class="${infoIcon}"></i> ${infoText}
                </div>
                <div class="lw-days-visual">
                  ${daysHtml}
                </div>
              </div>`;
  }
  document.getElementById("lw-content").innerHTML = box;
}

/*************SAVE TO MY PLANS********** */
import { savePlan } from "./my-plans.js";

document.getElementById("lw-content").addEventListener("click", function (e) {
  let btn = e.target.closest(".holiday-action-btn");
  if (!btn) return;

  // Visual feedback (fill the heart red)
  let icon = btn.querySelector("i");
  icon.classList.remove("fa-regular");
  icon.classList.add("fa-solid");
  icon.style.color = "#ef4444";

  savePlan({
    type: "longweekend",
    icon: "🟢",
    title: btn.getAttribute("data-title"),
    subtitle: btn.getAttribute("data-subtitle"),
    date: btn.getAttribute("data-date"),
  });
});
