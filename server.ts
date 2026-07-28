import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { PROPERTIES_DATA } from './src/data/properties.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client
  const apiKey = process.env.GEMINI_API_KEY || '';
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // Health check API
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', hasKey: Boolean(apiKey) });
  });

  // 1. Natural Language AI Property Search Endpoint
  app.post('/api/search', async (req, res) => {
    try {
      const { query } = req.body;
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ error: 'Query is required' });
      }

      const prompt = `You are an expert real estate AI parsing query system.
Analyze the following user search query: "${query}"

Here is our current property inventory JSON:
${JSON.stringify(PROPERTIES_DATA, null, 2)}

Return a JSON object with:
1. "extractedIntent": A summary string of what the user is seeking.
2. "filters": Object with extracted fields:
   - "priceMax": number or null
   - "bedrooms": number or null
   - "locationKeywords": string array
   - "desiredAmenities": string array
3. "matchedProperties": An array of objects with:
   - "id": string matching property id
   - "matchScore": number (integer 0-100 indicating relevance)
   - "reason": brief 1-sentence reason why it matches

Respond ONLY with valid JSON.`;

      const geminiResponse = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const responseText = geminiResponse.text || '{}';
      const parsedData = JSON.parse(responseText);

      res.json({
        success: true,
        data: parsedData,
      });
    } catch (error: any) {
      console.error('Error in /api/search:', error);
      res.status(500).json({
        error: 'AI search processing failed',
        details: error?.message || String(error),
      });
    }
  });

  // 2. AI Real Estate Assistant Chat Endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const contextPrompt = `You are "EstateIntelligence AI", a top-tier real estate advisor and CRM assistant.
You help buyers, investors, and real estate agents find properties, evaluate loan options, compare locations, and analyze market trends.

Current Available Properties Dataset:
${JSON.stringify(
  PROPERTIES_DATA.map((p) => ({
    id: p.id,
    title: p.title,
    price: p.priceDisplay,
    location: `${p.city}, ${p.state} (${p.locationTag})`,
    beds: p.bedrooms,
    baths: p.bathrooms,
    sqft: p.sqftDisplay,
    amenities: p.amenities,
    matchScore: p.matchScore,
  })),
  null,
  2
)}

User Message: "${message}"

Give a friendly, professional, structured response. If relevant, recommend specific properties from the inventory above using their exact titles or IDs. Keep response formatting clean and readable.`;

      const geminiResponse = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: contextPrompt,
      });

      res.json({
        success: true,
        reply: geminiResponse.text,
      });
    } catch (error: any) {
      console.error('Error in /api/chat:', error);
      res.status(500).json({
        error: 'AI assistant failed to respond',
        details: error?.message || String(error),
      });
    }
  });

  // 3. AI Loan & EMI Affordability Analysis Endpoint
  app.post('/api/loan-analysis', async (req, res) => {
    try {
      const { propertyTitle, price, downPayment, interestRate, tenureYears, monthlyIncome } = req.body;

      const prompt = `Analyze mortgage affordability and financial metrics for a property purchase:
Property Title: ${propertyTitle || 'Luxury Residence'}
Property Price: $${price}
Down Payment: $${downPayment} (Loan Amount: $${price - downPayment})
Interest Rate: ${interestRate}% per annum
Loan Tenure: ${tenureYears} years
${monthlyIncome ? `Buyer Monthly Household Income: $${monthlyIncome}` : ''}

Calculate standard monthly mortgage payments (P&I) and provide an expert AI analysis response in JSON format with:
{
  "monthlyEMI": number (rounded),
  "principalMonthly": number (rounded),
  "interestMonthly": number (rounded),
  "affordabilityRating": "Comfortable" | "Stretch" | "High Risk",
  "summary": "1-2 sentence overall summary",
  "keyInsights": ["bullet 1", "bullet 2", "bullet 3"],
  "recommendations": ["tip 1", "tip 2"]
}
Respond ONLY with valid JSON.`;

      const geminiResponse = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsedData = JSON.parse(geminiResponse.text || '{}');
      res.json({
        success: true,
        analysis: parsedData,
      });
    } catch (error: any) {
      console.error('Error in /api/loan-analysis:', error);
      res.status(500).json({
        error: 'Loan analysis failed',
        details: error?.message || String(error),
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
