// src/services/aiService.js
require('dotenv').config();
const { OpenAI } = require('openai');

const DEFAULT_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

// Initialize OpenAI client if API key is set
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

/**
 * Extract the first JSON object found in a string.
 * Returns parsed object or null if parsing fails.
 */
function extractJson(text) {
  try {
    const cleaned = String(text)
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();

    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      const jsonStr = cleaned.slice(firstBrace, lastBrace + 1);
      return JSON.parse(jsonStr);
    }
  } catch (_) {
    // ignore errors
  }
  return null;
}

function normalizeMemories(memories) {
  if (Array.isArray(memories)) {
    return memories.map((memory) => String(memory).trim()).filter(Boolean);
  }

  if (typeof memories === 'string') {
    return memories
      .split(/\r?\n/)
      .map((memory) => memory.trim())
      .filter(Boolean);
  }

  return [];
}

function buildContext({ recipient_name, relationship, occasion, memories, matter }) {
  const normalizedMemories = normalizeMemories(memories);
  const normalizedMatter = typeof matter === 'string' ? matter.trim() : '';

  return {
    recipient_name: recipient_name || 'Friend',
    relationship: relationship || 'special person',
    occasion: occasion || 'a special day',
    matter: normalizedMatter || normalizedMemories.join('\n'),
    memories: normalizedMemories,
  };
}

function normalizePages(generated, context) {
  if (Array.isArray(generated.pages)) {
    const pages = generated.pages.map((page) => String(page).trim()).filter(Boolean);
    if (pages.length > 0) return pages;
  }

  if (generated.message) {
    return String(generated.message)
      .split(/\n{2,}/)
      .map((page) => page.trim())
      .filter(Boolean);
  }

  return [
    `Dear ${context.recipient_name},`,
    context.matter || `Wishing you a wonderful ${context.occasion}.`,
    `Happy ${context.occasion}.`,
  ];
}

function normalizeGeneratedCard(generated, context, agent) {
  return {
    title: generated.title || `Happy ${context.occasion}`,
    theme: generated.theme || context.occasion,
    pages: normalizePages(generated, context),
    closing: generated.closing || '',
    agent,
  };
}

function formatOpenAIError(err) {
  if (err.status) return `OpenAI request failed with status ${err.status}`;
  if (err.code) return `OpenAI request failed with code ${err.code}`;
  return err.message || 'OpenAI request failed';
}

function defaultCard(context, reason = 'AI service unavailable') {
  const sourceMatter = context.matter || context.memories.join(', ');
  const personalLine = sourceMatter
    ? `I keep thinking about ${sourceMatter}. Those moments make this ${context.occasion} feel even more meaningful.`
    : `Your presence has made so many ordinary days feel special.`;

  return normalizeGeneratedCard(
    {
      title: `Happy ${context.occasion}, ${context.recipient_name}`,
      theme: 'heartfelt',
      pages: [
        `Dear ${context.recipient_name},`,
        personalLine,
        `As my ${context.relationship}, you deserve a card that feels warm, personal, and true to what we share.`,
        `Wishing you a beautiful ${context.occasion} filled with happiness, love, and more memories worth holding on to.`,
      ],
      closing: 'With love and warm wishes',
    },
    context,
    {
      mode: 'fallback',
      reason,
    }
  );
}

async function callJsonAgent(agentName, systemPrompt, payload, temperature = 0.6) {
  const response = await openai.chat.completions.create({
    model: DEFAULT_MODEL,
    messages: [
      {
        role: 'system',
        content: `${systemPrompt}\nReturn only one valid JSON object. Do not include markdown, comments, or extra text.`,
      },
      {
        role: 'user',
        content: JSON.stringify(payload, null, 2),
      },
    ],
    temperature,
  });

  const content = response.choices?.[0]?.message?.content || '';
  const parsed = extractJson(content);

  if (!parsed) {
    throw new Error(`${agentName} did not return valid JSON`);
  }

  return parsed;
}

async function runAgenticCardWorkflow(context) {
  const strategy = await callJsonAgent(
    'Card strategist',
    [
      'You are the Card Strategist Agent for MemoryCards AI.',
      'Understand the user-provided matter, relationship, and occasion.',
      'Create a concise creative strategy for a greeting card.',
      'Do not write the final card yet.',
      'Use this JSON shape: {"intent":"...","tone":"...","keyDetails":["..."],"structure":["..."],"cautions":["..."]}.',
    ].join(' '),
    { context },
    0.3
  );

  const draft = await callJsonAgent(
    'Card writer',
    [
      'You are the Card Writer Agent for MemoryCards AI.',
      'Write a heartfelt card from the context and creative strategy.',
      'Use the user matter as source material, but make the wording polished and card-ready.',
      'Keep it personal, specific, and sincere.',
      'Use this JSON shape: {"title":"...","theme":"...","pages":["..."],"closing":"..."}.',
    ].join(' '),
    { context, strategy },
    0.75
  );

  const finalCard = await callJsonAgent(
    'Card editor',
    [
      'You are the Card Editor Agent for MemoryCards AI.',
      'Improve the draft for warmth, clarity, occasion fit, and personalization.',
      'Remove generic filler and keep the card concise enough to read comfortably.',
      'Return the final publishable card.',
      'Use this JSON shape: {"title":"...","theme":"...","pages":["..."],"closing":"...","review":{"checks":["..."],"revised":true}}.',
    ].join(' '),
    { context, strategy, draft },
    0.45
  );

  return normalizeGeneratedCard(finalCard, context, {
    mode: 'planner-writer-editor',
    model: DEFAULT_MODEL,
    strategy: {
      intent: strategy.intent,
      tone: strategy.tone,
      keyDetails: strategy.keyDetails || [],
    },
    review: finalCard.review || null,
  });
}

/**
 * Generate a personalized greeting card through an agentic planner/writer/editor flow.
 * Falls back to a local template when the API is unavailable.
 */
async function generateCardFromMemories({ recipient_name, relationship, occasion, memories, matter }) {
  const context = buildContext({ recipient_name, relationship, occasion, memories, matter });

  if (!openai) {
    return defaultCard(context);
  }

  try {
    return await runAgenticCardWorkflow(context);
  } catch (err) {
    const safeReason = formatOpenAIError(err);
    console.error('OpenAI error:', safeReason);
    return defaultCard(context, safeReason);
  }
}

module.exports = { generateCardFromMemories };
