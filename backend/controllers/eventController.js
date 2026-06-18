const db = require("../database/db");

const generateAIPlan =
require("../services/geminiService");

const getNearbyVenues =
require("../services/mapsService");

const generateEventPlan =
async (req, res) => {

  try {

    const data = req.body;

    const aiPlan =
      await generateAIPlan(data);

    const venues =
      await getNearbyVenues(
        data.location
      );

    db.run(
      `
      INSERT INTO events
      (
        event_type,
        event_date,
        budget,
        guests,
        location,
        ai_plan
      )
      VALUES
      (?, ?, ?, ?, ?, ?)
      `,
      [
        data.eventType,
        data.eventDate,
        data.budget,
        data.guests,
        data.location,
        aiPlan
      ]
    );

    res.json({
      success: true,
      aiPlan,
      venues
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

module.exports = {
  generateEventPlan
};