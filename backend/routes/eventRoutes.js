const express = require('express');
const router = express.Router();
const EventRequest = require('../models/EventRequest');
const { generateVenueProposal } = require('../services/geminiService');

// POST - Create new event request and get AI suggestion
router.post('/generate', async (req, res) => {
  try {
    const { userInput } = req.body;

    if (!userInput || userInput.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'Event description is required' 
      });
    }

    // Generate AI suggestion using Gemini
    const aiSuggestion = await generateVenueProposal(userInput);

    // Save to database
    const eventRequest = new EventRequest({
      userInput: userInput.trim(),
      aiSuggestion
    });

    await eventRequest.save();

    res.status(201).json({
      success: true,
      data: eventRequest
    });

  } catch (error) {
    console.error('Error generating proposal:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate venue proposal',
      error: error.message
    });
  }
});

// GET - Retrieve all event requests (history)
router.get('/history', async (req, res) => {
  try {
    const eventRequests = await EventRequest.find()
      .sort({ createdAt: -1 })
      .limit(50); // Limit to last 50 requests

    res.status(200).json({
      success: true,
      data: eventRequests
    });

  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch event history',
      error: error.message
    });
  }
});

// GET - Retrieve single event request by ID
router.get('/:id', async (req, res) => {
  try {
    const eventRequest = await EventRequest.findById(req.params.id);

    if (!eventRequest) {
      return res.status(404).json({
        success: false,
        message: 'Event request not found'
      });
    }

    res.status(200).json({
      success: true,
      data: eventRequest
    });

  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch event request',
      error: error.message
    });
  }
});

module.exports = router;
