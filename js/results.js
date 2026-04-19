
// DOM Elements
const themeToggle = document.querySelector(".toggle-slider")
const overallScoreElement = document.getElementById("overall-score")
const maturityLevelElement = document.getElementById("maturity-level")
const companyNameElement = document.getElementById("company-name")
const industryTypeElement = document.getElementById("industry-type")
const companySizeElement = document.getElementById("company-size")
const assessmentDateElement = document.getElementById("assessment-date")
const viewAllBtn = document.getElementById("view-all-btn")
const downloadReportBtn = document.getElementById("download-report")
const scheduleConsultationBtn = document.getElementById("schedule-consultation")
const shareResultsBtn = document.getElementById("share-results")
const retakeAssessmentBtn = document.getElementById("retake-assessment")
const heatmapParameterSelect = document.getElementById("heatmap-parameter")

// Charts
let dimensionsChart
let radarChart
let progressChart
let industryComparisonChart
let sectorHeatmapChart

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  // Initialize theme
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode")
  }

  // Get assessment data from localStorage
  const assessmentData = JSON.parse(localStorage.getItem("assessmentData")) || getDefaultAssessmentData()

  // Update company information
  updateCompanyInfo(assessmentData)

  // Calculate overall score
  const overallScore = calculateOverallScore(assessmentData.parameters)
  updateOverallScore(overallScore)

  // Initialize charts
  initCharts(assessmentData)

  // Initialize event listeners
  initEventListeners()
})

// Event Listeners
function initEventListeners() {
  // Theme toggle
  themeToggle.addEventListener("click", toggleTheme)

  // View all recommendations
  viewAllBtn.addEventListener("click", () => {
    alert("This would show all recommendations in a detailed view.")
  })

  // Download report
  downloadReportBtn.addEventListener("click", () => {
    // Show loading indicator
    downloadReportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...'
    downloadReportBtn.disabled = true

    // Use setTimeout to allow the UI to update before starting the PDF generation
    setTimeout(() => {
      generatePDF()

      // Reset button after PDF is generated
      downloadReportBtn.innerHTML = '<i class="fas fa-file-pdf"></i> Download Detailed Report'
      downloadReportBtn.disabled = false
    }, 500)
  })

  // Schedule consultation
  scheduleConsultationBtn.addEventListener("click", () => {
    alert("This would open a calendar to schedule a consultation with an expert.")
  })

  // Share results
  shareResultsBtn.addEventListener("click", () => {
    alert("This would open sharing options for your assessment results.")
  })

  // Retake assessment
  retakeAssessmentBtn.addEventListener("click", () => {
    window.location.href = "index.html#assessment"
  })

  // Heatmap parameter change
  heatmapParameterSelect.addEventListener("change", updateHeatmap)
}

// Function to generate and download PDF
function generatePDF() {
  try {
    const { jsPDF } = window.jspdf
    const doc = new jsPDF("p", "mm", "a4")

    // Get company info
    const companyName = companyNameElement.textContent
    const industryType = industryTypeElement.textContent
    const companySize = companySizeElement.textContent
    const assessmentDate = assessmentDateElement.textContent
    const overallScore = overallScoreElement.textContent
    const maturityLevel = maturityLevelElement.textContent

    // Add title
    doc.setFontSize(22)
    doc.setTextColor(41, 128, 185) // Primary blue color
    doc.text("Technical Maturity Assessment Report", 105, 20, { align: "center" })

    // Add company details
    doc.setFontSize(16)
    doc.setTextColor(0, 0, 0)
    doc.text(companyName, 105, 30, { align: "center" })

    doc.setFontSize(12)
    doc.text(`${industryType} | ${companySize}`, 105, 38, { align: "center" })
    doc.text(assessmentDate, 105, 44, { align: "center" })

    // Add overall score
    doc.setFontSize(14)
    doc.text("Overall Maturity Score:", 20, 60)
    doc.setFontSize(16)
    doc.setTextColor(41, 128, 185)
    doc.text(`${overallScore}/5 - ${maturityLevel}`, 80, 60)

    // Add section for dimension scores
    doc.setFontSize(14)
    doc.setTextColor(0, 0, 0)
    doc.text("Dimension Scores:", 20, 75)

    // Get parameter values from charts
    const parameters = [
      "Automation & Robotics",
      "Industry 4.0 & IoT",
      "AI & Machine Learning",
      "Big Data & Analytics",
      "Cloud & ERP",
      "Cybersecurity",
      "Additive Manufacturing",
      "Digital Twin",
      "Advanced Materials",
      "Predictive Maintenance",
    ]

    // Use chart data if available
    let scores = []
    if (dimensionsChart && dimensionsChart.data && dimensionsChart.data.datasets) {
      scores = dimensionsChart.data.datasets[0].data
    } else {
      // Fallback to random scores if chart data isn't available
      scores = Array(10)
        .fill(0)
        .map(() => Math.round(Math.random() * 5 * 10) / 10)
    }

    // Add parameter scores
    let yPos = 85
    for (let i = 0; i < parameters.length; i++) {
      if (i === 5) {
        // Start second column
        yPos = 85
      }

      const xPos = i < 5 ? 20 : 110

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      doc.text(parameters[i], xPos, yPos)

      // Draw score bar
      const score = scores[i]
      const barWidth = score * 10 // 0-50 scale

      doc.setFillColor(58, 134, 255)
      doc.rect(xPos, yPos + 2, barWidth, 3, "F")

      doc.setFillColor(220, 220, 220)
      doc.rect(xPos + barWidth, yPos + 2, 50 - barWidth, 3, "F")

      // Add score text
      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      doc.text(score.toString(), xPos + 52, yPos)

      yPos += 12
    }

    // Add recommendations section
    doc.setFontSize(14)
    doc.setTextColor(0, 0, 0)
    doc.text("Key Recommendations:", 20, 155)

    // Get recommendation cards
    const recommendationCards = document.querySelectorAll(".recommendation-card")
    let recYPos = 165

    // Add recommendations (up to 3)
    const maxRecs = Math.min(recommendationCards.length, 3)
    for (let i = 0; i < maxRecs; i++) {
      const card = recommendationCards[i]
      const title = card.querySelector("h3").textContent
      const priority = card.querySelector(".priority-badge").textContent
      const score = card.querySelector("strong").textContent

      // Add recommendation title
      doc.setFontSize(12)
      doc.setTextColor(41, 128, 185)
      doc.text(`${i + 1}. ${title}`, 20, recYPos)

      // Add priority and score
      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      doc.text(`Priority: ${priority} | Current Score: ${score}`, 25, recYPos + 6)

      // Get actions
      const actions = card.querySelectorAll(".recommendation-actions li")
      let actionYPos = recYPos + 12

      // Add actions
      doc.setFontSize(9)
      for (let j = 0; j < actions.length; j++) {
        doc.text(`• ${actions[j].textContent}`, 25, actionYPos)
        actionYPos += 5
      }

      recYPos = actionYPos + 8
    }

    // Add footer
    doc.setFontSize(10)
    doc.setTextColor(100, 100, 100)
    doc.text("Generated by TechMaturity Assessment Tool", 105, 280, { align: "center" })
    doc.text(new Date().toLocaleDateString(), 105, 285, { align: "center" })

    // Save the PDF
    doc.save(`TechMaturity_Assessment_${companyName.replace(/\s+/g, "_")}.pdf`)
  } catch (error) {
    console.error("Error generating PDF:", error)
    alert("There was an error generating the PDF. Please try again.")

    // Reset button in case of error
    downloadReportBtn.innerHTML = '<i class="fas fa-file-pdf"></i> Download Detailed Report'
    downloadReportBtn.disabled = false
  }
}

// Toggle theme between light and dark
function toggleTheme() {
  document.body.classList.toggle("dark-mode")

  // Save theme preference
  const isDarkMode = document.body.classList.contains("dark-mode")
  localStorage.setItem("theme", isDarkMode ? "dark" : "light")

  // Update charts for better visibility in dark mode
  updateChartsTheme()
}

// Update company information
function updateCompanyInfo(data) {
  companyNameElement.textContent = data.companyName
  industryTypeElement.textContent = `Industry: ${getIndustryName(data.industry)}`
  companySizeElement.textContent = `Size: ${getCompanySizeName(data.companySize)}`

  // Set current date
  const currentDate = new Date()
  const formattedDate = currentDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  assessmentDateElement.textContent = `Date: ${formattedDate}`
}

// Calculate overall score
function calculateOverallScore(parameters) {
  const values = Object.values(parameters)
  const sum = values.reduce((total, value) => total + value, 0)
  return (sum / values.length).toFixed(1)
}

// Update overall score display
function updateOverallScore(score) {
  overallScoreElement.textContent = score

  // Set maturity level based on score
  let maturityLevel
  if (score >= 4.5) {
    maturityLevel = "Optimized"
  } else if (score >= 3.5) {
    maturityLevel = "Advanced"
  } else if (score >= 2.5) {
    maturityLevel = "Defined"
  } else if (score >= 1.5) {
    maturityLevel = "Developing"
  } else if (score >= 0.5) {
    maturityLevel = "Initial"
  } else {
    maturityLevel = "Non-existent"
  }

  maturityLevelElement.textContent = maturityLevel
}

// Initialize all charts
function initCharts(data) {
  initDimensionsChart(data.parameters)
  initRadarChart(data.parameters)
  initProgressChart(data.parameters)
  initIndustryComparisonChart(data)
  initSectorHeatmap()
}

// Initialize dimensions bar chart
function initDimensionsChart(parameters) {
  const ctx = document.getElementById("dimensions-chart").getContext("2d")

  dimensionsChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Automation & Robotics",
        "Industry 4.0 & IoT",
        "AI & Machine Learning",
        "Big Data & Analytics",
        "Cloud & ERP",
        "Cybersecurity",
        "Additive Manufacturing",
        "Digital Twin",
        "Advanced Materials",
        "Predictive Maintenance",
      ],
      datasets: [
        {
          label: "Score",
          data: [
            parameters.automation,
            parameters.iot,
            parameters.ai,
            parameters.bigData,
            parameters.cloud,
            parameters.cybersecurity,
            parameters.additive,
            parameters.digitalTwin,
            parameters.materials,
            parameters.maintenance,
          ],
          backgroundColor: "#3a86ff",
          borderColor: "#2667cc",
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 5,
          ticks: {
            stepSize: 1,
          },
        },
      },
    },
  })
}

// Initialize radar chart
function initRadarChart(parameters) {
  const ctx = document.getElementById("radar-chart").getContext("2d")

  radarChart = new Chart(ctx, {
    type: "radar",
    data: {
      labels: [
        "Automation & Robotics",
        "Industry 4.0 & IoT",
        "AI & Machine Learning",
        "Big Data & Analytics",
        "Cloud & ERP",
        "Cybersecurity",
        "Additive Manufacturing",
        "Digital Twin",
        "Advanced Materials",
        "Predictive Maintenance",
      ],
      datasets: [
        {
          label: "Your Capability",
          data: [
            parameters.automation,
            parameters.iot,
            parameters.ai,
            parameters.bigData,
            parameters.cloud,
            parameters.cybersecurity,
            parameters.additive,
            parameters.digitalTwin,
            parameters.materials,
            parameters.maintenance,
          ],
          backgroundColor: "rgba(58, 134, 255, 0.2)",
          borderColor: "#3a86ff",
          pointBackgroundColor: "#3a86ff",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "#3a86ff",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: {
            display: true,
          },
          suggestedMin: 0,
          suggestedMax: 5,
        },
      },
    },
  })
}

// Initialize progress pie chart
function initProgressChart(parameters) {
  const ctx = document.getElementById("progress-chart").getContext("2d")

  // Count parameters at each level
  const counts = [0, 0, 0, 0, 0, 0] // Levels 0-5

  Object.values(parameters).forEach((value) => {
    counts[value]++
  })

  progressChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: [
        "Non-existent (Level 0)",
        "Initial (Level 1)",
        "Developing (Level 2)",
        "Defined (Level 3)",
        "Advanced (Level 4)",
        "Optimized (Level 5)",
      ],
      datasets: [
        {
          data: counts,
          backgroundColor: [
            "#ef476f", // Non-existent
            "#fb5607", // Initial
            "#ffbe0b", // Developing
            "#8338ec", // Defined
            "#3a86ff", // Advanced
            "#06d6a0", // Optimized
          ],
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  })
}

// Initialize industry comparison chart
function initIndustryComparisonChart(data) {
  const ctx = document.getElementById("industry-comparison-chart").getContext("2d")

  // Calculate overall score
  const overallScore = calculateOverallScore(data.parameters)

  // Mock industry data based on the company's industry
  const industryAvg = getIndustryAverage(data.industry)
  const industryBest = getIndustryBest(data.industry)

  industryComparisonChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Automation",
        "IoT",
        "AI/ML",
        "Big Data",
        "Cloud",
        "Security",
        "3D Print",
        "Digital Twin",
        "Materials",
        "Maintenance",
      ],
      datasets: [
        {
          label: "Your Company",
          data: Object.values(data.parameters),
          backgroundColor: "#3a86ff",
        },
        {
          label: "Industry Average",
          data: industryAvg,
          backgroundColor: "#fb5607",
        },
        {
          label: "Industry Leaders",
          data: industryBest,
          backgroundColor: "#8338ec",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 5,
          ticks: {
            stepSize: 1,
          },
        },
      },
    },
  })
}

// Initialize sector heatmap
function initSectorHeatmap() {
  const ctx = document.getElementById("sector-heatmap").getContext("2d")

  // Mock data for different sectors and their maturity levels
  const sectors = [
    "Automotive",
    "Aerospace",
    "Electronics",
    "Pharmaceutical",
    "Consumer Goods",
    "Energy",
    "Metals",
    "Chemicals",
  ]
  const regions = ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East & Africa"]

  // Generate random data for the heatmap
  const data = []
  for (let i = 0; i < sectors.length; i++) {
    for (let j = 0; j < regions.length; j++) {
      data.push({
        x: j,
        y: i,
        v: Math.random() * 5,
      })
    }
  }

  sectorHeatmapChart = new Chart(ctx, {
    type: "scatter",
    data: {
      datasets: [
        {
          label: "Maturity Level",
          data: data,
          backgroundColor: (context) => {
            const value = context.dataset.data[context.dataIndex].v
            const alpha = 0.8

            if (value < 1) return `rgba(239, 71, 111, ${alpha})`
            if (value < 2) return `rgba(255, 209, 102, ${alpha})`
            if (value < 3) return `rgba(6, 214, 160, ${alpha})`
            if (value < 4) return `rgba(17, 138, 178, ${alpha})`
            return `rgba(7, 59, 76, ${alpha})`
          },
          pointRadius: 15,
          pointHoverRadius: 18,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          type: "category",
          labels: regions,
          grid: {
            display: false,
          },
        },
        y: {
          type: "category",
          labels: sectors,
          grid: {
            display: false,
          },
        },
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context) => {
              const data = context.dataset.data[context.dataIndex]
              const sector = sectors[data.y]
              const region = regions[data.x]
              const value = data.v.toFixed(1)
              return `${sector} - ${region}: ${value}/5.0`
            },
          },
        },
      },
    },
  })
}

// Update heatmap based on selected parameter
function updateHeatmap() {
  const parameter = heatmapParameterSelect.value

  // In a real application, this would fetch new data based on the selected parameter
  // For this demo, we'll just regenerate random data

  const sectors = [
    "Automotive",
    "Aerospace",
    "Electronics",
    "Pharmaceutical",
    "Consumer Goods",
    "Energy",
    "Metals",
    "Chemicals",
  ]
  const regions = ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East & Africa"]

  const data = []
  for (let i = 0; i < sectors.length; i++) {
    for (let j = 0; j < regions.length; j++) {
      data.push({
        x: j,
        y: i,
        v: Math.random() * 5,
      })
    }
  }

  sectorHeatmapChart.data.datasets[0].data = data
  sectorHeatmapChart.update()
}

// Update charts for dark mode
function updateChartsTheme() {
  const isDarkMode = document.body.classList.contains("dark-mode")
  const textColor = isDarkMode ? "#e0e0e0" : "#1a1a2e"
  const gridColor = isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"

  // Update all charts with new theme colors
  const charts = [dimensionsChart, radarChart, progressChart, industryComparisonChart, sectorHeatmapChart]

  charts.forEach((chart) => {
    if (!chart) return

    // Update text color
    if (chart.options.scales) {
      Object.values(chart.options.scales).forEach((scale) => {
        if (scale.ticks) {
          scale.ticks.color = textColor
        }
      })
    }

    // Update grid color
    if (chart.options.scales) {
      Object.values(chart.options.scales).forEach((scale) => {
        if (scale.grid) {
          scale.grid.color = gridColor
        }
      })
    }

    // Update legend color
    if (chart.options.plugins && chart.options.plugins.legend) {
      chart.options.plugins.legend.labels = {
        color: textColor,
      }
    }

    chart.update()
  })
}

// Helper functions
function getIndustryName(industryCode) {
  const industries = {
    automotive: "Automotive",
    aerospace: "Aerospace",
    electronics: "Electronics",
    pharma: "Pharmaceutical",
    consumer: "Consumer Goods",
    other: "Other",
  }

  return industries[industryCode] || "Unknown"
}

function getCompanySizeName(sizeCode) {
  const sizes = {
    small: "Small (1-50 employees)",
    medium: "Medium (51-250 employees)",
    large: "Large (251-1000 employees)",
    enterprise: "Enterprise (1000+ employees)",
  }

  return sizes[sizeCode] || "Unknown"
}

function getIndustryAverage(industry) {
  // Mock data - in a real application, this would come from a database
  const averages = {
    automotive: [2.8, 3.1, 2.5, 2.9, 3.2, 3.0, 2.2, 2.4, 2.7, 3.3],
    aerospace: [3.0, 2.8, 2.7, 3.1, 3.3, 3.5, 2.9, 3.2, 3.0, 3.4],
    electronics: [3.2, 3.5, 3.3, 3.4, 3.6, 3.2, 2.5, 2.8, 3.1, 3.0],
    pharma: [2.5, 2.7, 3.0, 3.5, 3.3, 3.4, 2.0, 2.3, 2.8, 2.6],
    consumer: [2.3, 2.5, 2.2, 2.8, 3.0, 2.7, 1.8, 1.5, 2.0, 2.2],
    other: [2.5, 2.6, 2.4, 2.7, 2.9, 2.8, 2.0, 2.1, 2.3, 2.5],
  }

  return averages[industry] || averages["other"]
}

function getIndustryBest(industry) {
  // Mock data - in a real application, this would come from a database
  const best = {
    automotive: [4.5, 4.7, 4.3, 4.6, 4.8, 4.5, 4.0, 4.2, 4.4, 4.7],
    aerospace: [4.6, 4.4, 4.5, 4.7, 4.8, 4.9, 4.5, 4.8, 4.6, 4.9],
    electronics: [4.8, 4.9, 4.7, 4.8, 4.9, 4.7, 4.3, 4.5, 4.6, 4.5],
    pharma: [4.3, 4.4, 4.6, 4.9, 4.8, 4.9, 4.0, 4.2, 4.5, 4.3],
    consumer: [4.2, 4.3, 4.1, 4.5, 4.6, 4.4, 3.8, 3.5, 4.0, 4.1],
    other: [4.3, 4.4, 4.2, 4.5, 4.6, 4.5, 4.0, 4.1, 4.2, 4.3],
  }

  return best[industry] || best["other"]
}

// Default assessment data (for testing or if no data is available)
function getDefaultAssessmentData() {
  return {
    companyName: "Sample Company",
    industry: "automotive",
    companySize: "medium",
    email: "sample@example.com",
    parameters: {
      automation: 2,
      iot: 3,
      ai: 3,
      bigData: 4,
      cloud: 4,
      cybersecurity: 3,
      additive: 2,
      digitalTwin: 2,
      materials: 3,
      maintenance: 4,
    },
  }
}
