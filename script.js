let matches = [];
let players = [];
let topScorers = [];

async function loadData() {
  const m = await fetch("matches.json");
  matches = await m.json();
  const p = await fetch("players.json");
  players = await p.json();
  topScorers = [...players]
    .sort((a, b) => b.goals - a.goals)
    .slice(0, 10)
    .map((p, i) => ({ rank: i + 1, ...p }));
  renderMatches();
  renderPlayers();
  renderTop();
}

function setActiveSection(hash) {
  const target = (hash || location.hash || "#home").replace("#", "");
  document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
  const el = document.getElementById(target);
  if (el) {
    el.classList.add("active");
    el.scrollIntoView({ behavior: "smooth" });
  }
  document.querySelectorAll(".nav-link").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === `#${target}`)
  );
}

function unique(arr, key) {
  return [...new Set(arr.map((x) => x[key]))];
}

function populateSelect(el, values) {
  el.innerHTML = '<option value="">All</option>' + values.map((v) => `<option>${v}</option>`).join("");
}

function renderMatches() {
  populateSelect(document.getElementById("matchLeague"), unique(matches, "league"));
  const search = document.getElementById("matchSearch").value.toLowerCase();
  const league = document.getElementById("matchLeague").value;
  const type = document.getElementById("matchType").value;
  const sortBy = document.getElementById("matchSort").value;
  let rows = matches.filter((m) => {
    const hay = (m.home + " " + m.away + " " + m.league).toLowerCase();
    return (
      (!search || hay.includes(search)) &&
      (!league || m.league === league) &&
      (!type || m.type === type)
    );
  });
  rows.sort((a, b) =>
    sortBy === "dateAsc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)
  );
  document.getElementById("matchesTable").innerHTML = rows
    .map(
      (m) =>
        `<tr><td>${m.date}</td><td>${m.home} vs ${m.away}</td><td>${m.league}</td><td>${m.type}</td><td>${m.score}</td></tr>`
    )
    .join("");
}

function renderPlayers() {
  populateSelect(document.getElementById("playerTeam"), unique(players, "team"));
  const q = document.getElementById("playerSearch").value.toLowerCase();
  const t = document.getElementById("playerTeam").value;
  const s = document.getElementById("playerSort").value;
  let list = players.filter(
    (p) => (!q || (p.name + " " + p.team).toLowerCase().includes(q)) && (!t || p.team === t)
  );
  if (s === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (s === "goals") list.sort((a, b) => b.goals - a.goals);
  if (s === "age") list.sort((a, b) => a.age - b.age);
  document.getElementById("playersGrid").innerHTML = list
    .map(
      (p) => `
    <div class='col-md-4'>
      <div class='card p-2 player-card'>
        <img src='${p.img}' alt='${p.name}' class='card-img-top' />
        <div class='overlay'>
          <h5>${p.name}</h5>
          <p>${p.team}</p>
          <small>Age ${p.age} | Goals ${p.goals}</small>
        </div>
      </div>
    </div>`
    )
    .join("");
}

// function renderTop() {
//   document.getElementById("topList").innerHTML = topScorers
//     .map(
//       (p, i) => `
//     <div class='col-md-4' style="--animate-delay:${i * 0.15}s ">
//       <div class='card p-3'>
//         <h4>#${p.rank} ${p.name}</h4>
//         <p>${p.team}</p>
//         <small>Goals ${p.goals} | Age ${p.age}</small>
//       </div>
//     </div>`
//     )
//     .join("");
// }
function renderTop() {
  document.getElementById("topList").innerHTML = topScorers
    .map(
      (p) => `
    <tr>
      <td>#${p.rank}</td>
      <td>${p.name}</td>
      <td>${p.team}</td>
      <td>${p.goals}</td>
      <td>${p.age}</td>
    </tr>`
    )
    .join("");
}

// function setupFeedback() {
//   document.getElementById("feedbackForm").addEventListener("submit", (e) => {
//     e.preventDefault();
//     alert("Feedback submitted (not saved, client-side only).");
//     e.target.reset();
//   });
// }
function setupFeedback() {
  document.getElementById("feedbackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Feedback submitted (not saved, client-side only).");
    e.target.reset();
    // Close the modal after submission:
    const feedbackModal = bootstrap.Modal.getInstance(document.getElementById("feedbackModal"));
    if (feedbackModal) feedbackModal.hide();
  });
}

function initFilters() {
  ["matchSearch", "matchLeague", "matchType", "matchSort"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderMatches)
  );
  ["playerSearch", "playerTeam", "playerSort"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderPlayers)
  );
}

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("hashchange", () => setActiveSection(location.hash));
  setActiveSection(location.hash);
  setupFeedback();
  initFilters();
  loadData();
});
