import requests


def main():
    url = "http://127.0.0.1:5000/generate_card"
    payload = {
        "recipient_name": "Rahul",
        "relationship": "college friend",
        "occasion": "Birthday",
        "memories": [
            "first met in college",
            "won the cricket tournament together",
            "studied late-night for exams",
        ],
    }

    response = requests.post(url, json=payload)
    print("Status:", response.status_code)
    try:
        print("Response:", response.json())
    except ValueError:
        print("Response text:", response.text)


if __name__ == "__main__":
    main()
