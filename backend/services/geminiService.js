const axios = require("axios");

async function generateAIPlan(data) {
  try {

    const prompt = `
Create a detailed event plan.

Event Type: ${data.eventType}
Date: ${data.eventDate}
Budget: ${data.budget}
Guests: ${data.guests}
Location: ${data.location}

Generate:

1. Venue Suggestions
2. Vendor Recommendations
3. Budget Breakdown
4. Event Timeline
5. Event Checklist

`;

    const url =
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

    const response = await axios.post(url, {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    });

    return response.data.candidates[0]
      .content.parts[0].text;

  } catch (error) {

    console.error(error);

    return "Unable to generate AI plan";

  }
}

module.exports = generateAIPlan;