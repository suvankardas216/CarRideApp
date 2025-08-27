const axios = require('axios');
const captainModel = require('../models/captain.model');

module.exports.getAddressCoordinate = async (address) => {
    const apiKey = process.env.GOOGLE_MAPS_API;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;


    try {
        const response = await axios.get(url);

        if (response.data.status === 'OK') {
            const location = response.data.results[0].geometry.location;
            return {
                ltd: location.lat,
                lng: location.lng
            };
        } else {
            throw new Error(`Geocoding API error: ${response.data.status}`);
        }
    } catch (error) {
        console.error('Error fetching coordinates:', error.message);
        throw error;
    }
};

module.exports.getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error('Both origin and destination coordinates are required');
    }
    const apiKey = process.env.GOOGLE_MAPS_API;

    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&key=${apiKey}`;

    try {
        const response = await axios.get(url);
        if (response.data.status === 'OK') {

            if(response.data.rows[0].elements[0].status === 'ZERO_RESULTS') {
                throw new Error('No route found between the provided locations');
            }
            
            return response.data.rows[0].elements[0];
        }else {
            throw new Error('Unable to fetch distance and time');
        }
        } catch (error) {
        console.error('Error fetching distance and time:', error.message);
        throw error;
        }  
}

module.exports.getAutoCompleteSuggestions = async (input) => {
    if (!input) {
        throw new Error('Query input is required');
    }

    const apiKey = process.env.GOOGLE_MAPS_API;
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${apiKey}`;

    try {
        const response = await axios.get(url);

        if (response.data.status === 'OK') {
            return response.data.predictions;
        } else if (response.data.status === 'ZERO_RESULTS') {
            console.warn('Google Maps API: No suggestions found for:', input);
            return []; // Just return an empty list instead of throwing
        } else {
            console.error('Google Maps API Error:', {
                status: response.data.status,
                error_message: response.data.error_message,
                url
            });

            throw new Error(`Google API Error: ${response.data.status} - ${response.data.error_message || 'No error message'}`);
        }
    } catch (error) {
        console.error('Axios Error in getAutoCompleteSuggestions:', error.message);
        throw error;
    }
};


module.exports.getCaptainsInTheRadius = async (lng, ltd, radiusInMeters) => {
    const radiusInKm = radiusInMeters / 1000;

    const captains = await captainModel.find({
        location: {
            $geoWithin: {
                $centerSphere: [[lng, ltd], radiusInKm / 6371] // Earth radius in km
            }
        }
    });

    return captains;
};

