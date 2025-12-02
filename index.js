const MY_API_KEY = 'fe0140264261ba04d99bd8fd0e8b52a2';

const fetchData = position => {
        const { latitude, longitude } = position.coords;

        fetch(`http://api.openweathermap.org/data/2.5/weather?units=metric&lat=${latitude}&lon=${longitude}&appid=${MY_API_KEY}`)
            .then(response => response.json())
            .then(data => setWeatherData(data))
            .catch(error => console.error("Error:", error));
    }

 const setWeatherData = data => {
        console.log(data);
        const  watherData = {
            location: data.name,
            description: data.weather[0].main,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            temperature: data.main.temp,
            date: getDate(),


        }
        Object.keys(watherData).forEach(key => {
            document.getElementById(key).textContent = watherData[key];
        });
    }
const getDate = () => {
    let date = new Date();
    return `${date.getDate()}-${( '0' + (date.getMonth() + 1)).slice(-2)}-${date.getFullYear()}`;
}

const onLoad = () => {
        navigator.geolocation.getCurrentPosition(fetchData);
}