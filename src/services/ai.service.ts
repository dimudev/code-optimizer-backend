import { streamText } from 'ai'
import type { CodeAction } from '../models/CodeHistory.js'

const SYSTEM_PROMPTS: Record<CodeAction, string> = {
  bugs: 'You are an elite QA Engineer. Analyze the following code, find security flaws, edge cases, or bugs, and provide a precise fix.',
  optimize: 'You are a Principal Software Engineer. Refactor the following code for maximum performance, efficiency, and readability without breaking its core functionality.',
  explain: 'You are a Senior Technical Instructor. Explain this code step-by-step in a highly pedagogical, clear, and structured way for a junior developer.'
};

export const generateAIResponse = (code: string, action: CodeAction): ReturnType<typeof streamText> => {
  const temperature = action === 'bugs' ? 0.1 : action === 'optimize' ? 0.3 : 0.7

  return streamText({
    model: 'google/gemini-2.5-flash-lite',
    prompt: code,
    system: SYSTEM_PROMPTS[action],
    temperature
  })
}