
/**************** DECLARE VARIABLES ***************** */
let dashboardSection = document.getElementById("dashboard-view");
let holidaysSection = document.getElementById("holidays-view");
let eventsSection = document.getElementById("events-view");
let weatherSection = document.getElementById("weather-view");
let longWeekEndSection = document.getElementById("long-weekends-view");
let currencySection = document.getElementById("currency-view");
let sunTimesSection = document.getElementById("sun-times-view");
let plansSection = document.getElementById("my-plans-view");
 
const dashboardBtn = document.getElementById("dashboard-btn");
const holidaysBtn = document.getElementById("holidays-btn");
const eventsBtn = document.getElementById("event-btn");
const weatherBtn = document.getElementById("weather-btn");
const longWeekEndBtn = document.getElementById("long-weekend-btn");
const currencyBtn = document.getElementById("currency-btn");
const sunTimesBtn = document.getElementById("sun-times-btn");
const myPlanBtn = document.getElementById("my-plans-btn");
 
//ARRAY FOR SECTIONS AND BUTTONS
const sections = [
  { section: dashboardSection, btn: dashboardBtn },
  { section: holidaysSection, btn: holidaysBtn },
  { section: eventsSection, btn: eventsBtn },
  { section: weatherSection, btn: weatherBtn },
  { section: longWeekEndSection, btn: longWeekEndBtn },
  { section: currencySection, btn: currencyBtn },
  { section: sunTimesSection, btn: sunTimesBtn },
  { section: plansSection, btn: myPlanBtn },
];
 
/*************** START FUNCTION OF SHOW SECTIONS ************** */
function showSection(sectionToShow) {
  for (let i = 0; i < sections.length; i++) {
    sections[i].section.classList.remove("active");
  }
  sectionToShow.classList.add("active");
}
 
for (let i = 0; i < sections.length; i++) {
  sections[i].btn.addEventListener("click", function (e) {
    e.preventDefault();
    showSection(sections[i].section);
  });
}
/*************** END FUNCTION OF SHOW SECTIONS *************************/