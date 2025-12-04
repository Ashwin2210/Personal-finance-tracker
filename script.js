let entries = JSON.parse(localStorage.getItem("entries")) || [];
let filter = "all";

function addEntry() {
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  const date = document.getElementById("date").value;
  const note = document.getElementById("note").value;

  if (!amount || !date) return alert("Enter amount and date!");

  const entry = { amount, type, date, note };
  entries.push(entry);
  localStorage.setItem("entries", JSON.stringify(entries));
  render();

  // clear form
  document.getElementById("amount").value = "";
  document.getElementById("date").value = "";
  document.getElementById("note").value = "";
}

function setFilter(f) {
  filter = f;
  render();
}

function deleteEntry(index) {
  if (confirm("Are you sure you want to delete this entry?")) {
    entries.splice(index, 1);
    localStorage.setItem("entries", JSON.stringify(entries));
    render();
  }
}

function filterEntries() {
  if (filter === "all") return entries;

  const today = new Date();
  return entries.filter(e => {
    const d = new Date(e.date);

    if (filter === "daily") {
      return d.toDateString() === today.toDateString();
    }
    if (filter === "weekly") {
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6); // Saturday
      return d >= startOfWeek && d <= endOfWeek;
    }
    if (filter === "monthly") {
      return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    }
    if (filter === "yearly") {
      return d.getFullYear() === today.getFullYear();
    }
    return true;
  });
}

function render() {
  const tbody = document.getElementById("entries");
  tbody.innerHTML = "";

  let totalIn = 0, totalOut = 0;

  const filtered = filterEntries();

  filtered.forEach((e, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${e.date}</td>
      <td>${e.type}</td>
      <td>${e.amount}</td>
      <td>${e.note}</td>
      <td><button class="delete-btn" onclick="deleteEntry(${index})">Delete</button></td>
    `;
    tbody.appendChild(row);

    if (e.type === "in") totalIn += e.amount;
    else totalOut += e.amount;
  });

  document.getElementById("totalIn").textContent = totalIn;
  document.getElementById("totalOut").textContent = totalOut;
  document.getElementById("balance").textContent = totalIn - totalOut;
}

render();
