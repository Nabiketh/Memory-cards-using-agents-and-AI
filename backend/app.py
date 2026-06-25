import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from ai import generate_card_from_memories
from models import init_db, save_card

load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize DB
mongo_db = init_db(os.getenv("MONGO_URI"))


@app.route("/", methods=["GET"])
def index():
    return jsonify({
        "name": "MemoryCards AI Backend",
        "status": "running",
        "endpoints": ["/health", "/generate_card", "/cards", "/cards/<card_id>"],
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@app.route("/generate_card", methods=["POST"])
def generate_card():
    payload = request.get_json()
    if not payload:
        return jsonify({"error": "invalid payload"}), 400

    required = ["recipient_name", "relationship", "occasion", "memories"]
    missing = [field for field in required if field not in payload or payload.get(field) in (None, "", [])]
    if missing:
        return jsonify({"error": f"missing fields: {', '.join(missing)}"}), 400

    if not isinstance(payload.get("memories"), list):
        return jsonify({"error": "memories must be a list"}), 400

    try:
        result = generate_card_from_memories(payload)
        card_id = save_card(mongo_db, {
            "user_id": payload.get("user_id"),
            "recipient": payload.get("recipient_name"),
            "occasion": payload.get("occasion"),
            "relationship": payload.get("relationship"),
            "memories": payload.get("memories"),
            "generated": result,
        })
        return jsonify({"card": result, "card_id": str(card_id)})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/cards", methods=["GET"])
def list_cards():
    cards = mongo_db.cards.find().sort([("_id", -1)]).limit(10)
    output = []
    for card in cards:
        card["_id"] = str(card["_id"])
        output.append(card)
    return jsonify({"cards": output})


@app.route("/cards/<card_id>", methods=["GET"])
def get_card(card_id):
    from bson.objectid import ObjectId

    try:
        card = mongo_db.cards.find_one({"_id": ObjectId(card_id)})
    except Exception:
        return jsonify({"error": "invalid card_id"}), 400

    if not card:
        return jsonify({"error": "card not found"}), 404

    card["_id"] = str(card["_id"])
    return jsonify({"card": card})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)))
