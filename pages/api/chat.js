const RESUME = `
Mohammad Salman Sunakal — AI Engineer
Email: salman.sunakal.de@gmail.com | +49 1556 571 0910
Portfolio: portfolio-salman-three.vercel.app

EXPERIENCE
AI Engineer Intern — Herbs Are My World, Cyprus (Mar–May 2026)
- Built 5 production AI systems: Telegram chatbot (Llama 3.1, n8n, Ollama),
  mobile inference pipeline (Qwen2.5-7B on Android, Flask), video subtitle
  pipeline (Whisper, FFmpeg), Discord bot (Ollama, Trello, Miro, Docker),
  bilingual RAG chatbot (LangChain, FAISS, Ollama, Streamlit)
- 100% local inference, zero cloud cost

Associate Consultant — Intellect Design Arena, Chennai (Aug 2023–Sep 2025)
- iCustody capital markets platform, Java/Spring Boot/Pro*C
- 30% faster transactions, 90% faster report generation, 5+ client implementations

Java Developer — Intellect Design Arena (Nov 2022–Aug 2023)

EDUCATION
M.Sc. Artificial Intelligence — BTU Cottbus-Senftenberg (Oct 2025–present)
B.Tech Computer Science — JNTUA (2018–2022)

SKILLS
AI/ML: Ollama, LangChain, FAISS, Whisper, HuggingFace, RAG, n8n
Backend: Python, Java, Flask, FastAPI, Spring Boot, REST APIs
DevOps: Docker, Docker Compose, Nginx, Linux, Git
DBs: MySQL, Oracle, MongoDB, FAISS
Languages: English C1, German B1
`

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { message } = req.body
  if (!message) return res.status(400).json({ error: 'No message' })

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        max_tokens: 512,
        temperature: 0.7,
        messages: [
          {
            role: 'system',
            content: `You are Salman's portfolio assistant. Answer questions about Salman using only the resume below. Be concise and friendly. If asked something not in the resume, say you don't have that info but they can reach Salman at salman.sunakal.de@gmail.com.\n\n${RESUME}`
          },
          { role: 'user', content: message }
        ]
      })
    })

    const data = await response.json()
    if (!data.choices) return res.status(500).json({ error: 'Groq error', detail: data })
    res.json({ reply: data.choices[0].message.content })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}