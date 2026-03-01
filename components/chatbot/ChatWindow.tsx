"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Loader2, MessageSquare, X, Minus } from 'lucide-react';

export default function ChatWindow() {
  const [isExpanded, setIsExpanded] = useState(false); // Controls if the bot is open or a bubble
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const qaData = [
    { keys: ["team", "members"], q: "Who is the team?", a: "We are Team Attack on Syntax: Ananya P, Ajayshankar, Mytreyi, Nithiyasree N C, and Pavithra Narayanan." },
    { keys: ["circumet", "what is"], q: "What is CircuMet?", a: "CircuMet is an AI-driven Life Cycle Assessment platform built for the metals industry. It calculates Carbon Footprint and Circularity Scores." },
    { keys: ["cbam", "tax"], q: "What is CBAM?", a: "The EU Carbon Border Adjustment Mechanism (CBAM) puts a carbon price on metal imports based on their carbon intensity." },
    { keys: ["passport", "digital"], q: "What is a Digital Material Passport?", a: "A secure identity for metals tracking origin and CO2 impact, secured with a SHA-256 hash to prevent data tampering." },
    { keys: ["improve", "score"], q: "How can I improve my scores?", a: "1. Increase recycled content. 2. Switch to Solar/Wind energy. 3. Reduce transport distance." },
    { keys: ["hello", "hi"], q: "Hello", a: "Hello! I am the CircuMet Assistant. Ask me about our LCA platform or team!" }
  ];

  const suggestedQuestions = ["What is CircuMet?", "Who is the team?", "How to improve score?", "Digital Passport"];

  useEffect(() => {
    setMessages([{ role: 'ai', content: "Hello! I'm the CircuMet AI. Ask about our LCA platform, our Team, or Digital Passports." }]);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, loading]);

  const handleSend = (text?: string) => {
    const userMsg = text || input;
    if (!userMsg || loading) return;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const query = userMsg.toLowerCase();
      const match = qaData.find(item => item.keys.some(key => query.includes(key)) || query.includes(item.q.toLowerCase()));
      const reply = match ? match.a : "I specialize in Metal LCA. Feel free to ask about the Team, CBAM, or Digital Passports!";
      setMessages(prev => [...prev, { role: 'ai', content: reply }]);
      setLoading(false);
    }, 800);
  };

  // 1. THE MINI BUBBLE (When closed)
  if (!isExpanded) {
    return (
      <button 
        onClick={() => setIsExpanded(true)}
        style={{ position: 'fixed', bottom: '24px', right: '24px', width: '60px', height: '60px', backgroundColor: '#16a34a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', border: 'none', cursor: 'pointer', zIndex: 1000 }}
      >
        <MessageSquare size={30} />
      </button>
    );
  }

  // 2. THE FULL CHAT WINDOW (When expanded)
  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', width: '380px', height: '550px', backgroundColor: 'white', border: '4px solid #16a34a', borderRadius: '24px', display: 'flex', flexDirection: 'column', zIndex: 1000, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)', overflow: 'hidden', fontFamily: 'sans-serif' }}>
      {/* Header with Minimize Button */}
      <div style={{ backgroundColor: '#16a34a', color: 'white', padding: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Bot size={24} /> <span>CircuMet AI Assistant</span>
        </div>
        <button onClick={() => setIsExpanded(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
          <Minus size={24} />
        </button>
      </div>

      <div ref={scrollRef} style={{ flex: 1, padding: '16px', overflowY: 'auto', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
            <div style={{ padding: '10px 14px', borderRadius: '15px', fontSize: '14px', backgroundColor: msg.role === 'user' ? '#16a34a' : 'white', color: msg.role === 'user' ? 'white' : '#1f2937', border: msg.role === 'ai' ? '1px solid #e5e7eb' : 'none', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div style={{ alignSelf: 'flex-start', padding: '10px' }}><Loader2 className="animate-spin text-green-600" size={20} /></div>}
        {!loading && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
            {suggestedQuestions.map((q, i) => (
              <button key={i} onClick={() => handleSend(q)} style={{ fontSize: '12px', padding: '6px 12px', borderRadius: '20px', border: '1px solid #16a34a', backgroundColor: 'white', color: '#16a34a', cursor: 'pointer' }}>{q}</button>
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '16px', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '8px', backgroundColor: 'white' }}>
        <input style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '2px solid #e5e7eb', fontSize: '14px', outline: 'none', color: 'black' }} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Ask about LCA..." />
        <button onClick={() => handleSend()} style={{ backgroundColor: '#16a34a', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '10px', cursor: 'pointer' }}>Send</button>
      </div>
    </div>
  );
}