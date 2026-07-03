import json
from typing import List, Dict, Any, Optional, Union
from tenacity import retry, stop_after_attempt, wait_exponential, retry_if_exception_type
import openai
from loguru import logger
from src.exceptions import LLMError
from src.config import get_settings

settings = get_settings()


class LLMClient:
    def __init__(self):
        if settings.llm_provider == "groq":
            self.client = openai.AsyncOpenAI(
                api_key=settings.groq_api_key,
                base_url="https://api.groq.com/openai/v1"
            )
            self.model = settings.groq_model
            logger.info("Using Groq LLM provider (async)")
        else:
            self.client = openai.AsyncOpenAI(api_key=settings.openai_api_key)
            self.model = settings.openai_model
            logger.info("Using OpenAI LLM provider (async)")

    @retry(
        stop=stop_after_attempt(3),
        wait=wait_exponential(multiplier=1, min=2, max=10),
        retry=retry_if_exception_type((openai.APIError, openai.RateLimitError, openai.APIConnectionError)),
        reraise=True
    )
    async def chat_completion(
        self,
        messages: List[Dict[str, str]],
        temperature: float = 0.3,
        function_call: Optional[Union[str, Dict[str, str]]] = None,
        functions: Optional[List[Dict]] = None,
    ) -> Dict[str, Any]:
        try:
            kwargs = {
                "model": self.model,
                "messages": messages,
                "temperature": temperature,
            }
            if functions:
                kwargs["functions"] = functions
                # function_call can be a string ("auto", "none") or a dict {"name": ...}
                if function_call is not None:
                    kwargs["function_call"] = function_call
            response = await self.client.chat.completions.create(**kwargs)
            return response.model_dump()
        except Exception as e:
            logger.error(f"LLM call failed: {e}")
            raise LLMError(f"Chat completion failed: {e}") from e

    async def extract_structured(self, prompt: str, function_schema: Dict) -> Dict:
        messages = [{"role": "user", "content": prompt}]
        response = await self.chat_completion(
            messages=messages,
            temperature=0,
            functions=[function_schema],
            function_call={"name": function_schema["name"]}
        )
        function_call_obj = response["choices"][0]["message"]["function_call"]
        args_json = function_call_obj["arguments"]
        return json.loads(args_json)

    async def simple_completion(self, prompt: str, temperature: float = 0.3) -> str:
        messages = [{"role": "user", "content": prompt}]
        response = await self.chat_completion(messages=messages, temperature=temperature)
        return response["choices"][0]["message"]["content"]