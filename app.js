const today = new Date("2026-05-08T09:00:00");

const icons = {
  dashboard: '<svg viewBox="0 0 24 24"><path d="M4 13h7V4H4v9Zm9 7h7V4h-7v16ZM4 20h7v-5H4v5Z"/></svg>',
  people: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  network: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="m8.6 8 2.8 7.2M15.4 8 12.6 15.2M9 6h6"/></svg>',
  kanban: '<svg viewBox="0 0 24 24"><path d="M4 5h16"/><path d="M6 5v14"/><path d="M12 5v14"/><path d="M18 5v14"/><path d="M8 8h2v5H8z"/><path d="M14 8h2v8h-2z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/></svg>',
  receipt: '<svg viewBox="0 0 24 24"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="m12 3 1.6 5.3L19 10l-5.4 1.7L12 17l-1.6-5.3L5 10l5.4-1.7L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5M12 18h.01"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>',
  "user-plus": '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M17 11h6"/></svg>',
  plane: '<svg viewBox="0 0 24 24"><path d="M22 16.5 2 8l20-4-4 18-5-8-5 5 2-7 12-8"/></svg>'
};

const tasks = [
  { title: "Send approved May payroll changes to provider", owner: "Priya", due: "2026-05-07", category: "People", restricted: true },
  { title: "Confirm DESNZ follow-up owner after policy roundtable", owner: "Alex", due: "2026-05-10", category: "Stakeholder" },
  { title: "Nudge E.ON retrofit data workstream on open actions", owner: "Sam", due: "2026-05-08", category: "Workstream" },
  { title: "Book rooms for June staff gathering", owner: "Morgan", due: "2026-05-13", category: "Event" },
  { title: "Review executive hotel receipt extraction", owner: "Priya", due: "2026-05-14", category: "Expense", restricted: true },
  { title: "Renew cyber insurance quote pack", owner: "Alex", due: "2026-05-17", category: "Business admin" }
];

const people = [
  { name: "Marta Ruiz", type: "Onboarding", date: "Starts 20 May", items: "Laptop ordered, Google Workspace pending, payroll form received" },
  { name: "Leon Patel", type: "Offboarding", date: "Leaves 31 May", items: "Access removal scheduled, equipment return label needed" },
  { name: "Nina Walsh", type: "Learning", date: "Due 24 May", items: "Book Retrofit Academy training cohort" }
];

const payroll = [
  { label: "Starter: Marta Ruiz", status: "Approved", amount: "May payroll" },
  { label: "Expense reimbursement: CEO", status: "Needs receipt check", amount: "£286.40" },
  { label: "Leaver: Leon Patel", status: "Draft", amount: "Final pay" }
];

const stakeholders = [
  { org: "DESNZ", contact: "Policy team", owner: "Alex", next: "Follow-up due 10 May", notes: "Track roundtable actions and consultation response ownership." },
  { org: "Ofgem", contact: "Regulatory affairs", owner: "Priya", next: "Next touchpoint 16 May", notes: "Maintain evidence log and update senior leadership before call." },
  { org: "E.ON", contact: "Partnership office", owner: "Sam", next: "Weekly review Fridays", notes: "Five workstreams need open-action visibility and escalation notes." },
  { org: "Warm Homes", contact: "Funding programme", owner: "Morgan", next: "Awaiting email", notes: "Record grant milestones, documents requested, and submission dates." },
  { org: "Retrofit Academy", contact: "Training lead", owner: "Nina", next: "Book cohort 24 May", notes: "Coordinate L&D places and attendance confirmation." },
  { org: "ENA", contact: "Industry liaison", owner: "Alex", next: "Map contacts", notes: "Build department map and capture relationship owners." }
];

const workstreams = [
  { name: "Retrofit data", owner: "Sam", tasks: ["Confirm latest dataset owner", "Close schema questions", "Send Friday status note"] },
  { name: "Customer journey", owner: "Morgan", tasks: ["Capture blocker from E.ON", "Update action log"] },
  { name: "Funding route", owner: "Alex", tasks: ["DESNZ dependency check", "Warm Homes next-action review"] },
  { name: "Delivery ops", owner: "Priya", tasks: ["Supplier insurance check", "Laptop procurement status"] },
  { name: "Reporting", owner: "Nina", tasks: ["Draft leadership digest", "Collect RAG updates"] }
];

const eventItems = [
  { label: "Collect attendee travel preferences", owner: "Morgan", done: true },
  { label: "Book international flights", owner: "Morgan", done: false },
  { label: "Confirm hotel rooming list", owner: "Priya", done: false },
  { label: "Send meal choices to venue", owner: "Alex", done: false },
  { label: "Prepare senior leadership agenda", owner: "Sam", done: true }
];

const budgets = [
  { label: "Flights", spent: 4200, budget: 6000 },
  { label: "Hotels", spent: 5100, budget: 7000 },
  { label: "Trains", spent: 1300, budget: 2200 },
  { label: "Meals", spent: 1850, budget: 3000 }
];

const expenses = [
  { title: "Hotel Aurora", meta: "£286.40 · 6 May · Accommodation", status: "Ready for approval" },
  { title: "LNER", meta: "£94.20 · 7 May · Train", status: "Needs project code" },
  { title: "Team dinner", meta: "£418.10 · 7 May · Meals", status: "Policy check" }
];

const byId = (id) => document.getElementById(id);

function parseDate(value) {
  return new Date(`${value}T12:00:00`);
}

function daysUntil(value) {
  return Math.ceil((parseDate(value) - today) / 86400000);
}

function taskStatus(task) {
  const days = daysUntil(task.due);
  if (days < 0) return ["Overdue", "overdue"];
  if (days <= 7) return ["Due this week", "week"];
  return ["On track", "done"];
}

function formatDate(value) {
  return parseDate(value).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = icons[el.dataset.icon] || "";
  });
}

function renderMetrics() {
  byId("metric-overdue").textContent = tasks.filter((task) => daysUntil(task.due) < 0).length;
  byId("metric-week").textContent = tasks.filter((task) => daysUntil(task.due) >= 0 && daysUntil(task.due) <= 7).length;
  byId("metric-stakeholders").textContent = stakeholders.length;
  byId("metric-restricted").textContent = tasks.filter((task) => task.restricted).length;
}

function renderOwnerFilter() {
  const filter = byId("owner-filter");
  const owners = [...new Set(tasks.map((task) => task.owner))].sort();
  filter.innerHTML = '<option value="all">All owners</option>' + owners.map((owner) => `<option>${owner}</option>`).join("");
}

function renderTasks() {
  const selectedOwner = byId("owner-filter").value || "all";
  const visibleTasks = tasks.filter((task) => selectedOwner === "all" || task.owner === selectedOwner);
  byId("task-list").innerHTML = visibleTasks.map((task) => {
    const [label, tone] = taskStatus(task);
    return `
      <article class="task-row">
        <div>
          <p class="task-title">${task.restricted ? '<span class="icon" data-icon="lock"></span>' : ""}${task.title}</p>
          <div class="task-meta">
            <span>${task.category}</span>
            <span>Owner: ${task.owner}</span>
            <span>Due ${formatDate(task.due)}</span>
          </div>
        </div>
        <span class="status ${tone}">${label}</span>
        <button class="nudge-button" type="button" data-nudge="${task.owner}">Nudge</button>
      </article>
    `;
  }).join("");
  renderIcons(byId("task-list"));
}

function renderPeople() {
  byId("people-list").innerHTML = people.map((person) => `
    <article class="record">
      <p class="record-title">${person.name}<span class="tag">${person.type}</span></p>
      <div class="record-meta"><span>${person.date}</span><span>${person.items}</span></div>
    </article>
  `).join("");

  byId("payroll-list").innerHTML = payroll.map((item) => `
    <article class="record">
      <div>
        <p class="record-title"><span class="icon" data-icon="lock"></span>${item.label}</p>
        <div class="record-meta"><span>${item.amount}</span></div>
      </div>
      <span class="status week">${item.status}</span>
    </article>
  `).join("");
  renderIcons(byId("payroll-list"));
}

function renderStakeholders() {
  const query = byId("stakeholder-search").value.toLowerCase();
  const filtered = stakeholders.filter((stakeholder) => {
    return [stakeholder.org, stakeholder.contact, stakeholder.owner, stakeholder.notes].join(" ").toLowerCase().includes(query);
  });
  byId("stakeholder-grid").innerHTML = filtered.map((stakeholder) => `
    <article class="stakeholder-card">
      <h3>${stakeholder.org}</h3>
      <p>${stakeholder.notes}</p>
      <div class="contact-strip">
        <span class="tag">${stakeholder.contact}</span>
        <span class="tag">${stakeholder.owner}</span>
        <span class="tag">${stakeholder.next}</span>
      </div>
    </article>
  `).join("");
}

function renderWorkstreams() {
  byId("workstream-board").innerHTML = workstreams.map((stream) => `
    <article class="workstream-card">
      <div>
        <h3>${stream.name}</h3>
        <p>Internal owner: ${stream.owner}</p>
      </div>
      ${stream.tasks.map((task, index) => `
        <div class="mini-task">
          <strong>${task}</strong>
          <span class="status ${index === 0 ? "week" : "done"}">${index === 0 ? "Needs nudge" : "Tracked"}</span>
        </div>
      `).join("")}
    </article>
  `).join("");
}

function renderEvents() {
  byId("event-checklist").innerHTML = eventItems.map((item, index) => `
    <label class="check-row">
      <input type="checkbox" data-event-index="${index}" ${item.done ? "checked" : ""}>
      <span>${item.label}</span>
      <span class="tag">${item.owner}</span>
    </label>
  `).join("");

  byId("budget-bars").innerHTML = budgets.map((item) => {
    const percent = Math.min(Math.round((item.spent / item.budget) * 100), 100);
    return `
      <div class="budget-item">
        <div class="budget-label">
          <strong>${item.label}</strong>
          <span>£${item.spent.toLocaleString()} / £${item.budget.toLocaleString()}</span>
        </div>
        <div class="bar"><span style="width:${percent}%"></span></div>
      </div>
    `;
  }).join("");
}

function renderExpenses() {
  byId("expense-list").innerHTML = expenses.map((expense) => `
    <article class="record">
      <p class="record-title">${expense.title}<span class="tag">${expense.status}</span></p>
      <div class="record-meta"><span>${expense.meta}</span></div>
    </article>
  `).join("");
}

function renderDigest() {
  const digest = byId("digest-panel");
  const overdue = tasks.filter((task) => daysUntil(task.due) < 0);
  const dueSoon = tasks.filter((task) => daysUntil(task.due) >= 0 && daysUntil(task.due) <= 3);
  byId("digest-list").innerHTML = [
    ...overdue.map((task) => `${task.owner}: ${task.title} is overdue and should be escalated today.`),
    ...dueSoon.map((task) => `${task.owner}: ${task.title} is due by ${formatDate(task.due)}.`),
    "Payroll export should remain restricted to approved HR and finance users.",
    "E.ON workstream owners should receive a Friday digest with open actions."
  ].map((line) => `<li>${line}</li>`).join("");
  digest.hidden = false;
}

function addTemplate(template) {
  const templates = {
    onboarding: [
      { title: "Order laptop for new starter", owner: "Morgan", due: "2026-05-15", category: "People", restricted: true },
      { title: "Create software access checklist", owner: "Priya", due: "2026-05-16", category: "People", restricted: true }
    ],
    payroll: [
      { title: "Collect payroll approvals for monthly export", owner: "Priya", due: "2026-05-20", category: "People", restricted: true }
    ],
    event: [
      { title: "Confirm staff gathering travel requirements", owner: "Morgan", due: "2026-05-18", category: "Event" },
      { title: "Send accommodation shortlist to leadership", owner: "Alex", due: "2026-05-19", category: "Event" }
    ]
  };
  tasks.push(...templates[template]);
  renderOwnerFilter();
  renderMetrics();
  renderTasks();
  showToast("Workflow tasks generated and added to the queue.");
}

function bindEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".section").forEach((section) => section.classList.remove("active"));
      button.classList.add("active");
      byId(button.dataset.section).classList.add("active");
      byId("page-title").textContent = button.textContent.trim() === "Overview" ? "Operations command center" : button.textContent.trim();
    });
  });

  byId("owner-filter").addEventListener("change", renderTasks);
  byId("stakeholder-search").addEventListener("input", renderStakeholders);
  byId("digest-button").addEventListener("click", renderDigest);
  document.querySelector(".close-digest").addEventListener("click", () => byId("digest-panel").hidden = true);
  byId("new-task-button").addEventListener("click", () => byId("task-dialog").showModal());

  byId("save-task").addEventListener("click", () => {
    if (!byId("task-title").value.trim()) return;
    tasks.push({
      title: byId("task-title").value.trim(),
      owner: byId("task-owner").value,
      due: byId("task-due").value,
      category: byId("task-category").value,
      restricted: byId("task-category").value === "People"
    });
    renderOwnerFilter();
    renderMetrics();
    renderTasks();
    showToast("Task added to the operational queue.");
  });

  document.addEventListener("click", (event) => {
    const nudge = event.target.closest("[data-nudge]");
    if (nudge) showToast(`Nudge drafted for ${nudge.dataset.nudge}.`);

    const template = event.target.closest("[data-template]");
    if (template) addTemplate(template.dataset.template);
  });

  byId("nudge-overdue").addEventListener("click", () => showToast("Drafted nudges for every overdue or at-risk E.ON action."));
  byId("export-payroll").addEventListener("click", () => showToast("Payroll CSV export prepared with restricted access controls."));
  byId("scan-receipt").addEventListener("click", () => showToast("Receipt scanned: vendor, date, total, and category extracted."));
}

function init() {
  renderIcons();
  renderOwnerFilter();
  renderMetrics();
  renderTasks();
  renderPeople();
  renderStakeholders();
  renderWorkstreams();
  renderEvents();
  renderExpenses();
  bindEvents();
}

init();
