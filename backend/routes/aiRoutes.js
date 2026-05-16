const express = require("express");

const { analyzeResume } = require("../controllers/aiController");

const router = express.Router();

router.post("/analyze", analyzeResume);

module.exports = router;