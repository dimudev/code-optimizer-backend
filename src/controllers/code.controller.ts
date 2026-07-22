import type { Request, Response } from 'express'
import mongoose from 'mongoose'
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
  const { code, action } = req.body

  if (!code || !action) {
    res.status(400).json({
      error: 'Bad Request',
      message: 'Missing parameters, code and action are required'
    })
    return
  }

  try {
    const result = generateAIResponse(code, action)

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.setHeader('Transfer-Encoding', 'chunked')

    for await (const textChunk of result.textStream) {
      res.write(textChunk)
    }

    res.end()

    const fullText = await result.text
    const history = new CodeHistory({
      action,
      originalCode: code,
      aiResponse: fullText,
    });
    await history.save()

  } catch (error) {
    console.error('Error in analyzeCode:', error)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const getHistory = async (req: Request, res: Response): Promise<void> => {

  try {

    const allHistory = await CodeHistory.find({}).sort({ createdAt: -1 })

    res.status(200).json({
      result: allHistory
    })

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }

}

export const getHistoryById = async (req: Request, res: Response): Promise<void> => {

  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) {

    res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid ID format'
    })
    return
  }

  try {

    const historyRecord = await CodeHistory.findById(id)

    if (!historyRecord) {
      res.status(404).json({
        error: 'Not found',
        message: 'History record not found',
      })

      return
    }

    res.status(200).json({
      result: historyRecord
    })

  } catch (error) {
    console.error('Error fetching history by ID:', error)
    res.status(500).json({ error: 'Internal server error' })
  }


}
