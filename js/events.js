/******************** START EVENT SECTION***************** */
let event = [];

async function getEvents(city, countryCode) {
  try {
    let req = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${encodeURIComponent(city)}&countryCode=${countryCode}&size=20`,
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

    if (!result._embedded) {
      console.log("No events found");
      document.getElementById("events-content").innerHTML =
        "<p>No events found for this city.</p>";
      return;
    }

    event = result._embedded.events;
    displayEvents(event);
  } catch (error) {
    console.log(error);
  }
}

//DISPLAY EVENTS
function displayEvents(event) {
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

  for (let j = 0; j < event.length; j++) {
    let dateObj = new Date(event[j].dates.start.localDate);
    let dayNumber = dateObj.getDate();
    let monthText = monthNames[dateObj.getMonth()];
    let yearNumber = dateObj.getFullYear();
    let timeText = event[j].dates.start.localTime
      ? event[j].dates.start.localTime.substring(0, 5)
      : "";

    let imageUrl = event[j].images[0].url;
    let categoryName = event[j].classifications[0].segment.name;
    let venueName = event[j]._embedded.venues[0].name;
    let cityName = event[j]._embedded.venues[0].city.name;

    box += `<div class="event-card">
                <div class="event-card-image">
                  <img
                    src="${imageUrl}"
                    alt="${event[j].name}"
                  />
                  <span class="event-card-category">${categoryName}</span>
                </div>
                <div class="event-card-body">
                  <h3>${event[j].name}</h3>
                  <div class="event-card-info">
                    <div>
                      <i class="fa-regular fa-calendar"></i>${monthText} ${dayNumber}, ${yearNumber} at
                      ${timeText}
                    </div>
                    <div>
                      <i class="fa-solid fa-location-dot"></i>${venueName},
                      ${cityName}
                    </div>
                  </div>
                  <div class="event-card-footer">
                    <button class="btn-event" data-type="event" data-title="${event[j].name}" data-subtitle="${venueName}, ${cityName}" data-date="${monthText} ${dayNumber}, ${yearNumber}">
                      <i class="fa-regular fa-heart"></i> Save
                    </button>
                    <a href="${event[j].url}" class="btn-buy-ticket" target="_blank"
                      ><i class="fa-solid fa-ticket"></i> Buy Tickets</a
                    >
                  </div>
                </div>
              </div> `;
  }
  document.getElementById("events-content").innerHTML = box;
}

/*************SAVE TO MY PLANS********** */
import { savePlan } from "./my-plans.js";

document
  .getElementById("events-content")
  .addEventListener("click", function (e) {
    let btn = e.target.closest(".btn-event");
    if (!btn) return;

    // Visual feedback (fill the heart red)
    let icon = btn.querySelector("i");
    icon.classList.remove("fa-regular");
    icon.classList.add("fa-solid");
    icon.style.color = "#ef4444";

    savePlan({
      type: "event",
      icon: "🔵",
      title: btn.getAttribute("data-title"),
      subtitle: btn.getAttribute("data-subtitle"),
      date: btn.getAttribute("data-date"),
    });
  });

export { getEvents };
/***********************END EVENTS SECTION********************* */
