import type {Request, Response} from 'express'
import { generateAIResponse } from '../services/ai.service.js';
import { CodeHistory, type CodeAction } from '../models/CodeHistory.js';

interface AnalyzeCodeBody {
  code?: string
  action?: CodeAction
}

export const analyzeCode = async (
  req: Request<unknown, unknown, AnalyzeCodeBody>, 
  res: Response
): Promise<void> => {

 const {code, action} = req.body

 if (!code || !action) {

     res.status(400).json({
      error: 'Bad Request',
      message: 'Missing parameters, code and action are required'
    }); 
    return
 }

 try {
  
  const aiResponse = await generateAIResponse(code, action)

  const history = new CodeHistory({action, originalCode: code, aiResponse, })
  await history.save()

  res.status(201).json({
    result: history
  })

 } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
 }

 }