const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateVenueProposal = async (userInput) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `You are an expert event planning concierge. Based on the following event request, provide a detailed venue proposal.

Event Request: "${userInput}"

Return ONLY a valid JSON object with the following structure (no markdown, no code blocks, just raw JSON):
{
  "venueName": "Specific venue name",
  "location": "City, State/Country",
  "estimatedCost": "$X,XXX - $XX,XXX",
  "whyItFits": "Detailed explanation (2-3 sentences) of why this venue is perfect for the event requirements"
}

Make the response realistic, specific, and well-matched to the user's requirements. Consider budget, group size, location preferences, duration, and event type.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response - remove markdown code blocks if present
    let cleanedText = text.trim();
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/```\n?/g, '');
    }
    
    const parsedResponse = JSON.parse(cleanedText);
    
    // Validate the response structure
    if (!parsedResponse.venueName || !parsedResponse.location || 
        !parsedResponse.estimatedCost || !parsedResponse.whyItFits) {
      throw new Error('Invalid response structure from AI');
    }
    
    return parsedResponse;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to generate venue proposal: ' + error.message);
  }
};

module.exports = { generateVenueProposal };
