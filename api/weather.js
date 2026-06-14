import axios from "axios"; 
import { apiKey } from "../constants/theme";

const forecastEndpoint = params => `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${params.city}&days=${params.days}&aqi=no&alerts=no`;
const locationEndpoint = params => `http://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${params.city}`;


const apiCall = async (endpoint) => {
    const options = {
        method: 'GET',
        url: endpoint,
    }
    try {
        const response = await axios.request(options);
        return response.data;
    }catch(err){
        console.log('error', err);
        return null;
    }
}

export const getForecast = params => {
    return apiCall(forecastEndpoint(params));
}

export const getLocations = params => {
    return apiCall(locationEndpoint(params));
}