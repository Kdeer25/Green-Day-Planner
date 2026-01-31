async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "d74623bac1aab7e2f408d94bdc37a5f2";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const weather = data.weather[0].main;
        const temp = data.main.temp;
        const hour = new Date().getHours();

        const tip = generateTip(weather, temp, hour);
        document.getElementById("result").innerText = `Current weather: ${weather}, ${temp}C\n\n Tip: ${tip}`;
    } catch (error) {
        document.getElementById("result").innerText = "Could not fetch weather data. Try again.";
        console.error(error);
    }
}

function generateTip(weather, temp, hour) {
    if (weather === "Clear" && hour >= 8 && hour <= 18) {
        return "Perfect time to air-dry clothes or bike instead of driving.";
    } else if (weather === "Rain") {
        return "Place a bucket outside to collect rainwater for your plants!";
    } else if (weather === "Snow" || temp < 5) {
        return "Close doors and seal windows to keep heat in and save energy.";
    } else if (weather === "Clouds") {
        return "Turn off lights when not in use-natural light may still be enough.";
    } if (temp >= 18 && temp < 25 && weather === "Clear") {
        return "Perfect weather to open windows and reduce air-conditioning or heating.";
    } if (hour >= 22 || hour <= 5) {
        return "Unplug unused electronics before sleeping to save electricity.";
    } else { 
        return "Stay eco-friendly! Reuse and recycle wherever possible.";
    }
    
}
