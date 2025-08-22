'use client'

import { useState } from 'react'

export default function Home() {
  const [input, setInput] = useState('')
  const [qaPairs, setQaPairs] = useState<{ question: string, answer: string }[]>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: input }),
    })

    const data = await res.json()
    const raw = data.reply

    // Parse response into Q&A pairs
    const regex = /Q\d+:(.*?)A\d+:(.*?)(?=Q\d+:|$)/gs
    const matches = [...raw.matchAll(regex)]

    const parsed = matches.map(match => ({
      question: match[1].trim(),
      answer: match[2].trim(),
    }))

    setQaPairs(parsed)
  }

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-10">
      <div className="max-w-xl w-full">
        <h1 className="text-4xl font-bold text-center mb-8 text-black">
          🧠 AI Interview Assistant
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. Microsoft Software Intern"
            className="w-full p-4 border border-gray-300 rounded shadow-sm placeholder-gray-500 text-gray-900"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
          >
            Generate Questions
          </button>
        </form>

        <div className="mt-8 space-y-6">
          {qaPairs.length === 0 ? (
            <div className="p-4 bg-white rounded shadow text-sm text-gray-600">
              Generated results will appear here...
            </div>
          ) : (
            qaPairs.map((qa, index) => (
              <div key={index} className="p-4 bg-white rounded shadow">
                <h3 className="font-semibold text-gray-800 mb-2">Q{index + 1}: {qa.question}</h3>
                <p className="text-gray-700">A{index + 1}: {qa.answer}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
