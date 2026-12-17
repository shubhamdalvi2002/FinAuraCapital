import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  RotateCcw,
  X,
  FileSignature,
  Home,
  Headset,
  ListFilter,
  Search,
  Copy,
  Check,
  MessageSquare,
  Sparkles,
  PhoneCall,
  Calculator,
  ExternalLink,
} from 'lucide-react';
import { FinauraLogo } from './FinauraLogo';
import { SITE_CONFIG } from '../config/site';
import {
  FinancialServiceItem,
  SERVICE_CATALOG,
  SERVICE_VERTICALS,
  ServiceVerticalSlug,
  getServicesByVertical,
  getVerticalBySlug,
  searchServices,
} from '../data/servicesData';
import { CalcType } from '../lib/calculatorMath';
import { CALCULATOR_REGISTRY, searchCalculators } from '../lib/calculatorRegistry';
import { VerticalIcon } from './VerticalIcon';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  title?: string;
  tag?: string;
  highlights?: string[];
  verticalSlug?: ServiceVerticalSlug;
  service?: FinancialServiceItem;
  actionType?: 'desk_prompt' | 'call_connected';
}

type ChatView = 'welcome' | 'vertical_topics' | 'topic_detail' | 'enquiry' | 'calling';

export const FinAuraAssistant: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ChatView>('welcome');
  const [activeVerticalSlug, setActiveVerticalSlug] = useState<ServiceVerticalSlug | null>(null);
  const [activeService, setActiveService] = useState<FinancialServiceItem | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: `Hello, I'm the FinAura Capital Assistant.\nBrowse all ${SERVICE_CATALOG.length} services across 6 verticals and ${CALCULATOR_REGISTRY.length} financial calculators — or search any topic above.`,
    },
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
    setActiveVerticalSlug(null);
    setActiveService(null);
    setSearchQuery('');
    setIsTyping(false);
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'bot',
        text: `Hello, I'm the FinAura Capital Assistant.\nBrowse all ${SERVICE_CATALOG.length} services across 6 verticals and ${CALCULATOR_REGISTRY.length} financial calculators — or search any topic above.`,
      },
    ]);
  };

  const addMessageWithTyping = (
    sender: 'bot' | 'user',
    text: string,
    title?: string,
    tag?: string,
    highlights?: string[],
    callback?: () => void,
    actionType?: 'desk_prompt' | 'call_connected',
    verticalSlug?: ServiceVerticalSlug,
    service?: FinancialServiceItem
  ) => {
    if (sender === 'user') {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-${Math.random()}`,
          sender,
          text,
          title,
          tag,
          highlights,
          actionType,
          verticalSlug,
          service,
        },
      ]);
      if (callback) callback();
      return;
    }

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-${Math.random()}`,
          sender,
          text,
          title,
          tag,
          highlights,
          actionType,
          verticalSlug,
          service,
        },
      ]);
      if (callback) callback();
    }, 200);
  };

  const selectVertical = (slug: ServiceVerticalSlug) => {
    const vertical = getVerticalBySlug(slug);
    if (!vertical) return;

    setSearchQuery('');
    addMessageWithTyping('user', vertical.name);
    setActiveVerticalSlug(slug);
    setActiveService(null);

    addMessageWithTyping('bot', vertical.assistantPrompt, undefined, undefined, undefined, () => {
      setCurrentView('vertical_topics');
    });
  };

  const selectServiceItem = (service: FinancialServiceItem) => {
    setSearchQuery('');
    addMessageWithTyping('user', service.name);
    setActiveVerticalSlug(service.verticalSlug);
    setActiveService(service);

    addMessageWithTyping(
      'bot',
      `${service.shortDescription}\n\nScope: ${service.authorization.status} (${service.authorization.providerScope})`,
      service.name,
      service.authorization.status,
      service.keyFeatures.slice(0, 3),
      () => {
        setTimeout(() => {
          addMessageWithTyping(
            'bot',
            'Open the full service guide, try a matching calculator, or submit an enquiry below.',
            undefined,
            undefined,
            undefined,
            undefined,
            'desk_prompt',
            service.verticalSlug,
            service
          );
        }, 90);
        setCurrentView('topic_detail');
      },
      undefined,
      service.verticalSlug,
      service
    );
  };

  const handleCallDesk = () => {
    setSearchQuery('');
    addMessageWithTyping('user', 'Speak with Distributor / Support Desk');

    try {
      window.location.href = SITE_CONFIG.phoneHref;
    } catch {
      // Fallback dial card is rendered below in the conversation stream
    }

    addMessageWithTyping(
      'bot',
      `Connecting you directly with our distributor & support desk at ${SITE_CONFIG.phoneDisplay}.\n\nIf your dialer didn't launch automatically, tap the button below to dial directly.`,
      'Direct Support Desk Call',
      'Direct Dialing',
      [
        `Support Desk Phone: ${SITE_CONFIG.phoneDisplay}`,
        'AMFI ARN-353581 MFD & educational literacy verticals',
        `Led by ${SITE_CONFIG.founderName} (Not a SEBI RIA)`,
      ],
      () => {
        setCurrentView('calling');
      },
      'call_connected'
    );
  };

  const handleEnquiryClick = (service?: FinancialServiceItem | null) => {
    setSearchQuery('');
    if (service) {
      navigate(`/contact?service=${encodeURIComponent(service.enquiryValue)}`);
      setIsOpen(false);
      return;
    }

    addMessageWithTyping('user', 'Send Enquiry Form');
    addMessageWithTyping(
      'bot',
      'Please continue to our online contact form, Google Form, or WhatsApp desk. Never include OTPs, PINs, or passwords.',
      undefined,
      undefined,
      undefined,
      () => {
        setCurrentView('enquiry');
      }
    );
  };

  const handleOpenServiceGuide = (service: FinancialServiceItem) => {
    navigate(`/services/${service.verticalSlug}/${service.slug}`);
    setIsOpen(false);
  };

  const handleOpenVerticalPage = (slug: ServiceVerticalSlug) => {
    navigate(`/services/${slug}`);
    setIsOpen(false);
  };

  const handleOpenCalculator = (tab: CalcType) => {
    navigate(`/calculators/${tab}`);
    setIsOpen(false);
  };

  const handleCopyContent = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeVertical = activeVerticalSlug ? getVerticalBySlug(activeVerticalSlug) : undefined;
  const activeVerticalServices = activeVerticalSlug
    ? getServicesByVertical(activeVerticalSlug)
    : [];

  const q = searchQuery.trim().toLowerCase();
  const filteredServices = q === '' ? [] : searchServices({ query: q });
  const filteredCalculators = q === '' ? [] : searchCalculators(q, 'All');

  return (
    <>
      {/* Floating Chat Trigger Button */}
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
        <span className="absolute -inset-1 rounded-full bg-blue-500/20 animate-ping pointer-events-none" />
        <Headset className="w-6 h-6 text-white drop-shadow-sm transition-transform duration-300 group-hover:scale-110" />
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
            className="fixed bottom-24 right-4 sm:right-8 z-[999] w-[410px] max-w-[calc(100vw-24px)] h-[610px] max-h-[calc(100vh-110px)] bg-white rounded-2xl shadow-2xl shadow-slate-950/25 border border-slate-200/80 flex flex-col overflow-hidden font-sans text-slate-900"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white px-4 py-3.5 flex items-center justify-between select-none border-b border-white/10 relative">
              <div className="flex items-center gap-3">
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
                    {SERVICE_CATALOG.length} Services Directory &bull; Non-RIA Guide
                  </p>
                </div>
              </div>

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
                placeholder="Search FD, RD, PPF, GST, CAGR, HLV, Step-up SIP, UAN..."
                className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Live Search Results Overlay */}
            {searchQuery.trim() !== '' ? (
              <div className="flex-1 p-3 overflow-y-auto bg-slate-50 flex flex-col gap-2">
                {(q.includes('yes') ||
                  q.includes('call') ||
                  q.includes('advisor') ||
                  q.includes('adviser') ||
                  q.includes('7218') ||
                  q.includes('speak')) && (
                  <button
                    type="button"
                    onClick={handleCallDesk}
                    className="w-full bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-300 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">
                          Direct Call
                        </span>
                      </div>
                      <div className="font-semibold text-xs text-emerald-950">
                        Call Distributor / Support Desk
                      </div>
                      <p className="text-[11px] text-emerald-700/90 font-mono mt-0.5">
                        {SITE_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </button>
                )}

                {(q.includes('enquiry') || q.includes('form') || q.includes('contact')) && (
                  <button
                    type="button"
                    onClick={() => handleEnquiryClick(null)}
                    className="w-full bg-blue-50 hover:bg-blue-100/80 border border-blue-200 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <FileSignature className="w-3.5 h-3.5 text-blue-600" />
                        <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wide">
                          Enquiry Desk
                        </span>
                      </div>
                      <div className="font-semibold text-xs text-blue-950">
                        Open Contact / Enquiry Options
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Website Form, Google Form &amp; WhatsApp Desk
                      </p>
                    </div>
                  </button>
                )}

                {filteredCalculators.length > 0 && (
                  <>
                    <div className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider px-1 pt-1">
                      Matching Calculators ({filteredCalculators.length})
                    </div>
                    {filteredCalculators.map((calc) => (
                      <button
                        key={calc.id}
                        type="button"
                        onClick={() => handleOpenCalculator(calc.id)}
                        className="w-full bg-blue-50/70 hover:bg-blue-100/80 border border-blue-200 hover:border-blue-400 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <Calculator className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                            <span className="font-semibold text-xs text-blue-950 group-hover:text-blue-700">
                              {calc.name}
                            </span>
                            <span className="text-[9px] bg-white text-blue-800 px-1.5 py-0.5 rounded border border-blue-200 font-medium">
                              {calc.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                            {calc.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </>
                )}

                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-1 pt-1">
                  Matching Services ({filteredServices.length})
                </div>
                {filteredServices.length > 0 ? (
                  filteredServices.map((svc) => {
                    const vName = getVerticalBySlug(svc.verticalSlug)?.shortName || svc.verticalSlug;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => selectServiceItem(svc)}
                        className="w-full bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-sm cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-xs text-blue-950 group-hover:text-blue-700">
                              {svc.name}
                            </span>
                            <span className="text-[9px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-medium">
                              {vName}
                            </span>
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                                svc.authorization.verified
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-blue-100/80 text-blue-800'
                              }`}
                            >
                              {svc.authorization.verified ? 'Verified MFD' : svc.authorization.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {svc.shortDescription}
                          </p>
                        </div>
                      </button>
                    );
                  })
                ) : filteredCalculators.length === 0 ? (
                  <div className="text-center py-8 px-4 text-slate-500 text-xs space-y-3">
                    <p>No exact service or calculator match for &ldquo;{searchQuery}&rdquo;.</p>
                    <button
                      type="button"
                      onClick={handleCallDesk}
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Ask Support Desk</span>
                    </button>
                  </div>
                ) : null}
              </div>
            ) : (
              /* Conversation Stream */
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
                      {msg.title && (
                        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100">
                          <div className="flex items-center gap-1.5 font-bold text-blue-950 text-xs">
                            <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span>{msg.title}</span>
                          </div>
                          {msg.tag && (
                            <span className="text-[9px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full border border-blue-100 shrink-0">
                              {msg.tag}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="whitespace-pre-line text-[12.5px] leading-normal">
                        {msg.text}
                      </div>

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

                      {msg.sender === 'bot' && msg.actionType === 'desk_prompt' && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-col gap-1.5">
                          {msg.service && (
                            <button
                              type="button"
                              onClick={() => handleOpenServiceGuide(msg.service!)}
                              className="w-full bg-blue-950 hover:bg-blue-900 text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-between transition-all cursor-pointer"
                            >
                              <span>Open Full Service Guide</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {msg.service && msg.service.relatedCalculators.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenCalculator(msg.service!.relatedCalculators[0].tab)
                              }
                              className="w-full bg-blue-50 hover:bg-blue-100 text-blue-900 font-medium text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                            >
                              <Calculator className="w-3.5 h-3.5 text-blue-700" />
                              <span>Open {msg.service.relatedCalculators[0].label}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleEnquiryClick(msg.service)}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <FileSignature className="w-3.5 h-3.5 text-slate-600" />
                            <span>Enquire About This Service</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleCallDesk}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-between transition-all shadow-xs cursor-pointer"
                          >
                            <div className="flex items-center gap-1.5">
                              <PhoneCall className="w-3.5 h-3.5" />
                              <span>Speak with Support Desk</span>
                            </div>
                            <span className="text-[10px] bg-emerald-700/90 px-1.5 py-0.5 rounded font-mono">
                              {SITE_CONFIG.phoneDisplay}
                            </span>
                          </button>

                          {!msg.service && msg.verticalSlug && (
                            <button
                              type="button"
                              onClick={() => handleOpenVerticalPage(msg.verticalSlug!)}
                              className="w-full bg-blue-50 hover:bg-blue-100 text-blue-800 font-medium text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                            >
                              <span>Open Full Service Vertical</span>
                            </button>
                          )}
                        </div>
                      )}

                      {msg.sender === 'bot' && msg.actionType === 'call_connected' && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-col gap-1.5">
                          <a
                            href={SITE_CONFIG.phoneHref}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-xs text-center cursor-pointer"
                          >
                            <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
                            <span>Tap to Dial {SITE_CONFIG.phoneDisplay}</span>
                          </a>
                        </div>
                      )}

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

            {/* Bottom Interactive Menu */}
            {searchQuery.trim() === '' && (
              <div className="p-3 bg-white border-t border-slate-200/90 flex flex-col gap-2 shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
                <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>
                    {currentView === 'welcome' && 'Select Service Vertical'}
                    {currentView === 'vertical_topics' && `${activeVertical?.name || 'Service'} Directory`}
                    {currentView === 'topic_detail' && 'Next Actions'}
                    {currentView === 'enquiry' && 'Submit Enquiry'}
                    {currentView === 'calling' && 'Direct Desk Call'}
                  </span>
                  <span className="text-[9px] text-slate-400 font-normal">
                    Rule-based &bull; {SERVICE_CATALOG.length} Services
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 max-h-[195px] overflow-y-auto pr-1">
                  {currentView === 'welcome' && (
                    <div className="space-y-1.5">
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICE_VERTICALS.map((v) => {
                          const count = getServicesByVertical(v.slug).length;
                          return (
                            <button
                              key={v.slug}
                              type="button"
                              onClick={() => selectVertical(v.slug)}
                              className="bg-gradient-to-b from-white to-slate-50 hover:to-blue-50 border border-slate-200 hover:border-blue-300 text-slate-900 p-2.5 rounded-xl text-left transition-all cursor-pointer flex items-center gap-2"
                            >
                              <div className="w-7 h-7 rounded-lg bg-blue-950 text-white flex items-center justify-center shrink-0">
                                <VerticalIcon slug={v.slug} className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-[11.5px] text-blue-950 truncate">
                                  {v.shortName}
                                </div>
                                <div className="text-[9.5px] text-slate-500 truncate">
                                  {count} services
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigate('/calculators');
                          setIsOpen(false);
                        }}
                        className="w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-950 font-semibold px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <Calculator className="w-3.5 h-3.5 text-blue-700" />
                          <span>Browse All {CALCULATOR_REGISTRY.length} Financial Calculators</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-700" />
                      </button>
                      <button
                        type="button"
                        onClick={handleCallDesk}
                        className="w-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 font-semibold px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Call Support Desk Directly</span>
                        </span>
                        <span className="text-[10px] font-mono text-emerald-800">
                          {SITE_CONFIG.phoneDisplay}
                        </span>
                      </button>
                    </div>
                  )}

                  {currentView === 'vertical_topics' && activeVertical && (
                    <>
                      {activeVerticalServices.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => selectServiceItem(svc)}
                          className="w-full bg-white hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 text-blue-950 font-medium px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-all text-left cursor-pointer"
                        >
                          <span className="font-semibold text-slate-800 truncate">{svc.name}</span>
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                              svc.authorization.verified
                                ? 'text-emerald-700 bg-emerald-50'
                                : 'text-blue-600 bg-blue-50'
                            }`}
                          >
                            {svc.authorization.verified
                              ? 'Verified'
                              : svc.authorization.status === 'Coming Soon'
                                ? 'Soon'
                                : 'Guide'}
                          </span>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={handleReset}
                        className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 font-medium px-3 py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer mt-1"
                      >
                        All 6 Verticals
                      </button>
                    </>
                  )}

                  {currentView === 'topic_detail' && (
                    <>
                      <div className="flex flex-col gap-1.5">
                        {activeService && (
                          <button
                            type="button"
                            onClick={() => handleOpenServiceGuide(activeService)}
                            className="w-full bg-blue-950 hover:bg-blue-900 text-white font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center justify-between transition-all shadow-xs cursor-pointer"
                          >
                            <span>Open Full {activeService.name} Page</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleEnquiryClick(activeService)}
                          className="w-full bg-white hover:bg-blue-50/70 border border-blue-200 hover:border-blue-300 text-blue-950 font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center justify-between transition-all shadow-xs cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <FileSignature className="w-3.5 h-3.5 text-blue-600" />
                            <span>Enquire on Contact Page</span>
                          </div>
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeVertical) {
                              setCurrentView('vertical_topics');
                            } else {
                              handleReset();
                            }
                          }}
                          className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 px-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ListFilter className="w-3.5 h-3.5 text-blue-600" />
                          <span>{activeVertical?.shortName || 'Services'}</span>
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

                  {currentView === 'enquiry' && (
                    <>
                      <div className="flex flex-col gap-2">
                        <a
                          href={SITE_CONFIG.googleFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
                        >
                          <span>Submit Online Google Form</span>
                        </a>

                        <a
                          href={SITE_CONFIG.whatsappHref}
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
                            if (activeVerticalSlug && activeService) {
                              setCurrentView('topic_detail');
                            } else if (activeVerticalSlug) {
                              setCurrentView('vertical_topics');
                            } else {
                              handleReset();
                            }
                          }}
                          className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          Back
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

                  {currentView === 'calling' && (
                    <>
                      <div className="flex flex-col gap-2">
                        <a
                          href={SITE_CONFIG.phoneHref}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
                        >
                          <PhoneCall className="w-4 h-4 animate-pulse" />
                          <span>Dial {SITE_CONFIG.phoneDisplay}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleEnquiryClick(activeService)}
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
                            if (activeVerticalSlug && activeService) {
                              setCurrentView('topic_detail');
                            } else {
                              handleReset();
                            }
                          }}
                          className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          Back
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
            <div className="px-3 py-1.5 bg-slate-100 border-t border-slate-200 text-[9.5px] text-slate-600 text-center leading-tight select-none">
              Educational guide only — not SEBI RIA advice or insurance intermediation. Never share OTPs, PINs, or passwords. Mutual funds are subject to market risks.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
