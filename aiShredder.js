// AI Shredder - Converts documents into microlearning card sets

const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE'; // Replace with your API key
const OPENAI_API_KEY = 'api-key'; // Replace with your API key

/**
 * Generate a complete card set from document text
 * @param {string} text - The document text
 * @param {string} setTitle - Title for the card set
 * @param {string} provider - 'gemini' or 'openai'
 * @returns {Promise<Object>} Complete card set
 */
export async function generateCardSetFromDocument(text, setTitle, provider = 'gemini') {
  try {
    if (provider === 'gemini') {
      return await generateWithGemini(text, setTitle);
    } else if (provider === 'openai') {
      return await generateWithOpenAI(text, setTitle);
    }
  } catch (error) {
    console.error('AI Shredder error:', error);
    throw error;
  }
}

/**
 * Use Google Gemini API to generate card set
 */
async function generateWithGemini(text, setTitle) {
  const prompt = `
You are a microlearning content expert. Convert the following document into a set of 5-8 bite-sized learning cards.

Document: ${text}

Create a JSON object with this structure:
{
  "title": "${setTitle}",
  "description": "Brief 1-sentence description of what this set teaches",
  "cards": [
    {
      "hook": "Catchy headline with emoji (max 10 words)",
      "insight": "Core insight (max 20 words)",
      "question": "Knowledge check question",
      "options": ["option1", "option2", "option3", "option4"],
      "correctAnswer": 0
    }
  ]
}

Rules:
1. Extract 5-8 key concepts from the document
2. Each card should teach ONE focused concept
3. Hooks should be engaging and use emojis
4. Insights should be actionable and memorable
5. Questions should test understanding, not memorization
6. Make options plausible but only one correct
7. Return ONLY valid JSON, no markdown formatting

Generate the card set now:
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
        }
      })
    }
  );

  const data = await response.json();
  
  if (!data.candidates || !data.candidates[0]) {
    throw new Error('No response from Gemini API');
  }
  
  const generatedText = data.candidates[0].content.parts[0].text;
  
  // Parse JSON from response
  const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  
  throw new Error('Failed to parse AI response');
}

/**
 * Use OpenAI API to generate card set
 */
async function generateWithOpenAI(text, setTitle) {
  const prompt = `
You are a microlearning content expert. Convert the following document into a set of 5-8 bite-sized learning cards.

Document: ${text}

Create a JSON object with this structure:
{
  "title": "${setTitle}",
  "description": "Brief 1-sentence description of what this set teaches",
  "cards": [
    {
      "hook": "Catchy headline with emoji (max 10 words)",
      "insight": "Core insight (max 20 words)",
      "question": "Knowledge check question",
      "options": ["option1", "option2", "option3", "option4"],
      "correctAnswer": 0
    }
  ]
}

Rules:
1. Extract 5-8 key concepts from the document
2. Each card should teach ONE focused concept
3. Hooks should be engaging and use emojis
4. Insights should be actionable and memorable
5. Questions should test understanding, not memorization
6. Make options plausible but only one correct
7. Return ONLY valid JSON, no markdown formatting
`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a microlearning content generator. Always respond with valid JSON only.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2048,
    })
  });

  const data = await response.json();
  
  if (!data.choices || !data.choices[0]) {
    throw new Error('No response from OpenAI API');
  }
  
  const generatedText = data.choices[0].message.content;
  
  // Parse JSON from response
  const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  
  throw new Error('Failed to parse AI response');
}

/**
 * Extract text from common file types
 * @param {string} fileContent - File content as string
 * @param {string} fileType - MIME type
 * @returns {string} Extracted text
 */
export function extractTextFromFile(fileContent, fileType) {
  // For now, handle plain text and basic parsing
  // In production, you might want to add PDF parsing, DOCX parsing, etc.
  
  if (fileType.includes('text') || fileType.includes('json')) {
    return fileContent;
  }
  
  // For other types, return as-is and let the LLM handle it
  return fileContent;
}

/**
 * Validate generated card set
 * @param {Object} cardSet - The generated card set
 * @returns {boolean} Is valid
 */
export function validateCardSet(cardSet) {
  if (!cardSet.title || !cardSet.cards || !Array.isArray(cardSet.cards)) {
    return false;
  }
  
  if (cardSet.cards.length < 3 || cardSet.cards.length > 10) {
    return false;
  }
  
  for (const card of cardSet.cards) {
    if (!card.hook || !card.insight || !card.question || !card.options) {
      return false;
    }
    
    if (!Array.isArray(card.options) || card.options.length !== 4) {
      return false;
    }
    
    if (typeof card.correctAnswer !== 'number' || card.correctAnswer < 0 || card.correctAnswer > 3) {
      return false;
    }
  }
  
  return true;
}

export default generateCardSetFromDocument;
