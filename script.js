const API_KEY = "78e2e513f2ffce28543745e32334997b";

// Advanced Date & Time Update
function updateTime() {
    const now = new Date();
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    
    document.getElementById('current-date').innerText = now.toLocaleDateString('en-US', options);
    document.getElementById('current-time').innerText = now.toLocaleTimeString('en-US', { hour12: false });
}
setInterval(updateTime, 1000);
updateTime();

// Keypress handling
function handleKey(e) { 
    if(e.key === "Enter") fetchWeather(); 
}

// Fetch Weather Data
async function fetchWeather() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput.value;
    if(!city) return;

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
        const data = await response.json();

        if(data.cod === 200) {
            const display = document.getElementById('weatherDisplay');
            display.classList.add('show');

            document.getElementById('out-city').innerText = data.name;
            document.getElementById('out-temp').innerText = Math.round(data.main.temp) + "°";
            document.getElementById('out-desc').innerText = data.weather[0].description;
            document.getElementById('out-hum').innerText = data.main.humidity + "%";
            document.getElementById('out-wind').innerText = data.wind.speed + " m/s";
            document.getElementById('out-feels').innerText = Math.round(data.main.feels_like) + "°";

            changeVideo(data.weather[0].main);
        } else {
            alert("Location not found!");
        }
    } catch (err) {
        console.error("API Error:", err);
    }
}

// Background Video Logic
function changeVideo(condition) {
    const video = document.getElementById('bg-video');
    const main = condition.toLowerCase();
    let src = "https://assets.mixkit.co/videos/preview/mixkit-starry-night-sky-over-a-mountain-range-4322-large.mp4"; // Default

    if(main.includes('cloud')) src = "https://assets.mixkit.co/videos/preview/mixkit-clouds-moving-fast-in-the-sky-34547-large.mp4";
    if(main.includes('rain')) src = "https://assets.mixkit.co/videos/preview/mixkit-raindrops-on-a-window-pane-1552-large.mp4";
    if(main.includes('thunder')) src = "https://assets.mixkit.co/videos/preview/mixkit-thunderstorm-with-lightning-flashes-4754-large.mp4";

    if(video.src !== src) {
        video.src = src;
        video.play();
    }
}