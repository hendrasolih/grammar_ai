import { GoogleGenAI } from '@google/genai';
import {
  GRAMMAR_SYSTEM_INSTRUCTION,
  buildGrammarPrompt,
} from '../prompts/grammarPrompt.js';
import { AppError } from '../utils/errors.js';

const MODEL = 'gemini-2.5-flash';
const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    original: { type: 'string' },
    corrected: { type: 'string' },
    explanation: { type: 'string' },
    grammarScore: { type: 'integer' },
  },
  required: ['original', 'corrected', 'explanation', 'grammarScore'],
};

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn(
    '[geminiService] Warning: GEMINI_API_KEY is not set. Grammar correction will fail until it is added to .env.'
  );
}

// Reads a numeric env var, clamping it to [min, max]. Falls back to `fallback`
// when the value is missing or not a valid number.
const readNumberEnv = (name, { min, max, integer, fallback }) => {
  const raw = process.env[name];
  if (raw === undefined || raw === '') {
    return fallback;
  }

  const parsed = integer ? Number.parseInt(raw, 10) : Number.parseFloat(raw);
  if (Number.isNaN(parsed)) {
    console.warn(
      `[geminiService] ${name}="${raw}" is not a valid number. Falling back to ${fallback}.`
    );
    return fallback;
  }

  const clamped = Math.min(Math.max(parsed, min), max);
  if (clamped !== parsed) {
    console.warn(
      `[geminiService] ${name}=${parsed} is out of range [${min}, ${max}]. Using ${clamped}.`
    );
  }
  return clamped;
};

// Tuned low by default: grammar correction should be consistent, not creative.
const GENERATION_CONFIG = {
  temperature: readNumberEnv('GEMINI_TEMPERATURE', {
    min: 0.0,
    max: 2.0,
    fallback: 0.2,
  }),
  topK: readNumberEnv('GEMINI_TOP_K', {
    min: 1,
    max: 40,
    integer: true,
    fallback: 40,
  }),
  topP: readNumberEnv('GEMINI_TOP_P', {
    min: 0.0,
    max: 1.0,
    fallback: 0.95,
  }),
};

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const parseGrammarResponse = (rawText) => {
  if (!rawText) {
    throw new AppError(502, 'Gemini returned an empty response.');
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new AppError(502, 'Gemini returned a response that is not valid JSON.');
  }

  const { original, corrected, explanation, grammarScore } = parsed;

  if (
    typeof original !== 'string' ||
    typeof corrected !== 'string' ||
    typeof explanation !== 'string' ||
    typeof grammarScore !== 'number' ||
    Number.isNaN(grammarScore)
  ) {
    throw new AppError(502, 'Gemini response did not match the expected structure.');
  }

  return {
    original,
    corrected,
    explanation,
    grammarScore,
  };
};

export const correctGrammarWithGemini = async (sentence) => {
  if (!apiKey) {
    throw new AppError(503, 'GEMINI_API_KEY is missing. Add it to the .env file.');
  }

  let response;
  try {
    response = await ai.models.generateContent({
      model: MODEL,
      contents: buildGrammarPrompt(sentence),
      config: {
        systemInstruction: GRAMMAR_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
        ...GENERATION_CONFIG,
      },
    });
  } catch (error) {
    throw new AppError(502, `Gemini API request failed: ${error.message}`);
  }

  return parseGrammarResponse(response.text);
};
