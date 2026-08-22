import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Shared Gemini client
  let aiClient: GoogleGenAI | null = null;
  function getGenAI(): GoogleGenAI | null {
    if (!aiClient && process.env.GEMINI_API_KEY) {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return aiClient;
  }

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Quiz Generator Endpoint
  app.post('/api/generate-quiz', async (req, res) => {
    try {
      const { topic, difficulty = 'medium', count = 10, existingQuestions = [] } = req.body;
      const ai = getGenAI();

      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API is not configured. Please check your GEMINI_API_KEY secret.',
        });
      }

      const prompt = `You are an absolute 2000s Rock, Noughties Emo, Muse, Green Day, and My Chemical Romance trivia mastermind and music journalist.
Generate ${count} high-quality, authentic, engaging multiple-choice trivia questions about: "${topic || 'Muse, Green Day, My Chemical Romance, and 2000s Noughties Emo'}".
Difficulty level: ${difficulty} (e.g. easy, medium, expert / true fan).

Topics should include rich details about:
- Muse (Showbiz, Origin of Symmetry, Absolution, Black Holes and Revelations, The Resistance, Matt Bellamy, Chris Wolstenholme, Dominic Howard, guitar gear, Wembley 2007, HAARP)
- Green Day (Dookie lore, American Idiot 2004 rock opera, 21st Century Breakdown, Billie Joe Armstrong, Mike Dirnt, Tre Cool, Broadway musical, Bullet in a Bible)
- My Chemical Romance (I Brought You My Bullets..., Three Cheers for Sweet Revenge, The Black Parade, Danger Days, Gerard Way, Mikey Way, Ray Toro, Frank Iero, Helena, The Black Parade tour)
- Noughties Emo & 2000s Alt-Rock (Fall Out Boy, Paramore, Jimmy Eat World, Taking Back Sunday, The Used, Dashboard Confessional, Hawthorne Heights, Brand New, Alexisonfire, Funeral for a Friend, Warped Tour culture, Myspace music boom)

CRITICAL RULES:
1. NEVER include or leak the answer inside the question text.
2. The correct answer MUST be evenly and randomly distributed among index 0, 1, 2, or 3 (DO NOT always make the first option the correct answer).
3. Avoid repeating these existing questions or concepts: ${JSON.stringify(existingQuestions.slice(-10))}.

Ensure all options are plausible, and provide a short, fun, fascinating "factoid" / explanation explaining the correct answer.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You generate accurate, entertaining 2000s Rock, Muse, Green Day, My Chemical Romance, and Noughties Emo trivia with 4 distinct multiple-choice options, exactly 1 correct answer index (randomly 0, 1, 2, or 3), an explanation factoid, and category tags. Never leak the answer in the question prompt.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING, description: 'The trivia question text.' },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Array of 4 possible answer choices.',
                },
                correctIndex: { type: Type.INTEGER, description: 'The zero-based index (0, 1, 2, or 3) of the correct answer in the options array. Vary this across questions!' },
                explanation: { type: Type.STRING, description: 'A fun, informative 1-2 sentence trivia factoid explaining why this is correct.' },
                category: { type: Type.STRING, description: 'Category like Muse Mastery, Green Day Opera, MCR Black Parade, Noughties Emo Anthems, Post-Hardcore & Pop-Punk, Complete The Lyric, Albums & Lore, or Deep Cuts.' },
                difficulty: { type: Type.STRING, description: 'easy, medium, or hard' },
              },
              required: ['question', 'options', 'correctIndex', 'explanation', 'category', 'difficulty'],
            },
          },
        },
      });

      const responseText = response.text || '[]';
      const parsedQuestions = JSON.parse(responseText);

      // Shuffle options and add unique IDs to guarantee answer position randomization
      const questionsWithIds = parsedQuestions.map((q: any, idx: number) => {
        const rawOptions = Array.isArray(q.options) ? q.options : ['A', 'B', 'C', 'D'];
        const correctOpt = rawOptions[q.correctIndex] ?? rawOptions[0];
        
        // Shuffle options array
        const indexedOptions = rawOptions.map((opt: string, i: number) => ({
          text: opt,
          isCorrect: i === q.correctIndex || opt === correctOpt,
        }));
        
        for (let i = indexedOptions.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
        }
        
        const newOptions = indexedOptions.map((o: any) => o.text);
        const newCorrectIndex = indexedOptions.findIndex((o: any) => o.isCorrect);

        return {
          ...q,
          id: `ai_${Date.now()}_${idx}_${Math.random().toString(36).substring(2, 6)}`,
          options: newOptions,
          correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
        };
      });

      return res.json({
        questions: questionsWithIds,
      });
    } catch (err: any) {
      console.error('Error generating quiz:', err);
      return res.status(500).json({
        error: err.message || 'Failed to generate quiz questions with Gemini.',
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`90s & Britpop Quiz server running on port ${PORT}`);
  });
}

startServer();
