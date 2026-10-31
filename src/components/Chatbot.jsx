import { useState, useRef, useEffect } from 'react';

const SUGGESTIONS = [
  "What projects have you worked on?",
  "Tell me about your tech stack",
  "What's your experience?",
  "Contact information"
];

export default function Chatbot({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Good day! How may I help you?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [closing, setClosing] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text = input) => {
    const message = text.trim();
    if (!message || isLoading) return;

    const history = [...messages, { sender: 'user', text: message }]
      .filter((msg) => msg.text !== 'Thinking...')
      .slice(-12)
      .map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text,
      }));

    setIsLoading(true);
    setMessages(prev => [...prev, { sender: 'user', text: message }, { sender: 'bot', text: 'Thinking...' }]);
    setInput('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.reply) {
        console.error('Chat request failed:', response.status, data?.error || response.statusText);
        throw new Error('Chat request failed');
      }

      setMessages(prev => {
        const msgs = prev.slice(0, -1);
        return [...msgs, { sender: 'bot', text: data.reply }];
      });
    } catch (error) {
      console.error('Chat request error:', error);
      setMessages(prev => {
        const msgs = prev.slice(0, -1);
        return [...msgs, { sender: 'bot', text: "My AI assistant is momentarily unavailable. Please feel free to email me directly at johnangeloconcepcion8@gmail.com" }];
      });
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onToggle();
    }, 350);
  };

  if (!isOpen && !closing) return null;

  return (
    <div className={`chat-container${closing ? ' closing' : ''}`}>
      <div className="chat-header">
        <div className="chat-title">
          <span className="chat-status-dot"></span>
          Angelo's Assistant
        </div>
        <button className="close-chat" onClick={handleClose}>
          <i className="fa-solid fa-minus"></i>
        </button>
      </div>
      <div className="chat-body" ref={bodyRef}>
        {messages.map((msg, i) => (
          <div key={i} className={msg.sender === 'bot' ? 'bot-message' : 'user-message'}>
            {msg.text}
          </div>
        ))}
        {messages.length === 1 && (
          <div className="chat-suggestions">
            {SUGGESTIONS.map((s, i) => (
              <button key={i} className="chat-suggestion-chip" onClick={() => handleSend(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="chat-input-area">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          disabled={isLoading}
        />
        <button onClick={() => handleSend()} disabled={isLoading}>
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
}
