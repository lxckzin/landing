window.addEventListener("scroll", function () {
  const btn = document.querySelector(".btn-top");
  if (window.scrollY > 500) {
    btn.classList.add("show");
  } else {
    btn.classList.remove("show");
  }
});

AOS.init();
const ctx = document.getElementById("graficoRoubos");

new Chart(ctx, {
type: "bar",
data: {
  labels: ["2019", "2020", "2021", "2022", "2023"],
  datasets: [{
    label: "Roubos de pneus (em unidades)",
    data: [1200, 1350, 1480, 1600, 1900],
    backgroundColor: "#1e90ff"

  }]
},
options: {
  responsive: true,
  plugins: {
    legend: {
      display: true
    },
    title: {
      display: true,
      text: "Aumento dos Roubos de Pneus no Brasil"
    }
  }
}
});

const toggleButton = document.getElementById('toggle-theme');

toggleButton.addEventListener('click', () => {
document.body.classList.toggle('light-mode');
const icon = toggleButton.querySelector('i');

if (document.body.classList.contains('light-mode')) {
  icon.classList.remove('fa-sun');
  icon.classList.add('fa-moon');
} else {
  icon.classList.remove('fa-moon');
  icon.classList.add('fa-sun');
}
});