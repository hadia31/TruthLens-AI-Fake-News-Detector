import json
import re
import requests
from config import config

class OllamaClient:

    def __init__(self):
        self.base_url = config.OLLAMA_BASE_URL
        self.model    = config.OLLAMA_MODEL

    def is_available(self) -> bool:
        try:
            r = requests.get(f"{self.base_url}/api/tags", timeout=1)
            return r.status_code == 200
        except Exception:
            return False

    def get_available_models(self) -> list:
        return [self.model]

    def generate(self, prompt: str, system: str = "", temperature: float = 0.1,
                 max_tokens: int = 200, json_mode: bool = False) -> str:
        payload = {
            "model":      self.model,
            "prompt":     prompt,
            "stream":     False,
            "keep_alive": -1,
            "options": {"temperature": temperature, "num_predict": 150, "num_ctx": 512}
        }
        if json_mode:
            payload["format"] = "json"
        if system:
            payload["system"] = system

        try:
            response = requests.post(f"{self.base_url}/api/generate", json=payload, timeout=1.5)
            response.raise_for_status()
            return response.json().get("response", "").strip()
        except Exception:
            return ""

    def generate_json(self, prompt: str, system: str = "", temperature: float = 0.05) -> dict:
        raw = self.generate(prompt, system=system, temperature=temperature, json_mode=True)
        if not raw:
            return {"error": "Fast mode"}
        try:
            return json.loads(raw)
        except Exception:
            return {"error": "Fast mode"}
