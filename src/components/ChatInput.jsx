import { useState } from 'react';
import { Send } from 'lucide-react';

export default function ChatInput({ onSend, disabled, placeholder = "Ask ALPIX anything...", large = false }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className={`relative flex items-center bg-white rounded-full shadow-medium border border-gray-100 overflow-hidden transition-all duration-300 focus-within:border-sage/30 focus-within:shadow-strong ${large ? 'p-2' : 'p-1'}`}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={`flex-1 bg-transparent outline-none font-body text-gray-800 placeholder:text-gray-400 ${large ? 'px-6 py-4 text-lg' : 'px-4 py-3 text-base'}`}
        />
        <button
          type="submit"
          disabled={disabled || !message.trim()}
          className={`flex items-center justify-center bg-sage text-white rounded-full transition-all duration-300 hover:bg-sage-dark disabled:opacity-50 disabled:cursor-not-allowed ${large ? 'w-14 h-14' : 'w-10 h-10'}`}
        >
          <Send className={large ? 'w-6 h-6' : 'w-5 h-5'} strokeWidth={1.5} />
        </button>
      </div>
    </form>
  );
}
