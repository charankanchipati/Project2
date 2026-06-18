const axios = require("axios");

async function getNearbyVenues(location) {

  try {

    const url =
      `https://maps.googleapis.com/maps/api/place/textsearch/json?query=event+venue+in+${location}&key=${process.env.GOOGLE_MAPS_API_KEY}`;

    const response = await axios.get(url);

    return response.data.results;

  } catch (error) {

    console.error(error);

    return [];

  }

}

module.exports = getNearbyVenues;