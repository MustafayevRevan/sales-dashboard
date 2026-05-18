// Xətt qrafiki - Aylıq satış
const lineCtx = document.getElementById('lineChart').getContext('2d');
new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun'],
    datasets: [{
      label: 'Satış (₼)',
      data: [1200, 1900, 1500, 2100, 1800, 2400],
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      borderColor: '#6366f1',
      borderWidth: 2,
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#6366f1',
      pointRadius: 5
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: { color: '#f0f0f0' }
      },
      x: {
        grid: { display: false }
      }
    }
  }
});

// Pie qrafiki - Məhsul paylanması
const pieCtx = document.getElementById('pieChart').getContext('2d');
new Chart(pieCtx, {
  type: 'doughnut',
  data: {
    labels: ['Məhsul A', 'Məhsul B', 'Məhsul C', 'Məhsul D'],
    datasets: [{
      data: [35, 25, 22, 18],
      backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444'],
      borderWidth: 0
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { font: { size: 11 } }
      }
    }
  }
});