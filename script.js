function getWeather() {
    const city = document.getElementById("cityInput").value;
    let weather;

    switch(city.toLowerCase()) {
        case "lagos":
            weather = {
                temp: 30,
                humidity: 80,
                description: "Sunny"
            };
            break;

        case "london":
            weather = {
                temp: 18,
                humidity: 65,
                description: "Cloudy"
            };
            break;

        case "taraba":
        weather = {
            temp: 35,
            humidity: 25,
            description: "Hot and Sunny"
        };
            break;

        case "jalingo":
        weather = {
            temp: 35,
            humidity: 25,
            description: "Hot and Sunny"
        };
            break;

        default:
            weather = null;
    }

    if(!weather){
        document.getElementById("weatherResult").innerHTML = "City not found";
        return;
    }

    document.getElementById("weatherResult").innerHTML = `
        <h2>${city}</h2>
        <p>Temperature: ${weather.temp}°C</p>
        <p>Humidity: ${weather.humidity}%</p>
        <p>Weather: ${weather.description}</p>
    `;
}