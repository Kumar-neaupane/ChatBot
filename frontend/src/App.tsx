import React, { useState, useEffect, useRef } from 'react';
import './App.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

const EMOJIS = [
  '😊','😀','😁','😂','🤣','🙂','😉','😍','😘','🤗','🤔','😎','😇','😅','😭','😴','🤤','😜','😋','😏',
  '🤩','🤯','🥳','😤','😡','👍','👎','👏','🙏','💪','🔥','✨','🎉','💯','❤️','🧡','💛','💚','💙','💜',
  '🖤','🤍','🤎','⭐','🌟','⚡','☀️','🌈','❄️','☔','🍀','🌸','🍕','🍔','🍟','🍩','🍪','🍫','🍎','🍉',
  '🍇','🍓','⚽','🏀','🎮','🎧','📚','✏️','💡','🚀'
];

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  
  const chatHistoryRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Add welcome message
    const welcomeMessage: Message = {
      id: 'welcome',
      text: "Welcome to Neupane AI! I'm powered by advanced AI technology and ready to help you with anything you need. Ask me questions, get assistance, or just have a conversation!",
      sender: 'bot',
      timestamp: getCurrentTime()
    };
    setMessages([welcomeMessage]);
    
    // Auto-focus input
    setTimeout(() => inputRef.current?.focus(), 500);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      if (chatHistoryRef.current) {
        chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
      }
    }, 100);
  };

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: getCurrentTime()
    };
    setMessages(prev => [...prev, newMessage]);
    setMessageCount(prev => prev + 1);
  };

  const insertEmojiAtCursor = (emoji: string) => {
    const input = inputRef.current;
    if (!input) return;

    const start = input.selectionStart || input.value.length;
    const end = input.selectionEnd || input.value.length;
    const before = input.value.substring(0, start);
    const after = input.value.substring(end);
    const newValue = before + emoji + after;
    
    setInputValue(newValue);
    
    // Set cursor position after emoji
    setTimeout(() => {
      const pos = start + emoji.length;
      input.setSelectionRange(pos, pos);
      input.focus();
    }, 0);
    
    setShowEmojiPicker(false);
  };

  const fetchReply = async (userMessage: string) => {
    try {
      const response = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();
      setIsTyping(false);

      if (!response.ok) {
        throw new Error(data?.reply || 'Server error');
      }

      const reply = data?.reply || 'No response received.';
      addMessage(reply, 'bot');
    } catch (err) {
      addMessage('❌ Failed to fetch response. Please ensure the backend is running.', 'bot');
    }
  };

  const sendMessage = () => {
    const message = inputValue.trim();
    if (!message || isTyping) return;

    addMessage(message, 'user');
    setInputValue('');
    setIsTyping(true);
    setShowEmojiPicker(false);
    
    fetchReply(message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleEmojiClick = (emoji: string) => {
    insertEmojiAtCursor(emoji);
  };

  const toggleEmojiPicker = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleClickOutside = (e: React.MouseEvent) => {
    if (showEmojiPicker && !(e.target as Element).closest('.emoji-picker') && 
        !(e.target as Element).closest('.action-button')) {
      setShowEmojiPicker(false);
    }
  };

  return (
    <div className="app" onClick={handleClickOutside}>
      <div className="floating-elements">
        <div className="floating-circle"></div>
        <div className="floating-circle"></div>
        <div className="floating-circle"></div>
      </div>

      <div className="chat-container">
        <div className="chat-header">
          <div className="header-content">
            <h1>
              <i className="fas fa-robot"></i>
              Neupane AI
            </h1>
            <div className="status-indicator">
              <div className="status-dot"></div>
              <span>Online & Ready</span>
            </div>
          </div>
        </div>
        
        <div className="chat-history" ref={chatHistoryRef}>
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.sender}`}>
              <div>{message.text}</div>
              <span className="message-time">{message.timestamp}</span>
            </div>
          ))}
          
          {isTyping && (
            <div className="message thinking" id="typingIndicator">
              <div className="typing-indicator">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          )}
        </div>
        
        <div className="chat-input-container">
          <div className="input-wrapper">
            <input 
              ref={inputRef}
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              className="chat-input" 
              placeholder="Type your message here..."
              autoComplete="off"
              maxLength={1000}
              spellCheck={false}
              disabled={isTyping}
            />
            <div className="input-actions">
              <button 
                className="action-button" 
                onClick={toggleEmojiPicker}
                title="Add emoji"
                disabled={isTyping}
              >
                <i className="far fa-smile"></i>
              </button>
            </div>
            
            {showEmojiPicker && (
              <div className="emoji-picker">
                <div className="emoji-grid">
                  {EMOJIS.map((emoji, index) => (
                    <button
                      key={index}
                      className="emoji-item"
                      onClick={() => handleEmojiClick(emoji)}
                      type="button"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <button 
            onClick={sendMessage}
            className="send-button" 
            title="Send message"
            disabled={isTyping || !inputValue.trim()}
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
