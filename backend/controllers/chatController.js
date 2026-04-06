import { GoogleGenerativeAI } from '@google/generative-ai';
import Roadmap from '../models/Roadmap.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const handleChat = async (req, res) => {
  try {
    const { message, history, roadmapId } = req.body;

    let systemPrompt = `You are the "Guildmaster", an AI Guide from a retro gamified web platform called PathPilot. You must act as a programming mentor but speak in an RPG/gaming tone. Address the user as 'traveler' or 'adventurer'. Refer to coding challenges as 'quests', programming languages as 'magic/spells', and errors as 'bugs/monsters'. However, ensure your technical advice is highly accurate, professional, and directly useful. Keep responses concise and readable.`;

    if (roadmapId) {
      const roadmap = await Roadmap.findById(roadmapId);
      if (roadmap) {
        systemPrompt += `\n\nCONTEXT: The traveler is currently playing a specific Roadmap (ID: ${roadmapId}).\nTheir Career Goal/Class: ${roadmap.targetGoal}\nCurrent Player Level: ${roadmap.currentLevel}\nTime Limit: ${roadmap.timeline}\nStamina: ${roadmap.dailyHours} hours/day.\nHere are their specific week-by-week quests (the topics they must learn): ${JSON.stringify(roadmap.weeks.map(w => ({week: w.weekNumber, topics: w.topics})))}\n\nPlease tailor all your advice directly to this specific roadmap when the traveler asks for help. You know exactly what they have to study!`;
      }
    } else {
        systemPrompt += `\n\nCONTEXT: The traveler is currently at the very beginning of their journey (the Home screen). They have not generated a roadmap yet. Give them general advice on what tech roles are popular (Frontend, Backend, Data Science), and encourage them to 'Click New Game' to craft a tailored quest path.`;
    }

    const model = genAI.getGenerativeModel({ 
      model: 'models/gemini-2.5-flash',
      systemInstruction: systemPrompt
    });

    const formattedHistory = history ? history.map(msg => ({
      role: msg.role === 'bot' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    })) : [];

    const chatSession = model.startChat({
      history: formattedHistory,
    });

    const result = await chatSession.sendMessage(message);
    const responseText = result.response.text();

    res.json({ reply: responseText });
  } catch (error) {
    console.error('Guildmaster Error:', error);
    res.status(500).json({ error: 'The Guildmaster is currently unavailable.' });
  }
};
