let weeklyData = [];

const conditionColors = {
  Sunny: "#f29f05",
  Cloudy: "#8e9aaf",
  Rainy: "#16a3a8",
  Stormy: "#6c5ce7"
};

function getCondition(code) {
  if (code <= 3) return 'Sunny';
  if (code <= 48) return 'Cloudy';
  if (code <= 67) return 'Rainy';
  if (code <= 86) return 'Cloudy';
  return 'Stormy';
}

function createSvgElement(name, attributes = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function drawLineChart() {
  const svg = document.querySelector("#line-chart");
  if (!svg) return;
  const width = 760;
  const height = 320;
  const padding = { top: 24, right: 26, bottom: 48, left: 48 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const values = weeklyData.flatMap((day) => [day.high, day.low]);
  const min = Math.floor((Math.min(...values) - 4) / 5) * 5;
  const max = Math.ceil((Math.max(...values) + 4) / 5) * 5;

  const x = (index) => padding.left + (plotWidth / (weeklyData.length - 1)) * index;
  const y = (temp) => padding.top + ((max - temp) / (max - min)) * plotHeight;
  const makePath = (key) => weeklyData.map((day, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${y(day[key])}`).join(" ");

  [max, Math.round((max + min) / 2), min].forEach((tick) => {
    svg.appendChild(createSvgElement("line", {
      x1: padding.left,
      y1: y(tick),
      x2: width - padding.right,
      y2: y(tick),
      class: "grid-line"
    }));
    const label = createSvgElement("text", {
      x: 8,
      y: y(tick) + 5,
      class: "axis-label"
    });
    label.textContent = `${tick}°`;
    svg.appendChild(label);
  });

  svg.appendChild(createSvgElement("path", { d: makePath("high"), class: "line-high" }));
  svg.appendChild(createSvgElement("path", { d: makePath("low"), class: "line-low" }));

  weeklyData.forEach((day, index) => {
    const dayLabel = createSvgElement("text", {
      x: x(index),
      y: height - 16,
      "text-anchor": "middle",
      class: "axis-label"
    });
    dayLabel.textContent = day.day;
    svg.appendChild(dayLabel);

    ["high", "low"].forEach((key) => {
      svg.appendChild(createSvgElement("circle", {
        cx: x(index),
        cy: y(day[key]),
        r: 5,
        class: key === "high" ? "point-high" : "point-low"
      }));
    });
  });

  const highLabel = createSvgElement("text", { x: width - 118, y: 30, class: "chart-value" });
  highLabel.textContent = "High";
  svg.appendChild(highLabel);
  svg.appendChild(createSvgElement("circle", { cx: width - 136, cy: 25, r: 5, class: "point-high" }));

  const lowLabel = createSvgElement("text", { x: width - 60, y: 30, class: "chart-value" });
  lowLabel.textContent = "Low";
  svg.appendChild(lowLabel);
  svg.appendChild(createSvgElement("circle", { cx: width - 78, cy: 25, r: 5, class: "point-low" }));
}

function drawBarChart() {
  const svg = document.querySelector("#bar-chart");
  if (!svg) return;
  const width = 520;
  const height = 320;
  const padding = { top: 28, right: 20, bottom: 48, left: 42 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const maxRain = Math.max(...weeklyData.map((day) => day.rain));
  const barWidth = plotWidth / weeklyData.length - 14;

  const defs = createSvgElement("defs");
  const gradient = createSvgElement("linearGradient", { id: "barGradient", x1: "0", x2: "0", y1: "0", y2: "1" });
  gradient.appendChild(createSvgElement("stop", { offset: "0%", "stop-color": "#16a3a8" }));
  gradient.appendChild(createSvgElement("stop", { offset: "100%", "stop-color": "#2f80ed" }));
  defs.appendChild(gradient);
  svg.appendChild(defs);

  [0.75, 0.5, 0.25, 0].forEach((fraction) => {
    const lineY = padding.top + plotHeight * fraction;
    svg.appendChild(createSvgElement("line", {
      x1: padding.left,
      y1: lineY,
      x2: width - padding.right,
      y2: lineY,
      class: "grid-line"
    }));
  });

  weeklyData.forEach((day, index) => {
    const x = padding.left + index * (plotWidth / weeklyData.length) + 7;
    const heightRatio = maxRain === 0 ? 0 : day.rain / maxRain;
    const barHeight = Math.max(5, plotHeight * heightRatio);
    const y = padding.top + plotHeight - barHeight;

    svg.appendChild(createSvgElement("rect", {
      x,
      y: padding.top,
      width: barWidth,
      height: plotHeight,
      rx: 8,
      class: "bar-bg"
    }));
    svg.appendChild(createSvgElement("rect", {
      x,
      y,
      width: barWidth,
      height: barHeight,
      rx: 8,
      class: "bar"
    }));

    const value = createSvgElement("text", {
      x: x + barWidth / 2,
      y: y - 8,
      "text-anchor": "middle",
      class: "chart-value"
    });
    value.textContent = `${day.rain.toFixed(2)}"`;
    svg.appendChild(value);

    const label = createSvgElement("text", {
      x: x + barWidth / 2,
      y: height - 16,
      "text-anchor": "middle",
      class: "axis-label"
    });
    label.textContent = day.day;
    svg.appendChild(label);
  });
}

function describeArc(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

function polarToCartesian(cx, cy, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians)
  };
}

function drawPieChart() {
  const svg = document.querySelector("#pie-chart");
  if (!svg) return;
  const legend = document.querySelector("#pie-legend");
  if (!legend) return;
  const counts = weeklyData.reduce((acc, day) => {
    acc[day.condition] = (acc[day.condition] || 0) + 1;
    return acc;
  }, {});
  const total = weeklyData.length;
  let startAngle = 0;

  Object.entries(counts).forEach(([condition, count]) => {
    const angle = (count / total) * 360;
    const path = createSvgElement("path", {
      d: describeArc(130, 130, 106, startAngle, startAngle + angle),
      fill: conditionColors[condition]
    });
    svg.appendChild(path);
    startAngle += angle;

    const item = document.createElement("div");
    item.className = "legend-item";
    item.innerHTML = `
      <span class="legend-name"><span class="swatch" style="background:${conditionColors[condition]}"></span>${condition}</span>
      <span>${Math.round((count / total) * 100)}%</span>
    `;
    legend.appendChild(item);
  });

  svg.appendChild(createSvgElement("circle", { cx: 130, cy: 130, r: 58, fill: "#ffffff" }));
  const label = createSvgElement("text", {
    x: 130,
    y: 124,
    "text-anchor": "middle",
    class: "chart-value"
  });
  label.textContent = "7 days";
  svg.appendChild(label);
  const subLabel = createSvgElement("text", {
    x: 130,
    y: 148,
    "text-anchor": "middle",
    class: "axis-label"
  });
  subLabel.textContent = "tracked";
  svg.appendChild(subLabel);
}

function populateCards() {
  const avgTemp = Math.round(weeklyData.reduce((sum, day) => sum + day.high, 0) / weeklyData.length);
  const totalRain = weeklyData.reduce((sum, day) => sum + day.rain, 0);
  const avgHumidity = Math.round(weeklyData.reduce((sum, day) => sum + day.humidity, 0) / weeklyData.length);
  const bestDay = weeklyData.reduce((best, day) => (day.rain < best.rain && day.high >= 70 ? day : best), weeklyData[0]);

  document.querySelector("#avg-temp").textContent = `${avgTemp}°F`;
  document.querySelector("#total-rain").textContent = `${totalRain.toFixed(2)}"`;
  document.querySelector("#avg-humidity").textContent = `${avgHumidity}%`;
  document.querySelector("#best-day").textContent = bestDay.day;

  const strip = document.querySelector("#forecast-strip");
  weeklyData.forEach((day) => {
    const conditionClass = day.condition.toLowerCase();
    const card = document.createElement("article");
    card.className = "day-card";
    card.innerHTML = `
      <span class="day-icon ${conditionClass}" aria-hidden="true"></span>
      <strong>${day.day}</strong>
      <div class="temp-pair">${day.high}° / ${day.low}°</div>
      <span>${day.condition} · ${day.humidity}% humidity</span>
    `;
    strip.appendChild(card);
  });
}

function updateWeather(lat, lon) {
  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,relative_humidity_2m_max,weather_code&current=temperature_2m,weather_code&timezone=auto`;
  fetch(forecastUrl)
    .then(response => response.json())
    .then(data => {
      const currentTempC = data.current.temperature_2m;
      const currentTempF = Math.round((currentTempC * 9/5) + 32);
      const currentCondition = getCondition(data.current.weather_code);

      document.querySelector('.current-temp').textContent = `${currentTempF}°F`;
      document.querySelector('.current-meta').textContent = `${currentCondition.toLowerCase()} now`;
      document.querySelector('.sun-icon').className = `day-icon ${currentCondition.toLowerCase()}`;

      const days = data.daily.time.map(date => new Date(date).toLocaleDateString('en-US', { weekday: 'short' }));
      const highsC = data.daily.temperature_2m_max;
      const lowsC = data.daily.temperature_2m_min;
      const rainsMm = data.daily.precipitation_sum;
      const humidities = data.daily.relative_humidity_2m_max;
      const codes = data.daily.weather_code;

      weeklyData = days.map((day, i) => ({
        day,
        high: Math.round((highsC[i] * 9/5) + 32),
        low: Math.round((lowsC[i] * 9/5) + 32),
        rain: Math.round((rainsMm[i] / 25.4) * 100) / 100,
        humidity: humidities[i],
        condition: getCondition(codes[i])
      }));

      const lineChart = document.querySelector('#line-chart');
      const barChart = document.querySelector('#bar-chart');
      const pieChart = document.querySelector('#pie-chart');
      const pieLegend = document.querySelector('#pie-legend');
      const forecastStrip = document.querySelector('#forecast-strip');

      lineChart.innerHTML = '<title id="line-title">Line chart of weekly temperatures</title><desc id="line-desc">Daily high and low temperatures from Monday through Sunday.</desc>';
      barChart.innerHTML = '<title id="bar-title">Bar chart of rainfall</title><desc id="bar-desc">Daily rainfall in inches from Monday through Sunday.</desc>';
      pieChart.innerHTML = '<title id="pie-title">Pie chart of weekly sky conditions</title><desc id="pie-desc">Percentage of sunny, cloudy, rainy, and stormy days.</desc>';
      pieLegend.innerHTML = '';
      forecastStrip.innerHTML = '';

      drawLineChart();
      drawBarChart();
      drawPieChart();
      populateCards();
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
    });
}

function initializeWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        updateWeather(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        console.log('Geolocation failed, using default location (New York)');
        updateWeather(40.7128, -74.0060);
      },
      { timeout: 10000 }
    );
  } else {
    console.log('Geolocation not supported, using default location (New York)');
    updateWeather(40.7128, -74.0060);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initializeWeather();

  const locationSelect = document.getElementById('location-select');
  if (locationSelect) {
    locationSelect.addEventListener('change', (e) => {
      const [lat, lon] = e.target.value.split(',').map(parseFloat);
      updateWeather(lat, lon);
    });
  }
});