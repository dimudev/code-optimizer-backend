import { generateText } from 'ai';
import type { CodeAction } from '../models/CodeHistory.js';

const SYSTEM_PROMPTS: Record<CodeAction, string> = {
  bugs: 'You are an elite QA Engineer. Analyze the following code, find security flaws, edge cases, or bugs, and provide a precise fix.',
  optimize: 'You are a Principal Software Engineer. Refactor the following code for maximum performance, efficiency, and readability without breaking its core functionality.',
  explain: 'You are a Senior Technical Instructor. Explain this code step-by-step in a highly pedagogical, clear, and structured way for a junior developer.'
}

export const generateAIResponse = async (code: string, action: CodeAction): Promise<string> => {

  const temperature = action === 'bugs' ? 0.1 : action === 'optimize' ? 0.3 : 0.7


  try {

    const { text } = await generateText({
    model: 'google/gemini-2.5-flash-lite',
    prompt: code,
    system: SYSTEM_PROMPTS[action],
    temperature
    });

    return text
    
  } catch (error) {
    console.error('AI Service Error:', error)
    throw new Error('Failed to generate AI response')
  }

}