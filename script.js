const form = document.getElementById("performanceForm");
const tableBody = document.querySelector("#performanceTable tbody");

let staffData = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("staffName").value;
  const sales = parseFloat(document.getElementById("sales").value);
  const target = parseFloat(document.getElementById("targets").value);
  const score = parseFloat(document.getElementById("customerScore").value);

  const performancePercent = ((sales / target) * 0.7 + (score / 100) * 0.3) * 100;
  const performance = performancePercent.toFixed(2);

  staffData.push({ name, sales, target, score, performance });
  updateTable();
  updateChart();

  form.reset();
});

function updateTable() {
  tableBody.innerHTML = "";
  staffData.forEach((s) => {
    const row = `
      <tr>
        <td>${s.name}</td>
        <td>${s.sales}</td>
        <td>${s.target}</td>
        <td>${s.score}</td>
        <td>${s.performance}%</td>
      </tr>`;
    tableBody.innerHTML += row;
  });
}

let chart;
function updateChart() {
  const labels = staffData.map((s) => s.name);
  const data = staffData.map((s) => s.performance);

  const ctx = document.getElementById("performanceChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Performance %",
        data,
        backgroundColor: "#00b4d8",
        borderRadius: 8,
      }],
    },
    options: {
      scales: {
        y: { beginAtZero: true, max: 100 },
      },
      plugins: {
        legend: { display: false },
        title: { display: true, text: "Staff Performance Chart", color: "#fff" },
      },
    },
  });
}