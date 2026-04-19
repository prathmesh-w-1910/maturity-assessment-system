// DOM Elements
const themeToggle = document.querySelector(".toggle-slider")
const sliders = document.querySelectorAll(".slider")
const parameterValues = document.querySelectorAll('[id$="-value"]')
const assessmentForm = document.getElementById("assessment-form")
const resultsModal = document.getElementById("results-modal")
const closeModal = document.querySelector(".close-modal")
const companiesGrid = document.getElementById("companies-grid")
const companySearch = document.getElementById("company-search")
const filterOptions = document.querySelectorAll(".filter-options input")
const sortOptions = document.querySelectorAll(".sort-options input")

// Sample company data
const companies = [
  {
    name: "Tesla Motors",
    logo: "assets/companies/tesla.svg",
    industry: "Automotive",
    score: 4.8,
    rank: "#1 in Automotive",
  },
  {
    name: "Siemens",
    logo: "assets/companies/siemens.svg",
    industry: "Electronics",
    score: 4.7,
    rank: "#1 in Electronics",
  },
  {
    name: "Boeing",
    logo: "assets/companies/boeing.svg",
    industry: "Aerospace",
    score: 4.6,
    rank: "#1 in Aerospace",
  },
  {
    name: "Pfizer",
    logo: "assets/companies/pfizer.svg",
    industry: "Pharmaceutical",
    score: 4.5,
    rank: "#1 in Pharmaceutical",
  },
  {
    name: "Toyota",
    logo: "assets/companies/toyota.svg",
    industry: "Automotive",
    score: 4.4,
    rank: "#2 in Automotive",
  },
  {
    name: "General Electric",
    logo: "assets/companies/ge.svg",
    industry: "Electronics",
    score: 4.3,
    rank: "#2 in Electronics",
  },
  {
    name: "Airbus",
    logo: "assets/companies/airbus.svg",
    industry: "Aerospace",
    score: 4.2,
    rank: "#2 in Aerospace",
  },
  {
    name: "Johnson & Johnson",
    logo: "assets/companies/jnj.svg",
    industry: "Pharmaceutical",
    score: 4.1,
    rank: "#2 in Pharmaceutical",
  },
  {
    name: "Procter & Gamble",
    logo: "assets/companies/pg.svg",
    industry: "Consumer Goods",
    score: 4.0,
    rank: "#1 in Consumer Goods",
  },
  {
    name: "Unilever",
    logo: "assets/companies/unilever.svg",
    industry: "Consumer Goods",
    score: 3.9,
    rank: "#2 in Consumer Goods",
  },
  {
    name: "Ford",
    logo: "assets/companies/ford.svg",
    industry: "Automotive",
    score: 3.8,
    rank: "#3 in Automotive",
  },
  {
    name: "Philips",
    logo: "assets/companies/philips.svg",
    industry: "Electronics",
    score: 3.7,
    rank: "#3 in Electronics",
  },
]

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  // Initialize theme
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode")
  }

  // Initialize sliders
  sliders.forEach((slider) => {
    const valueDisplay = document.getElementById(`${slider.id}-value`)
    valueDisplay.textContent = slider.value

    slider.addEventListener("input", () => {
      valueDisplay.textContent = slider.value
    })
  })

  // Load companies
  loadCompanies(companies)

  // Initialize event listeners
  initEventListeners()
})

// Event Listeners
function initEventListeners() {
  // Theme toggle
  themeToggle.addEventListener("click", toggleTheme)

  // Form submission
  assessmentForm.addEventListener("submit", handleFormSubmit)

  // Modal close
  closeModal.addEventListener("click", () => {
    resultsModal.style.display = "none"
  })

  // Company search
  companySearch.addEventListener("input", filterCompanies)

  // Filter and sort options
  filterOptions.forEach((option) => {
    option.addEventListener("change", filterCompanies)
  })

  sortOptions.forEach((option) => {
    option.addEventListener("change", filterCompanies)
  })
}

// Toggle theme between light and dark
function toggleTheme() {
  document.body.classList.toggle("dark-mode")

  // Save theme preference
  const isDarkMode = document.body.classList.contains("dark-mode")
  localStorage.setItem("theme", isDarkMode ? "dark" : "light")
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault()

  // Show loading modal
  resultsModal.style.display = "flex"

  // Collect form data
  const formData = new FormData(assessmentForm)
  const assessmentData = {
    companyName: formData.get("company-name"),
    industry: formData.get("industry"),
    companySize: formData.get("company-size"),
    email: formData.get("email"),
    parameters: {
      automation: Number.parseInt(formData.get("param1")),
      iot: Number.parseInt(formData.get("param2")),
      ai: Number.parseInt(formData.get("param3")),
      bigData: Number.parseInt(formData.get("param4")),
      cloud: Number.parseInt(formData.get("param5")),
      cybersecurity: Number.parseInt(formData.get("param6")),
      additive: Number.parseInt(formData.get("param7")),
      digitalTwin: Number.parseInt(formData.get("param8")),
      materials: Number.parseInt(formData.get("param9")),
      maintenance: Number.parseInt(formData.get("param10")),
    },
  }

  // Store assessment data in localStorage for results page
  localStorage.setItem("assessmentData", JSON.stringify(assessmentData))

  // Simulate API call delay
  setTimeout(() => {
    // Redirect to results page
    window.location.href = "results.html"
  }, 2000)
}

// Load companies into the grid
function loadCompanies(companiesData) {
  companiesGrid.innerHTML = ""

  companiesData.forEach((company) => {
    const companyCard = document.createElement("div")
    companyCard.className = "company-card"
    companyCard.dataset.industry = company.industry.toLowerCase()

    companyCard.innerHTML = `
            <div class="company-logo">
                <img src="${company.logo}" alt="${company.name} Logo">
            </div>
            <div class="company-info">
                <h3 class="company-name">${company.name}</h3>
                <div class="company-industry">${company.industry}</div>
                <div class="company-score">
                    <div class="score-circle">${company.score}</div>
                    <div class="score-details">
                        <div class="score-label">Maturity Score</div>
                        <div class="score-rank">${company.rank}</div>
                    </div>
                </div>
            </div>
        `

    companiesGrid.appendChild(companyCard)
  })
}

// Filter and sort companies
function filterCompanies() {
  const searchTerm = companySearch.value.toLowerCase()
  const activeFilters = Array.from(filterOptions)
    .filter((option) => option.checked)
    .map((option) => option.value)

  const sortValue = Array.from(sortOptions).find((option) => option.checked)?.value || "score-high"

  // Filter companies
  const filteredCompanies = companies.filter((company) => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm)
    const matchesFilter = activeFilters.includes(company.industry.toLowerCase())

    return matchesSearch && matchesFilter
  })

  // Sort companies
  filteredCompanies.sort((a, b) => {
    switch (sortValue) {
      case "score-high":
        return b.score - a.score
      case "score-low":
        return a.score - b.score
      case "name-asc":
        return a.name.localeCompare(b.name)
      case "name-desc":
        return b.name.localeCompare(a.name)
      default:
        return 0
    }
  })

  // Update the grid
  loadCompanies(filteredCompanies)
}

// Generate placeholder SVG for company logos
function generatePlaceholderLogo(name) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
  const colors = ["#3a86ff", "#ff006e", "#8338ec", "#fb5607", "#ffbe0b"]
  const randomColor = colors[Math.floor(Math.random() * colors.length)]

  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f8f9fa'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='35' font-weight='bold' text-anchor='middle' dominant-baseline='middle' fill='${randomColor.replace("#", "%23")}'%3E${initials}%3C/text%3E%3C/svg%3E`
}

