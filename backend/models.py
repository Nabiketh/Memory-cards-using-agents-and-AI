from typing import Optional
from pymongo import MongoClient
from bson.objectid import ObjectId


def init_db(mongo_uri: Optional[str]):
    if not mongo_uri:
        mongo_uri = "mongodb://localhost:27017/memorycards"
    client = MongoClient(mongo_uri)
    default_db = client.get_default_database()
    db = default_db if default_db is not None else client["memorycards"]
    return db


def save_card(db, card_doc: dict):
    cards = db.cards
    res = cards.insert_one(card_doc)
    return res.inserted_id
