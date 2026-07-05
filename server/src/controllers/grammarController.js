import { correctGrammarWithGemini } from '../services/geminiService.js';
import { sendSuccess, sendError } from '../utils/response.js';

const validateSentence = (sentence) => {
  if (sentence === undefined || sentence === null) {
    return 'Sentence is required.';
  }
  if (typeof sentence !== 'string') {
    return 'Sentence must be a string.';
  }
  if (sentence.trim().length === 0) {
    return 'Sentence cannot be empty.';
  }
  if (sentence.length > 500) {
    return 'Sentence must be 500 characters or fewer.';
  }
  return null;
};

export const checkGrammar = async (req, res) => {
  const { sentence } = req.body;

  const error = validateSentence(sentence);
  if (error) {
    return sendError(res, error, 400);
  }

  try {
    const data = await correctGrammarWithGemini(sentence);
    return sendSuccess(res, data);
  } catch (err) {
    console.error('[grammarController] Grammar correction failed:', err.message);
    return sendError(res, err.message, err.statusCode || 500);
  }
};
