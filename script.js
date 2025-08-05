const config = {
  apiBaseUrl: 'http://localhost:5500/api', // Portul tău Django
  defaultCountry: 'RO',
  chartColors: {
    cases: '#4e73df',
    deaths: '#e74a3b',
    recovered: '#1cc88a'
  }
};

// ===============================
// Traduceri
const translations = {
  ro: {
    pageTitle: "COVID-19 Tracker",
    mainTitle: "COVID-19 Tracker 🦠",
    navHome: "Acasă",
    navAbout: "Despre COVID-19",
    statsTitle: "Statistici COVID-19",
    selectLabel: "Selectează o țară:",
    globalOption: "Global",
    cases: "Cazuri:",
    deaths: "Decese:",
    recovered: "Recuperați:",
    mapTitle: "Hartă COVID-19",
    symptomTitle: "Test Simptomatic COVID-19",
    symptomFever: "Febră",
    symptomCough: "Tuse seacă",
    symptomBreath: "Dificultăți de respirație",
    symptomMuscle: "Dureri musculare",
    symptomFatigue: "Oboseală",
    symptomLoss: "Pierderea gustului/mirosului",
    symptomNausea: "Greață sau diaree",
    aboutTitle: "Despre COVID-19",
    aboutWhat: "Ce este COVID-19?",
    aboutWhatText: "COVID-19 este o boală infecțioasă cauzată de virusul SARS-CoV-2...",
    aboutProtect: "Cum te poți proteja?",
    aboutMask: "Poartă mască în spațiile aglomerate.",
    aboutHands: "Spală-te frecvent pe mâini cu apă și săpun.",
    aboutContact: "Evita contactul apropiat cu persoane bolnave.",
    aboutDistance: "Respectă distanțarea socială.",
    aboutVaccine: "Vaccinează-te pentru protecție suplimentară.",
    aboutVaccineTitle: "Despre vaccinuri",
    aboutVaccineText: "Vaccinurile împotriva COVID-19 s-au dovedit a fi eficiente..."
  },
  en: {
    pageTitle: "COVID-19 Tracker",
    mainTitle: "COVID-19 Tracker 🦠",
    navHome: "Home",
    navAbout: "About COVID-19",
    statsTitle: "COVID-19 Statistics",
    selectLabel: "Select a country:",
    globalOption: "Global",
    cases: "Cases:",
    deaths: "Deaths:",
    recovered: "Recovered:",
    mapTitle: "COVID-19 Map",
    symptomTitle: "COVID-19 Symptom Checker",
    symptomFever: "Fever",
    symptomCough: "Dry cough",
    symptomBreath: "Shortness of breath",
    symptomMuscle: "Muscle pain",
    symptomFatigue: "Fatigue",
    symptomLoss: "Loss of taste/smell",
    symptomNausea: "Nausea or diarrhea",
    aboutTitle: "About COVID-19",
    aboutWhat: "What is COVID-19?",
    aboutWhatText: "COVID-19 is an infectious disease caused by the SARS-CoV-2 virus...",
    aboutProtect: "How can you protect yourself?",
    aboutMask: "Wear a mask in crowded places.",
    aboutHands: "Wash your hands frequently with soap and water.",
    aboutContact: "Avoid close contact with sick people.",
    aboutDistance: "Respect social distancing.",
    aboutVaccine: "Get vaccinated for extra protection.",
    aboutVaccineTitle: "About vaccines",
    aboutVaccineText: "COVID-19 vaccines have proven effective in preventing severe illness..."
  }
};

function applyTranslations(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'option') {
        el.value = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });
  document.title = translations[lang].pageTitle;
}

// ===============================
// Dark Mode Toggle
const darkToggle = document.getElementById('toggle-dark');
if (darkToggle) {
  darkToggle.addEventListener('change', function () {
    document.body.classList.toggle('dark', this.checked);
  });
}

// ===============================
// Back to Top Button
const backToTopBtn = document.getElementById("back-to-top");
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===============================
// Test simptomatic
const symptomForm = document.getElementById("symptom-form");
const scoreFill = document.getElementById("score-fill");
const riskLevel = document.getElementById("risk-level");

if (symptomForm && scoreFill && riskLevel) {
  symptomForm.addEventListener("change", () => {
    let totalScore = 0;
    document.querySelectorAll("#symptom-form input:checked").forEach(input => {
      totalScore += parseInt(input.value);
    });

    const maxScore = 12;
    const percentage = Math.min(100, (totalScore / maxScore) * 100);
    scoreFill.style.width = percentage + "%";

    if (totalScore <= 2) {
      scoreFill.style.backgroundColor = "#28a745";
      riskLevel.textContent = "🟢 Risc scăzut. Monitorizează-te.";
      riskLevel.style.color = "#28a745";
    } else if (totalScore <= 5) {
      scoreFill.style.backgroundColor = "#ffc107";
      riskLevel.textContent = "🟠 Risc moderat. Ia legătura cu medicul.";
      riskLevel.style.color = "#ffc107";
    } else {
      scoreFill.style.backgroundColor = "#dc3545";
      riskLevel.textContent = "🔴 Risc ridicat! Sună medicul sau 112.";
      riskLevel.style.color = "#dc3545";
    }
  });
}

// ===============================
// Chart COVID
let covidChart;
function createChart(cases, deaths, recovered) {
  const ctx = document.getElementById('covid-chart').getContext('2d');
  if (covidChart) covidChart.destroy();
  covidChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Cazuri', 'Decese', 'Recuperați'],
      datasets: [{
        label: 'Statistici COVID-19',
        data: [cases, deaths, recovered],
        backgroundColor: ['#007BFF', '#dc3545', '#28a745'],
        borderColor: ['#0056b3', '#a71d2a', '#1e7e34'],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// ===============================
// Load countries din backend
let countriesCache = null;

async function loadCountries() {
  const select = document.getElementById('country-select');
  if (!select) {
    console.error('Elementul #country-select lipsește!');
    return;
  }

  try {
    const response = await fetch('http://localhost:8000/api/countries/');
    const rawText = await response.text();
    
    // Debug critical
    console.log('Răspuns API brut:', rawText);
    
    const countries = JSON.parse(rawText);
    console.log('Țări parsate:', countries);

    // Golește dropdown-ul
    select.innerHTML = '';
    
    // Adaugă opțiunea implicită
    const defaultOption = new Option('-- Selectează --', '');
    select.add(defaultOption);
    
    // Completează dropdown-ul
    countries.forEach(country => {
      console.log('Adaugă țară:', country); // Debug pentru fiecare țară
      const option = new Option(
        country.name || 'Necunoscută',
        country.code || ''
      );
      select.add(option);
    });
    
    console.log('Dropdown populat cu succes!');
    
  } catch (error) {
    console.error('Eroare completă:', {
      message: error.message,
      stack: error.stack,
      responseText: rawText || 'N/A'
    });
  }
}

function populateCountrySelect(select, countries) {
  select.innerHTML = `
    <option value="global">${translations[lang].globalOption}</option>
    ${countries.map(c => `
      <option value="${c.code}" ${c.code === config.defaultCountry ? 'selected' : ''}>
        ${c.name}
      </option>
    `).join('')}
  `;
}

// Funcția pentru încărcarea statisticilor (actualizată)
async function loadCountryStats(countryCode) {
  try {
    // Afișează loading state
    ['cases', 'deaths', 'recovered'].forEach(id => {
      document.getElementById(id).textContent = 'Loading...';
    });

    const response = await fetch(`http://localhost:8000/api/stats/${countryCode}/`);
    if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
    
    const data = await response.json();
    
    // Actualizează UI
    document.getElementById('cases').textContent = data.cases.toLocaleString();
    document.getElementById('deaths').textContent = data.deaths.toLocaleString();
    document.getElementById('recovered').textContent = data.recovered.toLocaleString();
    
  } catch (error) {
    console.error('Eroare:', error);
    document.getElementById('cases').textContent = 'Eroare';
  }
}



// Exemplu de utilizare:
document.getElementById('country-select').addEventListener('change', (e) => {
    if (e.target.value && e.target.value !== 'global') {
      loadCountryStats(e.target.value);
    }
  });


// Inițializare la încărcarea paginii
window.addEventListener('DOMContentLoaded', async () => {
  await loadCountries(); // Încarcă inițial țările
  
  // Alege prima țară din dropdown (dacă există)
  const select = document.getElementById('country-select');
  if (select.options.length > 0 && select.value) {
    await loadCountryStats(select.value);
  }
});

// ===============================
// Fetch COVID data din backend
async function fetchCountryStats(countryCode) {
  const statsContainer = document.getElementById('stats-container');
  statsContainer.innerHTML = '<div class="loading-spinner"></div>';
  
  try {
    const response = await fetch(`http://localhost:8000/api/stats/${countryCode}/`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const data = await response.json();
    
    // Actualizează UI
    statsContainer.innerHTML = `
      <div class="stat-card cases">
        <h3>${translations[currentLang].cases}</h3>
        <p>${data.cases.toLocaleString()}</p>
      </div>
      <div class="stat-card deaths">
        <h3>${translations[currentLang].deaths}</h3>
        <p>${data.deaths.toLocaleString()}</p>
      </div>
      <div class="stat-card recovered">
        <h3>${translations[currentLang].recovered}</h3>
        <p>${data.recovered.toLocaleString()}</p>
      </div>
    `;
    
    // Actualizează graficul (dacă există)
    if (window.covidChart) {
      updateChart(data.cases, data.deaths, data.recovered);
    }
    
  } catch (error) {
    console.error('Eroare la preluarea statisticilor:', error);
    statsContainer.innerHTML = `<p class="error">${translations[currentLang].errorLoadingStats}</p>`;
  }
}

function updateUI(data) {
  document.getElementById('cases').textContent = data.cases?.toLocaleString() ?? '-';
  document.getElementById('deaths').textContent = data.deaths?.toLocaleString() ?? '-';
  document.getElementById('recovered').textContent = data.recovered?.toLocaleString() ?? '-';
}

function updateChart(data) {
  const ctx = document.getElementById('covid-chart');
  if (!ctx) return;

  if (!window.covidChart) {
    window.covidChart = initChart(ctx);
  }

  covidChart.data.datasets[0].data = [data.cases, data.deaths, data.recovered];
  covidChart.update();
}

function initChart(ctx) {
  return new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [translations[lang].cases, translations[lang].deaths, translations[lang].recovered],
      datasets: [{
        label: translations[lang].statsTitle,
        data: [0, 0, 0],
        backgroundColor: [
          config.chartColors.cases,
          config.chartColors.deaths,
          config.chartColors.recovered
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// ===============================
// Dropdown schimbare țară
const countrySelect = document.getElementById('country-select');
if (countrySelect) {
  countrySelect.addEventListener('change', (e) => {
    const selectedCountry = e.target.value;
    fetchCovidData(selectedCountry);
  });
}

// ===============================
// La încărcare pagină
document.addEventListener("DOMContentLoaded", function () {
  loadCountries();
  fetchCovidData(); // sau cod implicit
  // orice altceva la inițializare
});

// ===============================
// Select limbă
const languagePicker = document.getElementById('language-picker');
const savedLang = localStorage.getItem('lang') || 'ro';
if (languagePicker) languagePicker.value = savedLang;
applyTranslations(savedLang);

if (languagePicker) {
  languagePicker.addEventListener('change', (e) => {
    const selectedLang = e.target.value;
    localStorage.setItem('lang', selectedLang);
    applyTranslations(selectedLang);
  });
}
