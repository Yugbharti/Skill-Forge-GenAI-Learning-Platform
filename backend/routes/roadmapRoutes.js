import express from 'express';
import { generateRoadmap, getRoadmap, updateWeekProgress, updateProgress, getUserRoadmaps } from '../controllers/roadmapController.js';

const router = express.Router();

router.post('/generate', generateRoadmap);
router.get('/user/:userId', getUserRoadmaps);
router.get('/:id', getRoadmap);
router.put('/:id/week/:weekNumber', updateWeekProgress);
router.put('/:roadmapId/week/:weekNumber/progress', updateProgress);

export default router;
