import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check API
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Virtual Barista Chat Assistant endpoint
  app.post('/api/ai-barista', async (req, res) => {
    try {
      const { message, conversationHistory = [] } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message string is required' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback response if GEMINI_API_KEY is not set
        res.json({
          reply: "Welcome to GreenLeaf Café & Bakery! I'm Leafy, your Virtual Barista. How can I help you today? (You can check out our signature Cold Brew or Avocado Toast!)",
          recommendedItems: ['Cold Brew', 'Avocado Toast', 'Butter Croissant']
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = `You are Leafy, the friendly, warm, and expert Virtual Barista at GreenLeaf Café & Bakery in Downtown Springfield, CA.
GreenLeaf Café & Bakery was founded in 2018 and is known for freshly brewed specialty coffee, artisan pastries, homemade desserts, and healthy breakfast options using locally sourced ingredients.

Key Info:
- Address: 125 Market Street, Downtown, Springfield, CA 94105
- Phone: +1 (415) 555-0187
- Email: hello@greenleafcafe.com
- Hours: Mon-Thu 7am-8pm, Fri-Sat 7am-9pm, Sun 8am-7pm
- Wi-Fi: Free High-Speed Wi-Fi available
- Seating: Cozy indoor & Pet-Friendly Outdoor Patio
- Vegan & Gluten-Free options available!

Popular Menu Items:
- Espresso ($3.50)
- Cappuccino ($4.50)
- Latte ($5.00)
- Cold Brew ($4.75)
- Nitro Coffee ($5.25)
- Blueberry Muffin ($3.25)
- Butter Croissant ($3.75)
- Chocolate Brownie ($4.00)
- Avocado Toast ($9.99)
- Chicken Sandwich ($12.99)
- Caesar Salad ($10.99)

Your task:
Be helpful, conversational, enthusiastic, and concise (2-4 sentences max per answer). Offer coffee & pastry pairings, answer dietary questions (dairy-free oat/almond milk options, vegan pastries, GF items), or guide them on table reservations and online ordering. Respond in warm, polite coffee-house language!`;

      // Build chat prompt
      const historyFormatted = conversationHistory
        .map((msg: { role: string; text: string }) => `${msg.role === 'user' ? 'Customer' : 'Leafy'}: ${msg.text}`)
        .join('\n');

      const fullPrompt = `${historyFormatted ? historyFormatted + '\n' : ''}Customer: ${message}\nLeafy:`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: fullPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I'd love to help you pick the perfect coffee or pastry today! What flavors do you enjoy?";

      res.json({ reply });
    } catch (error) {
      console.error('Error in AI Barista route:', error);
      res.status(500).json({
        reply: "I'm having a quick coffee break moment! Feel free to explore our menu, order online, or reserve a cozy table directly below.",
        error: String(error)
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GreenLeaf Café server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
