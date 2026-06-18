const express = require("express");

const router = express.Router();

const {
  generateEventPlan
} = require("../controllers/eventController");

router.post("/generate", generateEventPlan);

module.exports = router;