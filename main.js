import {API_KEY} from "./config.js"

const APIs = {
  geocoding: (city_name) => `http://api.openweathermap.org/geo/1.0/direct?q=${city_name}&limit=1&appid=${API_KEY}`
}

