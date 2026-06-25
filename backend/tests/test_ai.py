import unittest
from unittest.mock import MagicMock, patch

import ai


class GenerateCardFromMemoriesTests(unittest.TestCase):
    def test_uses_configured_openai_client_when_available(self):
        payload = {
            "recipient_name": "Maya",
            "relationship": "best friend",
            "occasion": "Birthday",
            "memories": ["shared many sunsets", "studied together"],
        }
        mock_client = MagicMock()
        mock_client.chat.completions.create.return_value = {
            "choices": [
                {
                    "message": {
                        "content": '{"title": "A warm wish", "theme": "joyful", "pages": ["Hello"], "closing": "With love"}'
                    }
                }
            ]
        }

        with patch.object(ai, "openai_client", mock_client, create=True):
            result = ai.generate_card_from_memories(payload)

        self.assertEqual(result["title"], "A warm wish")
        self.assertEqual(result["theme"], "joyful")
        mock_client.chat.completions.create.assert_called_once()


if __name__ == "__main__":
    unittest.main()
