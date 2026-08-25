import { useState, useRef, useEffect } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import './App.css'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
}

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY || ''
)
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

function App() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apiKeyError, setApiKeyError] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Check if API key is configured
    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      setApiKeyError(true)
    }
  }, [])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading || apiKeyError) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    }

// Comment

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Process text: remove lines starting with //
    const processedText = input
      .split('\n')
      .filter((line) => !/^\s*\/\//.test(line))
      .join('\n')
      .trim()

    try {
      const result = await model.generateContent(processedText)
      const aiText =
        result.response.text() ||
        'Sorry, I could not generate a response.'

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        sender: 'ai',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      console.error('Error calling Gemini API:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Error: Failed to get response from Gemini. Please check your API key.',
        sender: 'ai',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>AI Chat with Gemini</h1>
        {apiKeyError && (
          <div className="api-key-error">
            ⚠️ Please set VITE_GEMINI_API_KEY in .env file
          </div>
        )}
      </div>

      <div className="messages-area">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>Start a conversation with Gemini</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`message message-${message.sender}`}>
              <div className="message-content">{message.text}</div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="message message-ai">
            <div className="message-content">
              <span className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="input-form">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={isLoading || apiKeyError}
          className="message-input"
          rows={5}
        />
        <button
          type="submit"
          disabled={isLoading || apiKeyError}
          className="send-button"
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Sending...
            </>
          ) : (
            'Send'
          )}
        </button>
      </form>
    </div>
  )
}

export default App
