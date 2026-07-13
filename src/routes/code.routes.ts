import { Router } from 'express';
import { analyzeCode, getHistory, getHistoryById } from '../controllers/code.controller.js';

const router: Router = Router()


router.post('/analyze', analyzeCode)
router.get('/analyze/history', getHistory)
router.get('/analyze/history/:id', getHistoryById)
export default router