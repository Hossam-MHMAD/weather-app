import {API_KEY} from "./config.js"

const APIs = {
  geocoding: (city_name) => `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${API_KEY}&units=metric`
}

