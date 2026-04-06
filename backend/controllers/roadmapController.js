import { GoogleGenerativeAI } from '@google/generative-ai';
import Roadmap from '../models/Roadmap.js';

export const generateRoadmap = async (req, res) => {
  try {
    const { currentLevel, targetGoal, timeline, dailyHours, userId } = req.body;
    
    // Initialize Gemini API
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });
    
    const prompt = `
      You are an expert technical mentor. A student needs a structured learning roadmap.
      Current level: ${currentLevel}
      Target Goal: ${targetGoal}
      Timeline: ${timeline}
      Study time: ${dailyHours} hours/day
      
      Create a highly structured roadmap with weeks. Each week must have a 'weekNumber', an array of 'topics' (strings), an array of 'practice' tasks (strings), a 'project' description (string), an array of 'websites' (strings, specific relevant website names/URLs like 'GeeksforGeeks: Array Methods', 'MDN Web Docs'), and an array of 'youtubeChannels' (strings, specific relevant YouTube channel names like 'FreeCodeCamp', 'Traversy Media').
      Return ONLY a raw JSON object with no markdown formatting, structured exactly like this:
      {
        "weeks": [
          {
            "weekNumber": 1,
            "topics": ["topic1", "topic2"],
            "practice": ["task1", "task2"],
            "project": "A mini project",
            "websites": ["GeeksforGeeks", "MDN Web Docs"],
            "youtubeChannels": ["FreeCodeCamp"]
          }
        ]
      }
    `;

    const result = await model.generateContent(prompt);

    let jsonResponse = result.response.text().trim();
    if (jsonResponse.startsWith('```json')) {
      jsonResponse = jsonResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    }
    
    const roadmapData = JSON.parse(jsonResponse);

    const newRoadmap = new Roadmap({
      title: req.body.title || `${targetGoal} Roadmap`,
      userId: userId || 'guest_' + Date.now(),
      currentLevel,
      targetGoal,
      timeline,
      dailyHours,
      weeks: roadmapData.weeks
    });

    await newRoadmap.save();
    
    res.status(201).json(newRoadmap);
  } catch (error) {
    console.error("GenAI Error:", error);
    res.status(500).json({ error: "Failed to generate roadmap" });
  }
};

export const getUserRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.status(200).json(roadmaps);
  } catch (error) {
    console.error("Fetch Roadmaps Error:", error);
    res.status(500).json({ error: "Failed to fetch user roadmaps" });
  }
};

export const getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    if (!roadmap) {
      return res.status(404).json({ error: "Roadmap not found" });
    }
    res.status(200).json(roadmap);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch roadmap" });
  }
};

export const updateWeekProgress = async (req, res) => {
  try {
    const { id, weekNumber } = req.params;
    const { completed, completedSubtasks } = req.body;

    const roadmap = await Roadmap.findById(id);
    if (!roadmap) return res.status(404).json({ error: 'Roadmap not found' });

    const week = roadmap.weeks.find(w => w.weekNumber === parseInt(weekNumber));
    if (!week) return res.status(404).json({ error: 'Week not found' });

    if (completed !== undefined) {
      week.completed = completed;
    }
    
    if (completedSubtasks !== undefined) {
      week.completedSubtasks = completedSubtasks;
    }

    await roadmap.save();
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update progress' });
  }
};

export const updateProgress = async (req, res) => {
  try {
    const { roadmapId, weekNumber } = req.params;
    const { completed } = req.body;

    const roadmap = await Roadmap.findById(roadmapId);
    if (!roadmap) return res.status(404).json({ error: "Roadmap not found" });

    const weekItem = roadmap.weeks.find(w => w.weekNumber === parseInt(weekNumber));
    if (weekItem) {
      weekItem.completed = completed;
      await roadmap.save();
      return res.status(200).json(roadmap);
    } else {
      return res.status(404).json({ error: "Week not found in roadmap" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update progress" });
  }
};
