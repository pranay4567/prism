import React from 'react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

// Theme Colors
const primaryAccent = '#00F5D4';
const primaryDeep = '#2E1C4D';
const textDark = '#0D0D1A';
const gridColor = 'rgba(46, 28, 77, 0.1)'; // Faint version of deep purple

const RadarChart = ({ domainScores }) => {
  const data = {
    labels: Object.keys(domainScores),
    datasets: [
      {
        label: 'Your Score',
        data: Object.values(domainScores),
        // Fill Color
        backgroundColor: 'rgba(0, 245, 212, 0.2)', // Light electric teal
        // Line Color
        borderColor: primaryAccent, // Bright electric teal
        borderWidth: 3,
        // Point Colors
        pointBackgroundColor: primaryAccent,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: primaryAccent,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Allows chart to fill container
    scales: {
      r: {
        // Main scale lines (0.25, 0.5, etc.)
        angleLines: {
          color: gridColor,
        },
        // Grid background lines
        grid: {
          color: gridColor,
        },
        // Domain Labels (Cognitive, etc.)
        pointLabels: {
          font: {
            size: 14,
            weight: '600',
          },
          color: textDark,
        },
        // Number Labels (0, 0.25, 0.5...)
        ticks: {
          beginAtZero: true,
          max: 1.0,
          min: 0,
          stepSize: 0.25,
          backdropColor: 'rgba(255, 255, 255, 0.75)',
          color: '#6c757d', // text-muted
          font: {
            size: 10
          }
        },
      },
    },
    plugins: {
      legend: {
        display: false, // Hide the "Your Score" legend
      },
      tooltip: {
        // Custom Tooltip
        enabled: true,
        backgroundColor: primaryDeep,
        titleColor: primaryAccent,
        bodyColor: '#fff',
        titleFont: { weight: 'bold', size: 14 },
        bodyFont: { size: 12 },
        padding: 10,
        cornerRadius: 4,
        displayColors: false, // Hide the little color box
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.r !== null) {
              // Format as percentage
              label += (context.parsed.r * 100).toFixed(0) + '%';
            }
            return label;
          }
        }
      },
    },
    // Makes the line slightly curved for a smoother look
    elements: {
      line: {
        tension: 0.1,
      },
    },
  };

  // Set a fixed aspect ratio for better display
  return (
    <div style={{ position: 'relative', height: '400px' }}>
      <Radar data={data} options={options} />
    </div>
  );
};

export default RadarChart;