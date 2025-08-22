import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Mic, Paperclip, MoreVertical } from 'lucide-react';

const sampleConversation = [
  {
    id: 1,
    type: 'bot',
    message: 'Hello! I\'m Sushruta AI, your health assistant. How can I help you today?',
    time: '10:30 AM'
  },
  {
    id: 2,
    type: 'user',
    message: 'I have been experiencing chest pain. What should I do?',
    time: '10:31 AM'
  },
  {
    id: 3,
    type: 'bot',
    message: 'Chest pain can be serious. If you\'re experiencing severe chest pain, shortness of breath, or pain radiating to your arm or jaw, please call emergency services immediately (108 in India). For mild discomfort, try to stay calm and avoid physical exertion. Would you like me to guide you through some immediate steps?',
    time: '10:31 AM'
  }
];

export default function BotPage() {
  const [messages, setMessages] = useState(sampleConversation);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user',
        message: inputMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setInputMessage('');
      
      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          type: 'bot',
          message: 'Thank you for your question. I\'m processing your request and will provide you with accurate health information shortly.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700 p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-3 rounded-xl">
              <Bot className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Sushruta AI Assistant</h1>
              <p className="text-emerald-400">Online • Ready to help</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-white">
            <MoreVertical className="h-6 w-6" />
          </button>
        </div>
      </motion.div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-2xl px-6 py-4 rounded-2xl ${
              message.type === 'user' 
                ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' 
                : 'bg-slate-800/50 backdrop-blur-xl border border-slate-700 text-slate-200'
            }`}>
              <p className="leading-relaxed">{message.message}</p>
              <p className="text-xs opacity-70 mt-2">{message.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/50 backdrop-blur-xl border-t border-slate-700 p-6"
      >
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-white">
            <Paperclip className="h-6 w-6" />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me about health, symptoms, or medical advice..."
              className="w-full bg-slate-700/50 text-white placeholder-slate-400 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button className="text-slate-400 hover:text-white">
            <Mic className="h-6 w-6" />
          </button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendMessage}
            className="bg-gradient-to-r from-emerald-500 to-green-500 p-3 rounded-xl"
          >
            <Send className="h-6 w-6 text-white" />
          </motion.button>
        </div>

        <div className="flex items-center justify-center mt-4">
          <p className="text-xs text-slate-400">
            Sushruta AI provides general health information. Always consult healthcare professionals for medical advice.
          </p>
        </div>
      </motion.div>
    </div>
  );
}