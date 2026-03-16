import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getLocalResponse, SYSTEM_PROMPT } from '../data/portfolioKnowledge'

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

const SUGGESTIONS = [
  'Who is Harshit?',
  'What tech does he use?',
  'Tell me about ParkEz',
  'How to contact him?',
]

function MarkdownText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|•[^\n]+|\n)/g)
  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
        }
        if (part === '\n') return <br key={i} />
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}

async function askClaude(messages) {
  if (!API_KEY || API_KEY === 'your_anthropic_api_key_here') {
    throw new Error('NO_KEY')
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 400,
      system: SYSTEM_PROMPT,
      messages,
    }),
  })

  if (!response.ok) throw new Error('API_ERROR')
  const data = await response.json()
  return data.content[0].text
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm Harshit's AI assistant. I can answer questions about his skills, projects, and background. What would you like to know? 👋",
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isTyping])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  const sendMessage = async (text) => {
    const userText = text || input.trim()
    if (!userText || isLoading) return

    setInput('')
    const userMsg = { role: 'user', content: userText }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setIsLoading(true)
    setIsTyping(true)

    try {
      let reply
      const apiMessages = newMessages
        .filter(m => m.role !== 'assistant' || messages.indexOf(m) > 0)
        .map(m => ({ role: m.role, content: m.content }))

      try {
        reply = await askClaude(apiMessages)
      } catch (err) {
        // Fallback to local knowledge base
        await new Promise(r => setTimeout(r, 800))
        reply = getLocalResponse(userText)
      }

      setIsTyping(false)
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setIsTyping(false)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm having trouble right now. Try asking about Harshit's skills, projects, or how to contact him!",
      }])
    }

    setIsLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-[200] w-80 sm:w-96 flex flex-col"
            style={{ maxHeight: '520px' }}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div
              className="flex flex-col overflow-hidden rounded-2xl"
              style={{
                background: 'rgba(8,8,16,0.95)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(99,102,241,0.25)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.1)',
              }}
            >
              {/* Header */}
              <div
                className="flex items-center gap-3 px-4 py-3 border-b border-white/5"
                style={{ background: 'rgba(99,102,241,0.08)' }}
              >
                <div className="relative">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                  >
                    AI
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-space-900" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-white text-sm">Harshit's AI Assistant</div>
                  <div className="text-[10px] text-green-400 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-green-400 inline-block" />
                    Online · Powered by Claude AI
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: '320px' }}>
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div
                        className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold text-white mr-2 mt-0.5 shrink-0"
                        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', minWidth: '24px' }}
                      >
                        AI
                      </div>
                    )}
                    <div
                      className="max-w-[85%] px-3 py-2 rounded-xl text-sm leading-relaxed"
                      style={{
                        background: msg.role === 'user'
                          ? 'linear-gradient(135deg, rgba(99,102,241,0.5), rgba(168,85,247,0.5))'
                          : 'rgba(255,255,255,0.05)',
                        border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.06)',
                        color: msg.role === 'user' ? '#fff' : 'rgba(226,232,240,0.9)',
                      }}
                    >
                      <MarkdownText text={msg.content} />
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold text-white mr-2 mt-0.5 shrink-0"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', minWidth: '24px' }}
                    >
                      AI
                    </div>
                    <div
                      className="px-4 py-3 rounded-xl flex items-center gap-1.5"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      {[0, 1, 2].map(i => (
                        <motion.div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              {messages.length === 1 && (
                <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map(s => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="px-2.5 py-1 rounded-full text-[11px] text-indigo-300 hover:text-white hover:bg-indigo-500/30 transition-all"
                      style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="p-3 border-t border-white/5">
                <div
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything about Harshit..."
                    className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
                    disabled={isLoading}
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={!input.trim() || isLoading}
                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-all disabled:opacity-30"
                    style={{
                      background: input.trim() ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'rgba(99,102,241,0.2)',
                    }}
                  >
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
                <p className="text-[9px] text-slate-700 text-center mt-2">
                  Powered by Claude AI · Portfolio knowledge base
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB toggle button */}
      <motion.button
        className="fixed bottom-6 right-6 z-[200] w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
        style={{
          background: isOpen
            ? 'rgba(30,30,50,0.95)'
            : 'linear-gradient(135deg, #6366f1, #a855f7)',
          border: '1px solid rgba(99,102,241,0.4)',
          boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
        }}
        onClick={() => setIsOpen(o => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, type: 'spring' }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.svg
              key="close"
              className="w-5 h-5 text-white"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification pulse */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex w-3.5 h-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-400" />
          </span>
        )}
      </motion.button>
    </>
  )
}
