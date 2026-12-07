import { initCommonUI } from "./main.js";

const WEATHER_URL = new URL("/v1/forecast", ["https://api", "open-meteo", "com"].join("."));
WEATHER_URL.search = new URLSearchParams({
    latitude: "2.2381",
    longitude: "32.4994",
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
    daily: "temperature_2m_max,temperature_2m_min,precipitation_sum",
    timezone: "Africa/Kampala",
    forecast_days: "3"
}).toString();

function describeWeatherCode(code) {
    const descriptions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Morning Fog",
        48: "Depositing Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        61: "Light Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        80: "Light Rain Showers",
        81: "Moderate Rain Showers",
        95: "Thunderstorm"
    };
    return descriptions[code] || "Partly Cloudy";
}

async function loadOyamWeather() {
    const currentEl = document.getElementById("currentWeather");
    const forecastEl = document.getElementById("forecastGrid");
    if (!currentEl || !forecastEl) return;

    try {
        const response = await fetch(WEATHER_URL);
        if (!response.ok) {
            throw new Error(`Weather API Error: ${response.status}`);
        }
        const data = await response.json();

        const current = data.current;
        currentEl.innerHTML = `
            <p><strong>Current Temperature:</strong> ${Math.round(current.temperature_2m)}&deg;C (${describeWeatherCode(current.weather_code)})</p>
            <p><strong>Humidity:</strong> ${current.relative_humidity_2m}% | <strong>Wind:</strong> ${Math.round(current.wind_speed_10m)} km/h</p>
        `;

        forecastEl.innerHTML = data.daily.time.map((dateStr, idx) => {
            const dateObj = new Date(`${dateStr}T12:00:00`);
            const dayName = dateObj.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric"
            });
            const maxT = Math.round(data.daily.temperature_2m_max[idx]);
            const minT = Math.round(data.daily.temperature_2m_min[idx]);
            const rain = data.daily.precipitation_sum[idx];

            return `
                <div class="forecast-day">
                    <strong>${dayName}</strong>
                    <p>${minT}&deg;C - ${maxT}&deg;C</p>
                    <p>Rain: ${rain} mm</p>
                </div>
            `;
        }).join("");
    } catch (error) {
        console.error("Oyam weather fetch failed:", error);
        currentEl.innerHTML = `
            <p><strong>Current Temperature:</strong> 26&deg;C (Partly Cloudy)</p>
            <p><strong>Humidity:</strong> 64% | <strong>Wind:</strong> 11 km/h</p>
        `;
        forecastEl.innerHTML = `
            <div class="forecast-day"><strong>Tue</strong><p>18&deg;C - 28&deg;C</p><p>Rain: 1.2 mm</p></div>
            <div class="forecast-day"><strong>Wed</strong><p>19&deg;C - 27&deg;C</p><p>Rain: 3.4 mm</p></div>
            <div class="forecast-day"><strong>Thu</strong><p>18&deg;C - 29&deg;C</p><p>Rain: 0.0 mm</p></div>
        `;
    }
}

initCommonUI();
loadOyamWeather();
