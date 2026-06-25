# MemoryCards AI — Backend (Flask)

This folder contains a minimal Flask backend for the MemoryCards AI prototype.

Prerequisites
- Python 3.10+
- A running MongoDB instance
- An OpenAI API key

Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env to add your OPENAI_API_KEY and MONGO_URI
```

Run

```bash
set FLASK_APP=app.py
set FLASK_DEBUG=1
python -m flask run --host=0.0.0.0 --port=5000
```

Endpoints
- `GET /` — welcome and available endpoints
- `GET /health` — health check
- `POST /generate_card` — generate a personalized card from memories
- `GET /cards` — list recent generated cards
- `GET /cards/<card_id>` — get a saved card by ID

Example request

```bash
curl http://127.0.0.1:5000/generate_card \
  -H "Content-Type: application/json" \
  -d '{"recipient_name":"Rahul","relationship":"college friend","occasion":"Birthday","memories":["first met in college","won the cricket tournament together","studied late-night for exams"]}'
```

Python sample

```bash
python sample_request.py
```
