# Docs: free / local AI providers for LingoCoach
#
# Recommended order when Gemini free quota is 0:
# 1) Groq   -> console.groq.com (no credit card)
# 2) OpenRouter free models -> openrouter.ai
# 3) Ollama local -> https://ollama.com
#
# Switch provider with AI_PROVIDER in .env.local (then restart npm run dev).

## Groq
# AI_PROVIDER=groq
# GROQ_API_KEY=gsk_...
# GROQ_MODEL=llama-3.3-70b-versatile

## OpenRouter
# AI_PROVIDER=openrouter
# OPENROUTER_API_KEY=sk-or-...
# OPENROUTER_MODEL=meta-llama/llama-3.3-70b-instruct:free

## Ollama (local fallback)
# 1. Install Ollama for Windows from https://ollama.com
# 2. Open a terminal and pull a model:
#      ollama pull llama3.2
# 3. Confirm the local API responds:
#      curl http://127.0.0.1:11434/api/tags
# 4. Set in .env.local:
#      AI_PROVIDER=ollama
#      OLLAMA_BASE_URL=http://127.0.0.1:11434/v1
#      OLLAMA_MODEL=llama3.2
# 5. Restart: npm run dev
# 6. Test Grammar Capsules evaluate flow (2nd attempt forces AI).
#
# Alternative local models:
#   ollama pull qwen2.5
#   OLLAMA_MODEL=qwen2.5
