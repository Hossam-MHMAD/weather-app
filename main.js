import {API_KEY} from "./config.js"

const APIs = {
  weather: (city_name) => `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${API_KEY}&units=metric`
}

const input = document.querySelector("form input[type='text']")
const submit = document.querySelector("form input[type='submit']")

const info_container = document.querySelector(".weather-info")
const icon = info_container.querySelector(".country-flag")
const temp = info_container.querySelector(".temp")
const clouds_status = info_container.querySelector(".clouds-status")
const feels_like = info_container.querySelector(".feels-like")
const humidity = info_container.querySelector(".humidity")
const wind_speed = info_container.querySelector(".wind-speed")


function memoize_weather() {
  const cache = [];
  return async function(city_name) {
    console.log(cache)
    if (cache[city_name] != null) {
      return cache[city_name];
    }
    const response = await fetch(APIs.weather(city_name));
    const data = await response.json();

    cache[city_name] = data;

    return data;
  }
}

const get_weather = memoize_weather()

submit.addEventListener("click", async (event) => {
  event.preventDefault();
  

  try {
    
    const data = await get_weather(input.value.trim());
    
    icon.innerHTML = `
    <img
      src="https://flagcdn.com/64x48/${data.sys.country.toLowerCase()}.png"
      srcset="https://flagcdn.com/128x96/${data.sys.country.toLowerCase()}.png 2x,
        https://flagcdn.com/192x144/${data.sys.country.toLowerCase()}.png 3x"
      width="64"
      height="48"
      alt="Ukraine">
    `

    temp.textContent = `${data.main.temp}°C`;

    feels_like.textContent = `Feels Like: ${data.main.feels_like}°C`;

    humidity.textContent = `Humidity: ${data.main.humidity}%`;

    wind_speed.textContent = `Wind Speed: ${data.wind.speed} m/s`

    clouds_status.textContent = data.weather[0].description;

    document.querySelectorAll(".data").forEach((ele) => ele.style.padding = "20px");

  }catch (error){
    clouds_status.innerHTML = "An Error Happend";
    icon.innerHTML = "";
    temp.textContent = "";
    feels_like.textContent = "";
    humidity.textContent = "";
    wind_speed.textContent = "";

    document.querySelectorAll(".data").forEach((ele) => ele.style.padding = "0");

    console.log(error)
  }
})
