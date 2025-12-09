"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Knowledge base trained on your resume
const knowledgeBase = {
  education: {
    keywords: ["education", "degree", "university", "college", "study", "graduated", "cgpa", "gpa"],
    response: "I graduated from SRM University, AP in 2025 with a B.Tech in Computer Science (Big Data Analytics) with an impressive 9.1/10 CGPA! 🎓"
  },
  work: {
    keywords: ["work", "job", "experience", "valuelabs", "consultant", "company", "employment"],
    response: "I'm currently a Technical Consultant at ValueLabs (July 2024 - Present) where I work on AI/ML engineering, building ML pipelines processing 5M+ records, developing AI-powered BI platforms, and creating intelligent automation systems. 💼"
  },
  projects: {
    keywords: ["project", "built", "created", "developed", "climiq", "lexigender", "audiolytics"],
    response: "I've built 10+ major projects including:\n• ClimIQ - ML pipeline processing 5M+ healthcare claims\n• AI-Powered BI Platform with conversational NLU\n• LexiGender - Gender classification from tweets\n• Audiolytics - Multi-speaker analytics for 55 languages\n• AI Merge Conflict Resolver\nAnd many more! 🚀"
  },
  skills: {
    keywords: ["skill", "technology", "tech stack", "programming", "languages", "tools", "know"],
    response: "My tech arsenal includes:\n• ML/AI: Python, TensorFlow, PyTorch, Langchain, RAG Systems\n• Big Data: Snowflake, PySpark, Kafka, Airflow\n• Cloud: AWS, Docker, Kubernetes\n• Full-stack: React, Next.js, Django, FastAPI\nI specialize in building production-grade ML systems! 💻"
  },
  achievements: {
    keywords: ["achievement", "award", "hackathon", "win", "winner", "recognition"],
    response: "I'm a 3x National Hackathon Winner! 🏆\n• Grand Prize - HACKSRM 5.0 (390 participants)\n• Runner-Up - IEEE-BPIT Datathon (426 teams)\n• Winner - STPI National Hackathon\n• Amazon ML Summer School Graduate\n• Board Member - Next Tech Lab & McCarthy Lab"
  },
  contact: {
    keywords: ["contact", "email", "phone", "reach", "connect", "linkedin", "github"],
    response: "Let's connect! 📱\n• Email: singhdivyanshu105@gmail.com\n• Phone: +91-9005352087\n• GitHub: github.com/divyanshusingh5\n• LinkedIn: linkedin.com/in/divyanshu-singh-36265a1b4"
  },
  climiq: {
    keywords: ["climiq", "snowflake", "healthcare", "claims"],
    response: "ClimIQ is a Snowflake ML pipeline I engineered that processes 5M+ claim records with predictive models for pain-and-suffering estimation. It features a real-time dashboard that reduced adjuster review meetings by 50%! 📊"
  },
  about: {
    keywords: ["about", "who", "yourself", "background", "story"],
    response: "I'm Divyanshu Singh, a Technical Consultant at ValueLabs specializing in AI/ML Engineering. I graduated in 2025 with a 9.1 CGPA and have won 3 national hackathons. I build production-grade ML pipelines, LLM-powered apps, and intelligent automation systems. I thrive at the intersection of ML research and production engineering! 🎯"
  },
  greeting: {
    keywords: ["hi", "hello", "hey", "greetings"],
    response: "Hey there! 👋 I'm Divyanshu's AI assistant, trained on his complete resume and experience. Ask me anything about his work, projects, skills, or achievements!"
  }
};

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "👋 Hi! I'm Divyanshu's AI assistant. Ask me about his work, projects, skills, or achievements!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestMatch = (userInput) => {
    const lowercaseInput = userInput.toLowerCase();
    let bestMatch = null;
    let maxMatches = 0;

    for (const [category, data] of Object.entries(knowledgeBase)) {
      const matches = data.keywords.filter(keyword =>
        lowercaseInput.includes(keyword)
      ).length;

      if (matches > maxMatches) {
        maxMatches = matches;
        bestMatch = data.response;
      }
    }

    return bestMatch || "I'm not sure about that! Try asking about Divyanshu's education, work experience, projects, skills, achievements, or how to contact him. 🤔";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      type: "user",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = findBestMatch(input);
      const botMessage = {
        type: "bot",
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const quickQuestions = [
    "Tell me about your education",
    "What projects have you built?",
    "What are your achievements?",
    "What's your tech stack?"
  ];

  return (
    <div className="flex flex-col h-full bg-background/20 backdrop-blur-sm border border-accent/30 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-accent/10 border-b border-accent/30 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <span className="text-xl">🤖</span>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">AI Assistant</h3>
            <p className="text-xs text-muted">Trained on Divyanshu's resume</p>
          </div>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="p-3 border-b border-accent/20 flex gap-2 flex-wrap">
        {quickQuestions.map((question, index) => (
          <button
            key={index}
            onClick={() => {
              setInput(question);
              setTimeout(() => handleSend(), 100);
            }}
            className="text-xs px-3 py-1 rounded-full bg-accent/10 hover:bg-accent/20 text-accent border border-accent/30 transition-all"
          >
            {question}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[300px] max-h-[400px]">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.type === "user"
                    ? "bg-accent text-background"
                    : "bg-foreground/10 text-foreground"
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.text}</p>
                <span className="text-xs opacity-70 mt-1 block">{message.time}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-foreground/10 rounded-lg p-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-accent/30 bg-background/30">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="flex-1 px-4 py-2 rounded-lg bg-background/50 border border-accent/30 text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-6 py-2 rounded-lg bg-accent text-background font-semibold hover:bg-accent/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
