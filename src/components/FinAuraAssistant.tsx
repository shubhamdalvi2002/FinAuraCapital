import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RotateCcw, 
  X, 
  ChevronRight, 
  FileSignature, 
  ArrowLeft, 
  Home, 
  ExternalLink, 
  Headset, 
  ListFilter, 
  Search, 
  Copy, 
  Check, 
  TrendingUp, 
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  PhoneCall,
  Phone
} from 'lucide-react';
import { FinauraLogo } from './FinauraLogo';

const GOOGLE_FORM_URL = "https://forms.gle/mnC4LFNZMtRZ1MPd9";
const WHATSAPP_URL = "https://wa.me/919423669236?text=Hi%20FinAura%20Capital!%20I%20would%20like%20to%20enquire%20about%20your%20financial%20services.";
const ADVISOR_PHONE = "+91 7218918236";
const ADVISOR_TEL_URL = "tel:+917218918236";

interface TopicItem {
  label: string;
  title: string;
  content: string;
  tag?: string;
  highlights?: string[];
}

interface CategoryData {
  title: string;
  prompt: string;
  items: Record<string, TopicItem>;
}

const chatbotData: Record<string, CategoryData> = {
  investment: {
    title: "Investment Options",
    prompt: "What would you like to know about?",
    items: {
      mutual_funds: {
        label: "Mutual Funds",
        title: "Mutual Funds",
        tag: "Wealth Creation",
        content: "A mutual fund pools money from multiple investors and invests it in a diversified portfolio of securities such as equities, bonds or other assets. Mutual funds are managed by professional fund managers and are available across different risk and investment objectives.",
        highlights: [
          "Diversified across top companies",
          "Managed by professional fund managers",
          "Flexible options (Equity, Debt, Hybrid)"
        ]
      },
      sip: {
        label: "SIP (Systematic Investment)",
        title: "Systematic Investment Plan (SIP)",
        tag: "Disciplined Growth",
        content: "SIP allows you to invest a fixed amount regularly, usually monthly, into a mutual fund. It helps develop disciplined investing and allows you to invest gradually instead of investing a large amount at once.",
        highlights: [
          "Start with as little as ₹500/month",
          "Power of rupee cost averaging",
          "Compound growth over the long run"
        ]
      },
      lumpsum: {
        label: "Lumpsum Investment",
        title: "Lumpsum Investment",
        tag: "One-Time Allocation",
        content: "Lumpsum investment means investing a larger amount in a mutual fund or other investment in a single transaction instead of making regular installments.",
        highlights: [
          "Ideal for deploying surplus cash or bonuses",
          "Immediate market participation",
          "Custom asset allocation strategies"
        ]
      },
      swp: {
        label: "SWP (Systematic Withdrawal)",
        title: "Systematic Withdrawal Plan (SWP)",
        tag: "Regular Income",
        content: "SWP allows an investor to withdraw a fixed amount from a mutual fund investment at regular intervals. It can be useful for creating a regular cash flow from an investment portfolio.",
        highlights: [
          "Predictable monthly cash flow",
          "Tax-efficient income stream",
          "Remaining balance continues to grow"
        ]
      },
      stp: {
        label: "STP (Systematic Transfer)",
        title: "Systematic Transfer Plan (STP)",
        tag: "Smart Rebalancing",
        content: "STP allows an investor to transfer a fixed amount from one mutual fund scheme to another at regular intervals. It is commonly used to gradually move money between different types of mutual fund investments.",
        highlights: [
          "Liquid fund to equity fund transition",
          "Protects against sudden market peaks",
          "Automated portfolio rebalancing"
        ]
      },
      etf: {
        label: "ETFs (Exchange Traded Funds)",
        title: "Exchange Traded Funds (ETFs)",
        tag: "Low Cost Indexing",
        content: "An ETF is an investment fund that is traded on a stock exchange like a stock. ETFs can provide exposure to a group of securities, an index, sector or other assets through a single investment.",
        highlights: [
          "Traded live in real-time on exchanges",
          "Low expense ratios",
          "Tracks indices like Nifty 50 and Gold"
        ]
      },
      stocks: {
        label: "Stocks (Equity Shares)",
        title: "Stocks",
        tag: "Direct Equity",
        content: "Stocks represent ownership in a company. When you purchase shares of a company, you become a shareholder. Stock investments can offer growth potential but also involve market risk.",
        highlights: [
          "Direct equity ownership in businesses",
          "Potential for capital appreciation & dividends",
          "Involves market volatility & research"
        ]
      }
    }
  }
};

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  title?: string;
  tag?: string;
  highlights?: string[];
  actionType?: 'advisor_prompt' | 'call_connected';
}

type ChatView = 'welcome' | 'investment_list' | 'topic_detail' | 'enquiry' | 'calling';

const INSURANCE_QUERY_REGEX = /\b(insurance|insure|mediclaim|health\s*plan|term\s*plan|term\s*life|life\s*cover|car\s*cover|motor\s*cover|vehicle\s*cover|policy|aerofin)\b/i;

export const FinAuraAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ChatView>('welcome');
  const [activeCategory, setActiveCategory] = useState<'investment' | null>(null);
  const [activeTopicKey, setActiveTopicKey] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [smartMatch, setSmartMatch] = useState<{ category: 'investment'; key: string } | null>(null);
  const [isSmartMatching, setIsSmartMatching] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: "Hello, I’m the FinAura Capital Assistant.\nHow can I help you today?"
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    handleReset();
  };

  const handleClose = () => {
    setIsOpen(false);
    handleReset();
  };

  const handleReset = () => {
    setCurrentView('welcome');
    setActiveCategory(null);
    setActiveTopicKey(null);
    setSearchQuery('');
    setIsTyping(false);
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'bot',
        text: "Hello, I’m the FinAura Capital Assistant.\nHow can I help you today?"
      }
    ]);
  };

  const addMessageWithTyping = (
    sender: 'bot' | 'user', 
    text: string, 
    title?: string, 
    tag?: string,
    highlights?: string[],
    callback?: () => void,
    actionType?: 'advisor_prompt' | 'call_connected'
  ) => {
    if (sender === 'user') {
      setMessages(prev => [
        ...prev,
        {
          id: `msg-${Date.now()}-${Math.random()}`,
          sender,
          text,
          title,
          tag,
          highlights,
          actionType
        }
      ]);
      if (callback) callback();
      return;
    }

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          id: `msg-${Date.now()}-${Math.random()}`,
          sender,
          text,
          title,
          tag,
          highlights,
          actionType
        }
      ]);
      if (callback) callback();
    }, 220);
  };

  const selectCategory = (category: 'investment') => {
    setSearchQuery('');
    addMessageWithTyping('user', 'Investment Options');
    setActiveCategory(category);
    setActiveTopicKey(null);

    const promptText = chatbotData[category].prompt;
    addMessageWithTyping('bot', promptText, undefined, undefined, undefined, () => {
      setCurrentView('investment_list');
    });
  };

  const selectTopic = (category: 'investment', topicKey: string) => {
    setSearchQuery('');
    const topic = chatbotData[category].items[topicKey];
    addMessageWithTyping('user', topic.label);
    setActiveCategory(category);
    setActiveTopicKey(topicKey);

    addMessageWithTyping('bot', topic.content, topic.title, topic.tag, topic.highlights, () => {
      setTimeout(() => {
        addMessageWithTyping(
          'bot', 
          'Would you like to make an enquiry or speak with a financial advisor?',
          undefined,
          undefined,
          undefined,
          undefined,
          'advisor_prompt'
        );
      }, 100);
      setCurrentView('topic_detail');
    });
  };

  const handleCallAdvisor = () => {
    setSearchQuery('');
    addMessageWithTyping('user', 'Yes, speak with a financial advisor');

    // Direct dial call immediately on +91 7218918236
    try {
      window.location.href = ADVISOR_TEL_URL;
    } catch (e) {
      console.warn("Direct dial trigger:", e);
    }

    addMessageWithTyping(
      'bot',
      `Connecting you directly with our financial advisor at ${ADVISOR_PHONE}.\n\nIf the phone dialer didn’t launch automatically on your device, tap the button below to dial directly.`,
      'Direct Financial Advisor Call',
      'Direct Dialing',
      [
        `Advisor Phone: ${ADVISOR_PHONE}`,
        'Personalized guidance for Mutual Funds, SIPs & goals',
        'Direct consultation with senior advisory desk'
      ],
      () => {
        setCurrentView('calling');
      },
      'call_connected'
    );
  };

  const handleEnquiryClick = () => {
    setSearchQuery('');
    addMessageWithTyping('user', 'Send Enquiry Form');
    addMessageWithTyping(
      'bot', 
      'Please continue to our enquiry form or WhatsApp desk. Our team will review your request and connect with you for personalized advisory.',
      undefined,
      undefined,
      undefined,
      () => {
        setCurrentView('enquiry');
      }
    );
  };

  const handleCopyContent = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Search filter across investment topics
  const allTopics = [
    ...Object.entries(chatbotData.investment.items).map(([key, item]) => ({ ...item, key, category: 'investment' as const })),
  ];

  const isInsuranceQuery = INSURANCE_QUERY_REGEX.test(searchQuery.trim());

  const filteredTopics = searchQuery.trim() === '' || isInsuranceQuery
    ? [] 
    : allTopics.filter(t => 
        t.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.tag && t.tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );

  // Smart-match fallback: only runs when the plain keyword search above finds
  // nothing. Sends the query + a fixed list of topic IDs to /api/chatbot-match.
  // The server (Gemini) only ever returns one of those IDs — never freeform
  // text — so the answer shown to the user always comes from chatbotData
  // below, never from the model directly. If the API isn't configured or the
  // request fails, this silently does nothing and the existing "no results"
  // message still shows, so the chatbot works fine without it too.
  useEffect(() => {
    const trimmed = searchQuery.trim();
    setSmartMatch(null);

    if (trimmed.length < 4 || filteredTopics.length > 0 || isInsuranceQuery) {
      setIsSmartMatching(false);
      return;
    }

    setIsSmartMatching(true);
    const timeoutId = setTimeout(async () => {
      try {
        const topicsPayload = allTopics.map(t => ({ id: `${t.category}:${t.key}`, label: t.title }));
        const response = await fetch('/api/chatbot-match', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: trimmed, topics: topicsPayload }),
        });
        const data = await response.json();
        if (data.matched && typeof data.topicId === 'string') {
          const [category, key] = data.topicId.split(':');
          if (category === 'investment' && chatbotData[category]?.items[key]) {
            setSmartMatch({ category, key });
          }
        }
      } catch {
        // Silent fallback — local search results (or "no results") still show.
      } finally {
        setIsSmartMatching(false);
      }
    }, 500); // debounce so we don't call the API on every keystroke

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  return (
    <>
      {/* Floating Chat Trigger Button with Pure White Headset Icon */}
      <motion.button
        type="button"
        id="finaura-assistant-trigger"
        onClick={() => (isOpen ? handleClose() : handleOpen())}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-8 right-24 z-[998] w-14 h-14 bg-gradient-to-tr from-blue-950 via-blue-900 to-blue-800 text-white rounded-full flex items-center justify-center shadow-xl shadow-blue-950/40 border border-white/20 hover:shadow-2xl hover:shadow-blue-900/50 transition-all cursor-pointer group"
        aria-label="FinAura Capital Financial Assistant"
        title="FinAura Capital Financial Assistant"
      >
        {/* Subtle white pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-blue-500/20 animate-ping pointer-events-none" />
        
        {/* White Assistance Icon */}
        <Headset className="w-6 h-6 text-white drop-shadow-sm transition-transform duration-300 group-hover:scale-110" />
        
        {/* Tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl border border-white/10">
          FinAura Assistant
        </span>
      </motion.button>

      {/* Floating Chat Widget Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="finaura-assistant-modal"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-4 sm:right-8 z-[999] w-[400px] max-w-[calc(100vw-24px)] h-[600px] max-h-[calc(100vh-110px)] bg-white rounded-2xl shadow-2xl shadow-slate-950/25 border border-slate-200/80 flex flex-col overflow-hidden font-sans text-slate-900"
          >
            {/* Header: Company Logo Left of Name & White Icons */}
            <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white px-4 py-3.5 flex items-center justify-between select-none border-b border-white/10 relative">
              <div className="flex items-center gap-3">
                {/* Company Logo in pure white left of the name */}
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 shadow-inner flex-shrink-0">
                  <FinauraLogo variant="icon-white" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-semibold text-[14px] sm:text-[15px] leading-tight text-white tracking-tight">
                      FinAura Capital Assistant
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Active" />
                  </div>
                  <p className="text-[11px] text-blue-200/90 font-medium mt-0.5">
                    Financial Advisory & Product Intelligence
                  </p>
                </div>
              </div>

              {/* Top Action Buttons */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
                  title="Restart Conversation"
                  aria-label="Restart Conversation"
                >
                  <RotateCcw className="w-4 h-4 text-white" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
                  title="Close Assistant"
                  aria-label="Close Assistant"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Quick Search Bar */}
            <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics (e.g., SIP, Mutual Funds, ETFs)..."
                className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Live Search Results Overlay if Searching */}
            {searchQuery.trim() !== '' ? (
              <div className="flex-1 p-3 overflow-y-auto bg-slate-50 flex flex-col gap-2">
                {/* Instant Advisor Call Match if user searched "yes", "call", "advisor", etc. */}
                {(searchQuery.toLowerCase().includes('yes') || 
                  searchQuery.toLowerCase().includes('call') || 
                  searchQuery.toLowerCase().includes('advisor') || 
                  searchQuery.toLowerCase().includes('7218') || 
                  searchQuery.toLowerCase().includes('speak')) && (
                  <button
                    type="button"
                    onClick={handleCallAdvisor}
                    className="w-full bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-300 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">Direct Call</span>
                      </div>
                      <div className="font-semibold text-xs text-emerald-950">
                        Yes — Call Financial Advisor
                      </div>
                      <p className="text-[11px] text-emerald-700/90 font-mono mt-0.5">
                        {ADVISOR_PHONE}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-emerald-500 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </button>
                )}

                {/* Instant Enquiry Form Match if user searched "enquiry", "form", "no" */}
                {(searchQuery.toLowerCase().includes('enquiry') || 
                  searchQuery.toLowerCase().includes('form') || 
                  searchQuery.toLowerCase() === 'no') && (
                  <button
                    type="button"
                    onClick={handleEnquiryClick}
                    className="w-full bg-blue-50 hover:bg-blue-100/80 border border-blue-200 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <FileSignature className="w-3.5 h-3.5 text-blue-600" />
                        <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wide">Enquiry Desk</span>
                      </div>
                      <div className="font-semibold text-xs text-blue-950">
                        Send Online Enquiry Form
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Google Form & WhatsApp Consultation
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-500 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </button>
                )}

                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-1">
                  Matching Results ({filteredTopics.length})
                </div>
                {filteredTopics.length > 0 ? (
                  filteredTopics.map((topic) => (
                    <button
                      key={`${topic.category}-${topic.key}`}
                      type="button"
                      onClick={() => selectTopic(topic.category, topic.key)}
                      className="w-full bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-sm cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-xs text-blue-950 group-hover:text-blue-700">
                            {topic.label}
                          </span>
                          {topic.tag && (
                            <span className="text-[9px] bg-blue-100/80 text-blue-800 px-1.5 py-0.5 rounded font-medium">
                              {topic.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {topic.content}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </button>
                  ))
                ) : smartMatch ? (
                  <button
                    type="button"
                    onClick={() => selectTopic(smartMatch.category, smartMatch.key)}
                    className="w-full bg-white hover:bg-blue-50 border border-blue-200 hover:border-blue-300 p-3 rounded-xl text-left transition-all group flex items-center justify-between shadow-sm cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3 h-3 text-blue-500" />
                        <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wide">Closest match</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs text-blue-950 group-hover:text-blue-700">
                          {chatbotData[smartMatch.category].items[smartMatch.key].label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {chatbotData[smartMatch.category].items[smartMatch.key].content}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </button>
                ) : isSmartMatching ? (
                  <div className="text-center py-8 text-slate-400 text-xs">
                    Searching for the closest topic…
                  </div>
                ) : isInsuranceQuery ? (
                  <div className="bg-white border border-slate-200 rounded-xl p-4 text-center space-y-2.5">
                    <p className="text-xs font-semibold text-slate-800">
                      Insurance Services Unavailable
                    </p>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      FinAura Capital focuses exclusively on mutual funds, SIPs, goal-based investments, and financial education, and does not provide insurance services or recommendations.
                    </p>
                    <button
                      type="button"
                      onClick={() => selectCategory('investment')}
                      className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Explore Investment Options</span>
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500 text-xs">
                    No matching investment topics found for "{searchQuery}".
                  </div>
                )}
              </div>
            ) : (
              /* Normal Conversation Stream */
              <div className="flex-1 p-3.5 overflow-y-auto bg-slate-50/50 flex flex-col gap-3">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] p-3.5 rounded-2xl text-[13px] leading-relaxed break-words shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-blue-900 text-white rounded-tr-xs'
                          : 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs'
                      }`}
                    >
                      {/* Topic Title & Badge Header */}
                      {msg.title && (
                        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100">
                          <div className="flex items-center gap-1.5 font-bold text-blue-950 text-xs">
                            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                            {msg.title}
                          </div>
                          {msg.tag && (
                            <span className="text-[9px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full border border-blue-100">
                              {msg.tag}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Message Content */}
                      <div className="whitespace-pre-line text-[12.5px] leading-normal">
                        {msg.text}
                      </div>

                      {/* Bullet Highlights */}
                      {msg.highlights && msg.highlights.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-slate-100/80 flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            Key Highlights:
                          </span>
                          {msg.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start gap-1.5 text-[11.5px] text-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Inline Interactive Actions for Advisor Question */}
                      {msg.sender === 'bot' && (msg.actionType === 'advisor_prompt' || msg.text.includes('Would you like to make an enquiry or speak with a financial advisor?')) && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={handleCallAdvisor}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-between transition-all shadow-xs cursor-pointer group"
                          >
                            <div className="flex items-center gap-1.5">
                              <PhoneCall className="w-3.5 h-3.5" />
                              <span>Yes — Speak with Advisor</span>
                            </div>
                            <span className="text-[10px] bg-emerald-700/90 px-1.5 py-0.5 rounded font-mono">
                              {ADVISOR_PHONE}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={handleEnquiryClick}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <FileSignature className="w-3.5 h-3.5 text-slate-500" />
                            <span>Send Enquiry Form</span>
                          </button>
                        </div>
                      )}

                      {/* Direct Dial Confirmation Button */}
                      {msg.sender === 'bot' && msg.actionType === 'call_connected' && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-col gap-1.5">
                          <a
                            href={ADVISOR_TEL_URL}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-xs text-center cursor-pointer"
                          >
                            <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
                            <span>Tap to Dial {ADVISOR_PHONE}</span>
                          </a>
                        </div>
                      )}

                      {/* Copy Action Button for Bot Cards */}
                      {msg.sender === 'bot' && msg.title && (
                        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => handleCopyContent(`${msg.title}\n\n${msg.text}`, msg.id)}
                            className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-blue-700 transition-colors cursor-pointer px-1.5 py-0.5 rounded hover:bg-slate-100"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-600 font-medium">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy Details</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* Simulated Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1 bg-white border border-slate-200 p-2.5 rounded-xl rounded-tl-xs w-fit shadow-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}

            {/* Interactive Controls & Navigation */}
            {searchQuery.trim() === '' && (
              <div className="p-3 bg-white border-t border-slate-200/90 flex flex-col gap-2 shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
                <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>
                    {currentView === 'welcome' && 'Select Option'}
                    {currentView === 'investment_list' && 'Investment Categories'}
                    {currentView === 'topic_detail' && 'Advisor Call / Enquiry'}
                    {currentView === 'enquiry' && 'Submit Enquiry'}
                    {currentView === 'calling' && 'Direct Advisor Call'}
                  </span>
                  <span className="text-[9px] text-slate-400 font-normal">Rule-based • Fast response</span>
                </div>

                <div className="flex flex-col gap-1.5 max-h-[170px] overflow-y-auto pr-1">
                  {/* VIEW 1: WELCOME SCREEN */}
                  {currentView === 'welcome' && (
                    <div className="grid grid-cols-2 gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => selectCategory('investment')}
                        className="bg-gradient-to-b from-white to-blue-50/50 hover:to-blue-50 border border-blue-200/90 text-blue-950 font-semibold p-3 rounded-xl text-xs flex flex-col items-start gap-2 transition-all shadow-xs cursor-pointer text-left"
                      >
                        <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-[13px] text-blue-950">Investment</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">Mutual Funds, SIP, ETFs</div>
                        </div>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={handleCallAdvisor}
                        className="bg-gradient-to-b from-white to-emerald-50/50 hover:to-emerald-50 border border-emerald-200/90 text-emerald-950 font-semibold p-3 rounded-xl text-xs flex flex-col items-start gap-2 transition-all shadow-xs cursor-pointer text-left"
                      >
                        <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                          <PhoneCall className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-[13px] text-emerald-950">Advisor Desk</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">Call or Enquiry</div>
                        </div>
                      </motion.button>
                    </div>
                  )}

                  {/* VIEW 2: INVESTMENT TOPICS */}
                  {currentView === 'investment_list' && (
                    <>
                      {Object.entries(chatbotData.investment.items).map(([key, item]) => (
                        <motion.button
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.98 }}
                          key={key}
                          type="button"
                          onClick={() => selectTopic('investment', key)}
                          className="w-full bg-white hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 text-blue-950 font-medium px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-800">{item.label}</span>
                            {item.tag && (
                              <span className="text-[9px] text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded font-medium">
                                {item.tag}
                              </span>
                            )}
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-blue-600" />
                        </motion.button>
                      ))}
                      <button
                        type="button"
                        onClick={handleReset}
                        className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 font-medium px-3 py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer mt-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Main Menu
                      </button>
                    </>
                  )}

                  {/* VIEW 4: TOPIC DETAILS & ACTIONS */}
                  {currentView === 'topic_detail' && (
                    <>
                      <div className="flex flex-col gap-1.5">
                        <motion.button
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={handleCallAdvisor}
                          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-between transition-all shadow-xs cursor-pointer group"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                              <PhoneCall className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="font-bold">Yes — Call Financial Advisor</span>
                          </div>
                          <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded text-white font-mono">
                            {ADVISOR_PHONE}
                          </span>
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={handleEnquiryClick}
                          className="w-full bg-white hover:bg-blue-50/70 border border-blue-200 hover:border-blue-300 text-blue-950 font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center justify-between transition-all shadow-xs cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <FileSignature className="w-3.5 h-3.5 text-blue-600" />
                            <span>Send Enquiry Form</span>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                        </motion.button>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            addMessageWithTyping('user', 'Back to Investment Options');
                            setCurrentView('investment_list');
                          }}
                          className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 px-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ListFilter className="w-3.5 h-3.5 text-blue-600" />
                          <span>All Investments</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 px-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Home className="w-3.5 h-3.5 text-slate-500" />
                          <span>Main Menu</span>
                        </button>
                      </div>
                    </>
                  )}

                  {/* VIEW 5: ENQUIRY CONFIRMATION */}
                  {currentView === 'enquiry' && (
                    <>
                      <div className="flex flex-col gap-2">
                        <a
                          href={GOOGLE_FORM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
                        >
                          <span>Submit Online Google Form</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Connect on WhatsApp Desk</span>
                        </a>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeCategory && activeTopicKey) {
                              setCurrentView('topic_detail');
                            } else {
                              setCurrentView('investment_list');
                            }
                          }}
                          className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-3 h-3" /> Back
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Home className="w-3 h-3" /> Main Menu
                        </button>
                      </div>
                    </>
                  )}

                  {/* VIEW 6: CALLING CONFIRMATION */}
                  {currentView === 'calling' && (
                    <>
                      <div className="flex flex-col gap-2">
                        <a
                          href={ADVISOR_TEL_URL}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
                        >
                          <PhoneCall className="w-4 h-4 animate-pulse" />
                          <span>Dial {ADVISOR_PHONE}</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleEnquiryClick}
                          className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <FileSignature className="w-3.5 h-3.5 text-blue-600" />
                          <span>Send Enquiry Form Instead</span>
                        </button>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeCategory && activeTopicKey) {
                              setCurrentView('topic_detail');
                            } else {
                              handleReset();
                            }
                          }}
                          className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-3 h-3" /> Back
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Home className="w-3 h-3" /> Main Menu
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Educational Disclaimer Footer */}
            <div className="px-3 py-1.5 bg-slate-100 border-t border-slate-200 text-[9.5px] text-slate-500 text-center leading-tight select-none">
              Educational purposes only. Not financial advice. Subject to market risks & terms.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
