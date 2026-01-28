// Comprehensive weather data for Indian states
const indiaWeatherData = {
    "maharashtra": {
        name: "Maharashtra",
        capital: "Mumbai",
        temp: 32,
        condition: "Sunny",
        icon: "fa-sun",
        wind: 15,
        humidity: 65,
        feelsLike: 35,
        pressure: 1012,
        rainfall: 0,
        visibility: 10,
        aqi: 125,
        aqiLevel: "moderate",
        alert: "No severe weather alerts",
        alertType: "none",
        forecast: [
            {day: "Mon", condition: "Sunny", icon: "fa-sun", high: 34, low: 26},
            {day: "Tue", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 33, low: 25},
            {day: "Wed", condition: "Cloudy", icon: "fa-cloud", high: 31, low: 24},
            {day: "Thu", condition: "Rain", icon: "fa-cloud-rain", high: 29, low: 23},
            {day: "Fri", condition: "Rain", icon: "fa-cloud-showers-heavy", high: 28, low: 23},
            {day: "Sat", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 30, low: 24},
            {day: "Sun", condition: "Sunny", icon: "fa-sun", high: 32, low: 25}
        ]
    },
    "delhi": {
        name: "Delhi",
        capital: "New Delhi",
        temp: 38,
        condition: "Hazy",
        icon: "fa-smog",
        wind: 8,
        humidity: 42,
        feelsLike: 40,
        pressure: 1005,
        rainfall: 0,
        visibility: 4,
        aqi: 245,
        aqiLevel: "poor",
        alert: "Heat wave warning. Avoid outdoor activities between 11 AM to 4 PM.",
        alertType: "warning",
        forecast: [
            {day: "Mon", condition: "Hazy", icon: "fa-smog", high: 39, low: 28},
            {day: "Tue", condition: "Hazy", icon: "fa-smog", high: 38, low: 27},
            {day: "Wed", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 37, low: 27},
            {day: "Thu", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 36, low: 26},
            {day: "Fri", condition: "Cloudy", icon: "fa-cloud", high: 35, low: 25},
            {day: "Sat", condition: "Rain", icon: "fa-cloud-rain", high: 33, low: 24},
            {day: "Sun", condition: "Rain", icon: "fa-cloud-showers-heavy", high: 32, low: 24}
        ]
    },
    "karnataka": {
        name: "Karnataka",
        capital: "Bengaluru",
        temp: 28,
        condition: "Partly Cloudy",
        icon: "fa-cloud-sun",
        wind: 12,
        humidity: 68,
        feelsLike: 30,
        pressure: 1010,
        rainfall: 2,
        visibility: 8,
        aqi: 85,
        aqiLevel: "good",
        alert: "No severe weather alerts",
        alertType: "none",
        forecast: [
            {day: "Mon", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 29, low: 21},
            {day: "Tue", condition: "Cloudy", icon: "fa-cloud", high: 28, low: 20},
            {day: "Wed", condition: "Rain", icon: "fa-cloud-rain", high: 26, low: 20},
            {day: "Thu", condition: "Rain", icon: "fa-cloud-showers-heavy", high: 25, low: 19},
            {day: "Fri", condition: "Rain", icon: "fa-cloud-rain", high: 26, low: 19},
            {day: "Sat", condition: "Cloudy", icon: "fa-cloud", high: 27, low: 20},
            {day: "Sun", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 28, low: 20}
        ]
    },
    "tamilnadu": {
        name: "Tamil Nadu",
        capital: "Chennai",
        temp: 34,
        condition: "Hot",
        icon: "fa-temperature-high",
        wind: 14,
        humidity: 70,
        feelsLike: 38,
        pressure: 1008,
        rainfall: 0,
        visibility: 6,
        aqi: 110,
        aqiLevel: "moderate",
        alert: "High humidity levels. Stay hydrated.",
        alertType: "info",
        forecast: [
            {day: "Mon", condition: "Hot", icon: "fa-temperature-high", high: 35, low: 28},
            {day: "Tue", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 34, low: 27},
            {day: "Wed", condition: "Cloudy", icon: "fa-cloud", high: 33, low: 26},
            {day: "Thu", condition: "Rain", icon: "fa-cloud-rain", high: 31, low: 25},
            {day: "Fri", condition: "Rain", icon: "fa-cloud-showers-heavy", high: 30, low: 25},
            {day: "Sat", condition: "Cloudy", icon: "fa-cloud", high: 32, low: 26},
            {day: "Sun", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 33, low: 27}
        ]
    },
    "kerala": {
        name: "Kerala",
        capital: "Thiruvananthapuram",
        temp: 30,
        condition: "Rain",
        icon: "fa-cloud-rain",
        wind: 18,
        humidity: 85,
        feelsLike: 34,
        pressure: 1009,
        rainfall: 12,
        visibility: 5,
        aqi: 65,
        aqiLevel: "good",
        alert: "Heavy rainfall warning in some districts.",
        alertType: "warning",
        forecast: [
            {day: "Mon", condition: "Rain", icon: "fa-cloud-rain", high: 31, low: 24},
            {day: "Tue", condition: "Rain", icon: "fa-cloud-showers-heavy", high: 30, low: 23},
            {day: "Wed", condition: "Rain", icon: "fa-cloud-showers-heavy", high: 29, low: 23},
            {day: "Thu", condition: "Rain", icon: "fa-cloud-rain", high: 30, low: 23},
            {day: "Fri", condition: "Cloudy", icon: "fa-cloud", high: 31, low: 24},
            {day: "Sat", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 32, low: 24},
            {day: "Sun", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 32, low: 24}
        ]
    },
    "uttarpradesh": {
        name: "Uttar Pradesh",
        capital: "Lucknow",
        temp: 36,
        condition: "Partly Cloudy",
        icon: "fa-cloud-sun",
        wind: 10,
        humidity: 55,
        feelsLike: 39,
        pressure: 1007,
        rainfall: 0,
        visibility: 7,
        aqi: 180,
        aqiLevel: "poor",
        alert: "Heat wave conditions in western districts.",
        alertType: "warning",
        forecast: [
            {day: "Mon", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 37, low: 27},
            {day: "Tue", condition: "Cloudy", icon: "fa-cloud", high: 36, low: 26},
            {day: "Wed", condition: "Cloudy", icon: "fa-cloud", high: 35, low: 25},
            {day: "Thu", condition: "Rain", icon: "fa-cloud-rain", high: 33, low: 24},
            {day: "Fri", condition: "Rain", icon: "fa-cloud-rain", high: 32, low: 24},
            {day: "Sat", condition: "Cloudy", icon: "fa-cloud", high: 34, low: 25},
            {day: "Sun", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 35, low: 26}
        ]
    },
    "gujarat": {
        name: "Gujarat",
        capital: "Gandhinagar",
        temp: 37,
        condition: "Sunny",
        icon: "fa-sun",
        wind: 16,
        humidity: 45,
        feelsLike: 40,
        pressure: 1006,
        rainfall: 0,
        visibility: 9,
        aqi: 155,
        aqiLevel: "moderate",
        alert: "Coastal areas may experience strong winds.",
        alertType: "info",
        forecast: [
            {day: "Mon", condition: "Sunny", icon: "fa-sun", high: 38, low: 28},
            {day: "Tue", condition: "Sunny", icon: "fa-sun", high: 39, low: 28},
            {day: "Wed", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 37, low: 27},
            {day: "Thu", condition: "Cloudy", icon: "fa-cloud", high: 35, low: 26},
            {day: "Fri", condition: "Cloudy", icon: "fa-cloud", high: 34, low: 26},
            {day: "Sat", condition: "Partly Cloudy", icon: "fa-cloud-sun", high: 36, low: 27},
            {day: "Sun", condition: "Sunny", icon: "fa-sun", high: 37, low: 28}
        ]
    }
};

// Additional state data for the states grid
const allStatesData = [
    {id: "maharashtra", name: "Maharashtra", temp: 32, condition: "Sunny", icon: "fa-sun"},
    {id: "delhi", name: "Delhi", temp: 38, condition: "Hazy", icon: "fa-smog"},
    {id: "karnataka", name: "Karnataka", temp: 28, condition: "Cloudy", icon: "fa-cloud"},
    {id: "tamilnadu", name: "Tamil Nadu", temp: 34, condition: "Hot", icon: "fa-temperature-high"},
    {id: "kerala", name: "Kerala", temp: 30, condition: "Rain", icon: "fa-cloud-rain"},
    {id: "uttarpradesh", name: "Uttar Pradesh", temp: 36, condition: "Partly Cloudy", icon: "fa-cloud-sun"},
    {id: "gujarat", name: "Gujarat", temp: 37, condition: "Sunny", icon: "fa-sun"},
    {id: "rajasthan", name: "Rajasthan", temp: 40, condition: "Hot", icon: "fa-temperature-high"},
    {id: "westbengal", name: "West Bengal", temp: 33, condition: "Humid", icon: "fa-tint"},
    {id: "madhyapradesh", name: "Madhya Pradesh", temp: 35, condition: "Sunny", icon: "fa-sun"},
    {id: "bihar", name: "Bihar", temp: 34, condition: "Partly Cloudy", icon: "fa-cloud-sun"},
    {id: "andhrapradesh", name: "Andhra Pradesh", temp: 36, condition: "Hot", icon: "fa-temperature-high"},
    {id: "telangana", name: "Telangana", temp: 35, condition: "Sunny", icon: "fa-sun"},
    {id: "punjab", name: "Punjab", temp: 33, condition: "Clear", icon: "fa-sun"},
    {id: "haryana", name: "Haryana", temp: 37, condition: "Hazy", icon: "fa-smog"},
    {id: "odisha", name: "Odisha", temp: 34, condition: "Humid", icon: "fa-tint"},
    {id: "jammukashmir", name: "Jammu & Kashmir", temp: 22, condition: "Cool", icon: "fa-snowflake"},
    {id: "uttarakhand", name: "Uttarakhand", temp: 26, condition: "Pleasant", icon: "fa-mountain"},
    {id: "himachalpradesh", name: "Himachal Pradesh", temp: 24, condition: "Cool", icon: "fa-cloud"},
    {id: "assam", name: "Assam", temp: 31, condition: "Rain", icon: "fa-cloud-rain"},
    {id: "chhattisgarh", name: "Chhattisgarh", temp: 33, condition: "Cloudy", icon: "fa-cloud"},
    {id: "jharkhand", name: "Jharkhand", temp: 32, condition: "Partly Cloudy", icon: "fa-cloud-sun"}
];

// DOM elements
const stateSelect = document.getElementById('stateSelect');
const stateName = document.getElementById('stateName');
const temperature = document.getElementById('temperature');
const weatherCondition = document.getElementById('weatherCondition');
const weatherIcon = document.getElementById('weatherIcon');
const dateTime = document.getElementById('dateTime');
const stateCapital = document.getElementById('stateCapital');
const windSpeed = document.getElementById('windSpeed');
const humidity = document.getElementById('humidity');
const feelsLike = document.getElementById('feelsLike');
const pressure = document.getElementById('pressure');
const rainfall = document.getElementById('rainfall');
const visibility = document.getElementById('visibility');
const aqiIndicator = document.getElementById('aqiIndicator');
const statesGrid = document.getElementById('statesGrid');
const forecastStateName = document.getElementById('forecastStateName');
const forecastDays = document.getElementById('forecastDays');
const weatherAlerts = document.getElementById('weatherAlerts');
const alertText = document.getElementById('alertText');
const updateStatus = document.getElementById('updateStatus');
const nextUpdate = document.getElementById('nextUpdate');

// Initialize with default state
let currentState = "maharashtra";
let lastUpdateTime = new Date();
let updateCountdown = 120; // 2 minutes in seconds

// Function to update date and time display
function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('en-IN', options);
    const timeStr = now.toLocaleTimeString('en-IN', {hour: '2-digit', minute:'2-digit', hour12: true});
    dateTime.textContent = `${dateStr} | ${timeStr}`;
    return now;
}

// Function to update weather display for a state
function updateWeather(stateKey) {
    const weather = indiaWeatherData[stateKey];
    
    if (!weather) {
        // If state not in detailed data, use generic data
        const genericState = allStatesData.find(s => s.id === stateKey);
        if (!genericState) return;
        
        // Create generic weather data
        const genericWeather = {
            name: genericState.name,
            capital: getCapitalForState(genericState.name),
            temp: genericState.temp,
            condition: genericState.condition,
            icon: genericState.icon,
            wind: Math.floor(Math.random() * 15) + 5,
            humidity: Math.floor(Math.random() * 40) + 40,
            feelsLike: genericState.temp + 2,
            pressure: 1005 + Math.floor(Math.random() * 15),
            rainfall: Math.floor(Math.random() * 5),
            visibility: Math.floor(Math.random() * 6) + 5,
            aqi: Math.floor(Math.random() * 150) + 50,
            aqiLevel: getAQILevel(Math.floor(Math.random() * 150) + 50),
            alert: "No severe weather alerts",
            alertType: "none",
            forecast: generateForecast(genericState.temp, genericState.condition)
        };
        
        updateWeatherDisplay(genericWeather);
        return;
    }
    
    updateWeatherDisplay(weather);
}

// Helper function to get capital for a state
function getCapitalForState(stateName) {
    const capitals = {
        "Rajasthan": "Jaipur",
        "West Bengal": "Kolkata",
        "Madhya Pradesh": "Bhopal",
        "Bihar": "Patna",
        "Andhra Pradesh": "Amaravati",
        "Telangana": "Hyderabad",
        "Punjab": "Chandigarh",
        "Haryana": "Chandigarh",
        "Odisha": "Bhubaneswar",
        "Jammu & Kashmir": "Srinagar (Summer), Jammu (Winter)",
        "Uttarakhand": "Dehradun",
        "Himachal Pradesh": "Shimla",
        "Assam": "Dispur",
        "Chhattisgarh": "Raipur",
        "Jharkhand": "Ranchi"
    };
    
    return capitals[stateName] || "Capital city";
}

// Helper function to generate forecast for states without detailed data
function generateForecast(baseTemp, condition) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Rain", "Thunderstorm"];
    const icons = ["fa-sun", "fa-cloud-sun", "fa-cloud", "fa-cloud-rain", "fa-bolt"];
    
    return days.map(day => {
        const tempChange = Math.floor(Math.random() * 4) - 2;
        const high = baseTemp + tempChange;
        const low = high - 8;
        const conditionIndex = Math.floor(Math.random() * conditions.length);
        
        return {
            day: day,
            condition: conditions[conditionIndex],
            icon: icons[conditionIndex],
            high: high,
            low: low
        };
    });
}

// Function to get AQI level based on value
function getAQILevel(aqi) {
    if (aqi <= 50) return "good";
    if (aqi <= 100) return "moderate";
    return "poor";
}

// Function to update the weather display with given data
function updateWeatherDisplay(weather) {
    // Update current weather
    stateName.textContent = weather.name;
    temperature.textContent = weather.temp;
    weatherCondition.textContent = weather.condition;
    weatherIcon.innerHTML = `<i class="fas ${weather.icon}"></i>`;
    stateCapital.textContent = `Capital: ${weather.capital}`;
    windSpeed.textContent = `${weather.wind} km/h`;
    humidity.textContent = `${weather.humidity}%`;
    feelsLike.textContent = `${weather.feelsLike}°C`;
    pressure.textContent = `${weather.pressure} hPa`;
    rainfall.textContent = `${weather.rainfall} mm`;
    visibility.textContent = `${weather.visibility} km`;
    
    // Update AQI indicator
    const aqiLevel = weather.aqiLevel || getAQILevel(weather.aqi);
    aqiIndicator.textContent = `AQI: ${weather.aqi} (${aqiLevel.charAt(0).toUpperCase() + aqiLevel.slice(1)})`;
    aqiIndicator.className = `aqi-indicator aqi-${aqiLevel}`;
    
    // Update forecast
    forecastStateName.textContent = weather.name;
    forecastDays.innerHTML = '';
    weather.forecast.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'forecast-day';
        dayElement.innerHTML = `
            <h3>${day.day}</h3>
            <div class="forecast-icon">
                <i class="fas ${day.icon}"></i>
            </div>
            <p>${day.condition}</p>
            <div class="forecast-temp">
                <span class="high-temp">${day.high}°</span>
                <span class="low-temp">${day.low}°</span>
            </div>
        `;
        forecastDays.appendChild(dayElement);
    });
    
    // Update alerts
    alertText.textContent = weather.alert;
    if (weather.alertType === "warning") {
        weatherAlerts.style.background = "rgba(255, 87, 87, 0.2)";
        weatherAlerts.style.borderLeftColor = "#ff5757";
    } else if (weather.alertType === "info") {
        weatherAlerts.style.background = "rgba(76, 175, 80, 0.2)";
        weatherAlerts.style.borderLeftColor = "#4caf50";
    } else {
        weatherAlerts.style.background = "rgba(255, 193, 7, 0.2)";
        weatherAlerts.style.borderLeftColor = "#ffc107";
    }
    
    // Change background based on weather condition
    updateBackground(weather.condition);
    
    // Update active state in grid
    updateActiveStateCard(weather.name);
    
    // Update last update time
    lastUpdateTime = new Date();
    updateUpdateStatus();
}

// Function to update background based on weather
function updateBackground(condition) {
    const body = document.body;
    
    if (condition.toLowerCase().includes('sunny') || condition.toLowerCase().includes('hot')) {
        body.style.background = 'linear-gradient(to right, #ff9a9e, #fad0c4)';
    } else if (condition.toLowerCase().includes('cloudy') || condition.toLowerCase().includes('partly')) {
        body.style.background = 'linear-gradient(to right, #a1c4fd, #c2e9fb)';
    } else if (condition.toLowerCase().includes('rain')) {
        body.style.background = 'linear-gradient(to right, #4facfe, #00f2fe)';
    } else if (condition.toLowerCase().includes('haze') || condition.toLowerCase().includes('smog')) {
        body.style.background = 'linear-gradient(to right, #bdc3c7, #2c3e50)';
    } else {
        body.style.background = 'linear-gradient(to right, #0f2027, #203a43, #2c5364)';
    }
}

// Function to populate the states grid
function populateStatesGrid() {
    statesGrid.innerHTML = '';
    allStatesData.forEach(state => {
        const stateElement = document.createElement('div');
        stateElement.className = `state-card ${state.id === currentState ? 'active' : ''}`;
        stateElement.dataset.stateId = state.id;
        stateElement.innerHTML = `
            <h3>${state.name}</h3>
            <div class="state-weather-icon">
                <i class="fas ${state.icon}"></i>
            </div>
            <div class="state-temp">${state.temp}°C</div>
            <div class="state-condition">${state.condition}</div>
        `;
        stateElement.addEventListener('click', () => {
            currentState = state.id;
            stateSelect.value = state.id;
            updateWeather(state.id);
        });
        statesGrid.appendChild(stateElement);
    });
}

// Function to update active state card
function updateActiveStateCard(stateName) {
    document.querySelectorAll('.state-card').forEach(card => {
        if (card.dataset.stateId === currentState) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

// Function to simulate real-time weather changes
function simulateRealTimeChanges() {
    const weather = indiaWeatherData[currentState];
    if (!weather) return;
    
    // Randomly adjust temperature by ±1°C
    const tempChange = Math.random() > 0.5 ? 1 : -1;
    const newTemp = Math.max(15, Math.min(45, weather.temp + tempChange));
    weather.temp = newTemp;
    
    // Randomly adjust humidity by ±2%
    const humidityChange = Math.floor(Math.random() * 5) - 2;
    weather.humidity = Math.max(20, Math.min(95, weather.humidity + humidityChange));
    
    // Update feels like temperature
    weather.feelsLike = newTemp + Math.floor(Math.random() * 3);
    
    // Update wind speed randomly
    const windChange = Math.floor(Math.random() * 5) - 2;
    weather.wind = Math.max(0, weather.wind + windChange);
    
    // Small pressure changes
    const pressureChange = Math.floor(Math.random() * 3) - 1;
    weather.pressure = Math.max(990, Math.min(1030, weather.pressure + pressureChange));
    
    // Update weather for current state
    updateWeather(currentState);
}

// Function to update the "last updated" status
function updateUpdateStatus() {
    const now = new Date();
    const diffInSeconds = Math.floor((now - lastUpdateTime) / 1000);
    
    if (diffInSeconds === 0) {
        updateStatus.textContent = "Updated just now";
    } else if (diffInSeconds < 60) {
        updateStatus.textContent = `Updated ${diffInSeconds} seconds ago`;
    } else if (diffInSeconds < 120) {
        updateStatus.textContent = "Updated 1 minute ago";
    } else {
        const minutes = Math.floor(diffInSeconds / 60);
        updateStatus.textContent = `Updated ${minutes} minutes ago`;
    }
    
    // Update countdown timer
    updateCountdown = 120 - (diffInSeconds % 120);
    const minutes = Math.floor(updateCountdown / 60);
    const seconds = updateCountdown % 60;
    nextUpdate.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Event listener for state selector
stateSelect.addEventListener('change', () => {
    currentState = stateSelect.value;
    updateWeather(currentState);
});

// Initialize the app
function initApp() {
    updateDateTime();
    populateStatesGrid();
    updateWeather(currentState);
    
    // Update time every minute
    setInterval(updateDateTime, 60000);
    
    // Simulate real-time weather changes every 2 minutes
    setInterval(simulateRealTimeChanges, 120000);
    
    // Update status every second
    setInterval(updateUpdateStatus, 1000);
}

// Start the app
initApp();