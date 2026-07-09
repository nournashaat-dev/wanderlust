/*************************START MY PLANS SECTION******************** */

function getPlans() {
  let stored = localStorage.getItem("wanderlustPlans");
  if (!stored) {
    return [];
  }
  return JSON.parse(stored);
}

function savePlan(plan) {
  let plans = getPlans();

  // Avoid saving the exact same item twice
  for (let i = 0; i < plans.length; i++) {
    if (
      plans[i].title === plan.title &&
      plans[i].date === plan.date &&
      plans[i].type === plan.type
    ) {
      return; // already saved
    }
  }

  plan.id = Date.now().toString();
  plans.push(plan);
  localStorage.setItem("wanderlustPlans", JSON.stringify(plans));
  renderPlans("all");
  updateFilterCounts();
}

function deletePlan(id) {
  let plans = getPlans();
  let newPlans = [];

  for (let i = 0; i < plans.length; i++) {
    if (plans[i].id !== id) {
      newPlans.push(plans[i]);
    }
  }

  localStorage.setItem("wanderlustPlans", JSON.stringify(newPlans));
  renderPlans(currentFilter);
  updateFilterCounts();
}

function clearAllPlans() {
  localStorage.removeItem("wanderlustPlans");
  renderPlans("all");
  updateFilterCounts();
}

/**************RENDER PLANS************** */
let currentFilter = "all";

function renderPlans(filter) {
  currentFilter = filter;
  let plans = getPlans();
  let filteredPlans = [];

  for (let i = 0; i < plans.length; i++) {
    if (filter === "all" || plans[i].type === filter) {
      filteredPlans.push(plans[i]);
    }
  }

  let container = document.getElementById("plans-content");

  if (filteredPlans.length === 0) {
    container.innerHTML = `<div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
        <h3>No Saved Plans Yet</h3>
        <p>Start exploring and save holidays, events, or long weekends you like!</p>
        <button class="btn-primary" id="start-exploring-btn"><i class="fa-solid fa-compass"></i> Start Exploring</button>
      </div>`;
    attachStartExploringBtn();
    return;
  }

  let box = "";
  for (let i = 0; i < filteredPlans.length; i++) {
    let plan = filteredPlans[i];
    box += `<div class="plan-card">
        <div class="plan-card-header">
          <span class="plan-type-badge">${plan.icon} ${plan.type}</span>
          <button class="delete-plan-btn" data-id="${plan.id}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
        <h3>${plan.title}</h3>
        <p>${plan.subtitle}</p>
        <div class="plan-date"><i class="fa-regular fa-calendar"></i> ${plan.date}</div>
      </div>`;
  }

  container.innerHTML = box;

  // Attach delete listeners (event delegation would also work, this is simpler here since container is small)
  let deleteButtons = container.querySelectorAll(".delete-plan-btn");
  for (let i = 0; i < deleteButtons.length; i++) {
    deleteButtons[i].addEventListener("click", function () {
      let id = this.getAttribute("data-id");
      deletePlan(id);
    });
  }
}

function attachStartExploringBtn() {
  let btn = document.getElementById("start-exploring-btn");
  if (btn) {
    btn.addEventListener("click", function () {
      document.getElementById("dashboard-btn").click();
    });
  }
}

/**************UPDATE FILTER COUNTS************** */
function updateFilterCounts() {
  let plans = getPlans();
  let holidayCount = 0;
  let eventCount = 0;
  let lwCount = 0;

  for (let i = 0; i < plans.length; i++) {
    if (plans[i].type === "holiday") holidayCount++;
    if (plans[i].type === "event") eventCount++;
    if (plans[i].type === "longweekend") lwCount++;
  }

  document.getElementById("filter-all-count").textContent = plans.length;
  document.getElementById("filter-holiday-count").textContent = holidayCount;
  document.getElementById("filter-event-count").textContent = eventCount;
  document.getElementById("filter-lw-count").textContent = lwCount;
}

/**************FILTER BUTTONS************** */
let filterButtons = document.querySelectorAll(".plan-filter");
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    let filterType = this.getAttribute("data-filter");
    renderPlans(filterType);
  });
}

/**************CLEAR ALL BUTTON************** */
document
  .getElementById("clear-all-plans-btn")
  .addEventListener("click", function () {
    clearAllPlans();
  });


/**************INITIAL LOAD************** */
renderPlans("all");
updateFilterCounts();
attachStartExploringBtn();

export { savePlan };
/***********************END MY PLANS SECTION********************* */
