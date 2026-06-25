import json
import os
import re

try:
    from openai import OpenAI
except ImportError:  # pragma: no cover - fallback for older package versions
    OpenAI = None


openai_client = None

if os.getenv("OPENAI_API_KEY") and OpenAI is not None:
    try:
        openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    except Exception:
        openai_client = None


def build_prompt(payload: dict) -> str:
    recipient = payload.get("recipient_name", "friend")
    relationship = payload.get("relationship", "special")
    occasion = payload.get("occasion", "a celebration")
    memories = payload.get("memories", [])

    memories_text = "\n".join(f"- {m}" for m in memories)
    memories_text = memories_text or "- We have shared many fond moments together."

    prompt = f"""
You are a creative assistant that converts shared memories into a short, emotional, and occasion-appropriate greeting card.

Recipient: {recipient}
Relationship: {relationship}
Occasion: {occasion}

Shared memories:
{memories_text}

Produce only a JSON object with exactly these fields:
- title: a short title for the card (5-8 words)
- theme: one-word emotional theme (for example, nostalgic, joyful, heartfelt, playful)
- pages: an array of 3 to 5 short paragraph strings, each 1-2 sentences
- closing: a short closing line

Keep the language warm and personal. Do not include any extra text outside the JSON.
"""
    return prompt


def extract_json(text: str) -> dict:
    # Attempt to extract a JSON object from the model output
    match = re.search(r"\{.*\}", text, re.DOTALL)
    candidate = match.group(0) if match else text
    candidate = candidate.strip()
    try:
        return json.loads(candidate)
    except json.JSONDecodeError:
        # Try to fix common issues
        fixed = candidate.replace("\n", " ").replace("\"\"", "\"")
        return json.loads(fixed)


def default_card(payload: dict) -> dict:
    recipient = payload.get("recipient_name", "friend")
    occasion = payload.get("occasion", "a special day")
    relationship = payload.get("relationship", "friendship")
    memories = payload.get("memories", [])[:4]

    return {
        "title": f"Happy {occasion}, {recipient}!",
        "theme": "heartfelt",
        "pages": [
            f"Our {relationship} has been filled with moments I will always treasure.",
            f"From {memories[0]} to {memories[-1] if memories else 'now'}, every memory makes this day brighter.",
            "I’m grateful for the laughter, support, and stories we share.",
        ],
        "closing": f"Happy {occasion}, {recipient}. Here's to many more memories.",
    }


def generate_card_from_memories(payload: dict) -> dict:
    if not openai_client:
        return default_card(payload)

    prompt = build_prompt(payload)
    try:
        if hasattr(openai_client, "chat"):
            response = openai_client.chat.completions.create(
                model=os.getenv("OPENAI_MODEL", "gpt-3.5-turbo"),
                messages=[
                    {"role": "system", "content": "You are a helpful assistant that returns only valid JSON."},
                    {"role": "user", "content": prompt},
                ],
                max_tokens=450,
                temperature=0.8,
            )
            if isinstance(response, dict):
                content = response["choices"][0]["message"]["content"].strip()
            else:
                content = response.choices[0].message.content.strip()
        else:
            response = openai_client.ChatCompletion.create(
                model=os.getenv("OPENAI_MODEL", "gpt-3.5-turbo"),
                messages=[
                    {"role": "system", "content": "You are a helpful assistant that returns only valid JSON."},
                    {"role": "user", "content": prompt},
                ],
                max_tokens=450,
                temperature=0.8,
            )
            content = response["choices"][0]["message"]["content"].strip()
    except Exception:
        return default_card(payload)

    return extract_json(content)
