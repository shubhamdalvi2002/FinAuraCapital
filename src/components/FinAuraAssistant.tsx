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
  BookOpen,
  CheckSquare,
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
import { KNOWLEDGE_ARTICLES, searchArticles } from '../data/knowledge/articles';
import { searchGlossary } from '../data/knowledge/glossary';
import { searchGuides } from '../data/knowledge/guides';
import { getKnowledgeCategory } from '../data/knowledge/categories';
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

const QUICK_ASSISTANT_CALCS: Array<{ id: CalcType; label: string }> = [
  { id: 'sip', label: 'SIP' },
  { id: 'step-up-sip', label: 'Step-up SIP' },
  { id: 'ppf', label: 'PPF' },
  { id: 'tax', label: 'Tax' },
  { id: 'gst', label: 'GST' },
  { id: 'retirement', label: 'Retirement' },
];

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
      text: `Hello, I'm the FinAura Capital Assistant.\nBrowse ${SERVICE_CATALOG.length} services, ${CALCULATOR_REGISTRY.length} calculators, and ${KNOWLEDGE_ARTICLES.length} educational Knowledge articles — or search any financial term above.`,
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

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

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
        text: `Hello, I'm the FinAura Capital Assistant.\nBrowse ${SERVICE_CATALOG.length} services, ${CALCULATOR_REGISTRY.length} calculators, and ${KNOWLEDGE_ARTICLES.length} educational Knowledge articles — or search any financial term above.`,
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
    }, 180);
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

  const handleOpenRoute = (path: string) => {
    navigate(path);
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
  const filteredArticles = q === '' ? [] : searchArticles({ query: q }).slice(0, 6);
  const filteredGlossary = q === '' ? [] : searchGlossary({ query: q }).slice(0, 4);
  const filteredGuides = q === '' ? [] : searchGuides(q).slice(0, 3);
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
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-22 sm:bottom-8 sm:right-24 z-[998] w-13 h-13 sm:w-14 sm:h-14 bg-gradient-to-tr from-navy-deep via-navy to-navy-light text-white rounded-full flex items-center justify-center shadow-2xl shadow-navy-deep/40 border border-gold/40 hover:border-emerald-bright transition-all cursor-pointer group"
        aria-label="FinAura Capital Financial Assistant"
        title="FinAura Capital Financial Assistant"
      >
        <Headset className="w-6 h-6 text-gold-light transition-transform duration-200 group-hover:scale-110" />
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-navy-deep text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl border border-gold/25">
          FinAura Assistant
        </span>
      </motion.button>

      {/* Floating Chat Widget Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="finaura-assistant-modal"
            role="dialog"
            aria-label="FinAura Capital Financial Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-3 sm:right-8 z-[999] w-[410px] max-w-[calc(100vw-24px)] h-[610px] max-h-[calc(100vh-110px)] bg-white dark:bg-[#111622] rounded-2xl shadow-2xl shadow-navy-deep/35 border border-navy/15 dark:border-gold/25 flex flex-col overflow-hidden font-sans text-navy dark:text-slate-100"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-navy-deep via-navy to-navy-light text-white px-4 py-3.5 flex items-center justify-between select-none border-b border-gold/25 relative">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-gold/30 shadow-inner flex-shrink-0">
                  <FinauraLogo variant="icon-white" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[14px] sm:text-[15px] leading-tight text-white tracking-tight">
                    FinAura Capital Assistant
                  </h3>
                  <p className="text-[11px] text-gold-light/90 font-medium mt-0.5">
                    {SERVICE_CATALOG.length} Services &bull; {CALCULATOR_REGISTRY.length} Calcs &bull; {KNOWLEDGE_ARTICLES.length} Articles &bull; Non-RIA Guide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
                  title="Restart Conversation"
                  aria-label="Restart Conversation"
                >
                  <RotateCcw className="w-4 h-4 text-white" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
                  title="Close Assistant"
                  aria-label="Close Assistant"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Quick Search Bar */}
            <div className="px-3.5 py-2.5 bg-bg-dark-2 dark:bg-[#0D111A] border-b border-navy/10 dark:border-gold/15 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-emerald-brand dark:text-gold flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search services, calculators, and knowledge articles"
                placeholder="Search articles, terms, SIP, ELSS, KFS, GST, UAN..."
                className="w-full bg-transparent text-xs text-navy dark:text-slate-100 placeholder-muted-foreground focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear assistant search"
                  onClick={() => setSearchQuery('')}
                  className="text-muted-foreground hover:text-navy dark:hover:text-white p-0.5 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Live Search Results Overlay */}
            {searchQuery.trim() !== '' ? (
              <div className="flex-1 p-3 overflow-y-auto bg-bg-dark dark:bg-[#0A0D14] flex flex-col gap-2">
                {(q.includes('yes') ||
                  q.includes('call') ||
                  q.includes('advisor') ||
                  q.includes('adviser') ||
                  q.includes('7218') ||
                  q.includes('speak')) && (
                  <button
                    type="button"
                    onClick={handleCallDesk}
                    className="w-full bg-emerald-brand/12 hover:bg-emerald-brand/20 border border-emerald-brand/35 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-brand dark:text-emerald-glow" />
                        <span className="text-[10px] font-bold text-emerald-brand dark:text-emerald-glow uppercase tracking-wide">
                          Direct Call
                        </span>
                      </div>
                      <div className="font-semibold text-xs text-navy dark:text-white">
                        Call Distributor / Support Desk
                      </div>
                      <p className="text-[11px] text-emerald-brand dark:text-emerald-bright font-mono mt-0.5">
                        {SITE_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </button>
                )}

                {(q.includes('enquiry') || q.includes('form') || q.includes('contact')) && (
                  <button
                    type="button"
                    onClick={() => handleEnquiryClick(null)}
                    className="w-full bg-navy/6 dark:bg-white/6 hover:bg-navy/10 border border-navy/20 dark:border-gold/25 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <FileSignature className="w-3.5 h-3.5 text-navy dark:text-gold" />
                        <span className="text-[10px] font-bold text-navy dark:text-gold uppercase tracking-wide">
                          Enquiry Desk
                        </span>
                      </div>
                      <div className="font-semibold text-xs text-navy dark:text-white">
                        Open Contact / Enquiry Options
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Website Form, Google Form &amp; WhatsApp Desk
                      </p>
                    </div>
                  </button>
                )}

                {filteredArticles.length > 0 && (
                  <>
                    <div className="text-[11px] font-semibold text-gold-dim dark:text-gold uppercase tracking-wider px-1 pt-1">
                      Knowledge Articles ({filteredArticles.length})
                    </div>
                    {filteredArticles.map((article) => {
                      const catLabel =
                        getKnowledgeCategory(article.categorySlug)?.shortName || article.categorySlug;
                      return (
                        <button
                          key={article.id}
                          type="button"
                          onClick={() =>
                            handleOpenRoute(`/knowledge/${article.categorySlug}/${article.slug}`)
                          }
                          className="w-full bg-white dark:bg-[#171E2E] hover:border-gold border border-navy/12 dark:border-gold/18 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <BookOpen className="w-3.5 h-3.5 text-gold-dim dark:text-gold shrink-0" />
                              <span className="font-semibold text-xs text-navy dark:text-white group-hover:text-gold-dim dark:group-hover:text-gold">
                                {article.title}
                              </span>
                              <span className="text-[9px] bg-gold/12 text-gold-dim dark:text-gold px-1.5 py-0.5 rounded font-medium">
                                {catLabel}
                              </span>
                            </div>
                            <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                              {article.summary}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </>
                )}

                {filteredGlossary.length > 0 && (
                  <>
                    <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-1 pt-1">
                      Glossary Definitions ({filteredGlossary.length})
                    </div>
                    {filteredGlossary.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => handleOpenRoute('/knowledge/glossary')}
                        className="w-full bg-white dark:bg-[#171E2E] hover:border-gold border border-navy/12 dark:border-gold/18 p-2.5 rounded-xl text-left transition-all group shadow-xs cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-xs text-navy dark:text-white group-hover:text-gold-dim dark:group-hover:text-gold">
                            {entry.term}
                          </span>
                          <span className="text-[9px] text-muted-foreground">Glossary</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">
                          {entry.definition}
                        </p>
                      </button>
                    ))}
                  </>
                )}

                {filteredGuides.length > 0 && (
                  <>
                    <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-1 pt-1">
                      Checklists &amp; Guides ({filteredGuides.length})
                    </div>
                    {filteredGuides.map((guide) => (
                      <button
                        key={guide.id}
                        type="button"
                        onClick={() => handleOpenRoute('/knowledge/guides')}
                        className="w-full bg-white dark:bg-[#171E2E] hover:border-gold border border-navy/12 dark:border-gold/18 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <CheckSquare className="w-3.5 h-3.5 text-emerald-brand dark:text-emerald-glow shrink-0" />
                            <span className="font-semibold text-xs text-navy dark:text-white">
                              {guide.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                            {guide.summary}
                          </p>
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {filteredCalculators.length > 0 && (
                  <>
                    <div className="text-[11px] font-semibold text-emerald-brand dark:text-emerald-glow uppercase tracking-wider px-1 pt-1">
                      Matching Calculators ({filteredCalculators.length})
                    </div>
                    {filteredCalculators.map((calc) => (
                      <button
                        key={calc.id}
                        type="button"
                        onClick={() => handleOpenCalculator(calc.id)}
                        className="w-full bg-white dark:bg-[#171E2E] hover:border-emerald-brand border border-navy/12 dark:border-gold/18 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <Calculator className="w-3.5 h-3.5 text-emerald-brand dark:text-emerald-glow shrink-0" />
                            <span className="font-semibold text-xs text-navy dark:text-white group-hover:text-emerald-brand dark:group-hover:text-emerald-glow">
                              {calc.name}
                            </span>
                            <span className="text-[9px] bg-navy/6 dark:bg-white/10 text-navy dark:text-slate-200 px-1.5 py-0.5 rounded font-medium">
                              {calc.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                            {calc.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </>
                )}

                <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-1 pt-1">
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
                        className="w-full bg-white dark:bg-[#171E2E] hover:border-emerald-brand border border-navy/12 dark:border-gold/18 p-2.5 rounded-xl text-left transition-all group flex items-center justify-between shadow-xs cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-xs text-navy dark:text-white group-hover:text-emerald-brand dark:group-hover:text-gold-light">
                              {svc.name}
                            </span>
                            <span className="text-[9px] bg-navy/6 dark:bg-white/10 text-muted-foreground px-1.5 py-0.5 rounded font-medium">
                              {vName}
                            </span>
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                                svc.authorization.verified
                                  ? 'bg-emerald-brand/15 text-emerald-brand dark:text-emerald-glow'
                                  : 'bg-gold/15 text-gold-dim dark:text-gold'
                              }`}
                            >
                              {svc.authorization.verified ? 'Verified MFD' : svc.authorization.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                            {svc.shortDescription}
                          </p>
                        </div>
                      </button>
                    );
                  })
                ) : filteredCalculators.length === 0 &&
                  filteredArticles.length === 0 &&
                  filteredGlossary.length === 0 &&
                  filteredGuides.length === 0 ? (
                  <div className="text-center py-8 px-4 text-muted-foreground text-xs space-y-3">
                    <p>No exact article, term, service, or calculator match for &ldquo;{searchQuery}&rdquo;.</p>
                    <button
                      type="button"
                      onClick={handleCallDesk}
                      className="inline-flex items-center gap-1.5 bg-emerald-brand hover:bg-emerald-bright text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Ask Support Desk</span>
                    </button>
                  </div>
                ) : null}
              </div>
            ) : (
              /* Conversation Stream */
              <div className="flex-1 p-3.5 overflow-y-auto bg-bg-dark dark:bg-[#0A0D14] flex flex-col gap-3">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] p-3.5 rounded-2xl text-[13px] leading-relaxed break-words shadow-xs ${
                        msg.sender === 'user'
                          ? 'bg-navy text-white rounded-tr-xs'
                          : 'bg-white dark:bg-[#171E2E] border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-100 rounded-tl-xs'
                      }`}
                    >
                      {msg.title && (
                        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-navy/10 dark:border-white/10">
                          <div className="flex items-center gap-1.5 font-bold text-navy dark:text-white text-xs">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-brand dark:text-gold shrink-0" />
                            <span>{msg.title}</span>
                          </div>
                          {msg.tag && (
                            <span className="text-[9px] bg-emerald-brand/12 text-emerald-brand dark:text-emerald-glow font-semibold px-2 py-0.5 rounded-full border border-emerald-brand/25 shrink-0">
                              {msg.tag}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="whitespace-pre-line text-[12.5px] leading-normal">
                        {msg.text}
                      </div>

                      {msg.highlights && msg.highlights.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-navy/10 dark:border-white/10 flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                            Key Highlights:
                          </span>
                          {msg.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start gap-1.5 text-[11.5px] text-navy/90 dark:text-slate-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand dark:bg-gold mt-1.5 flex-shrink-0" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {msg.sender === 'bot' && msg.actionType === 'desk_prompt' && (
                        <div className="mt-3 pt-2.5 border-t border-navy/10 dark:border-white/10 flex flex-col gap-1.5">
                          {msg.service && (
                            <button
                              type="button"
                              onClick={() => handleOpenServiceGuide(msg.service!)}
                              className="w-full bg-navy hover:bg-navy-light text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-between transition-all cursor-pointer"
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
                              className="w-full bg-emerald-brand/12 hover:bg-emerald-brand/20 text-emerald-brand dark:text-emerald-glow font-semibold text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                            >
                              <Calculator className="w-3.5 h-3.5" />
                              <span>Open {msg.service.relatedCalculators[0].label}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleEnquiryClick(msg.service)}
                            className="w-full bg-surface-elevated hover:bg-navy/10 text-navy dark:text-slate-200 font-medium text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <FileSignature className="w-3.5 h-3.5 text-muted-foreground" />
                            <span>Enquire About This Service</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleCallDesk}
                            className="w-full bg-emerald-brand hover:bg-emerald-bright text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-between transition-all shadow-xs cursor-pointer"
                          >
                            <div className="flex items-center gap-1.5">
                              <PhoneCall className="w-3.5 h-3.5" />
                              <span>Speak with Support Desk</span>
                            </div>
                            <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded font-mono">
                              {SITE_CONFIG.phoneDisplay}
                            </span>
                          </button>

                          {!msg.service && msg.verticalSlug && (
                            <button
                              type="button"
                              onClick={() => handleOpenVerticalPage(msg.verticalSlug!)}
                              className="w-full bg-navy/8 hover:bg-navy/15 text-navy dark:text-gold font-medium text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                            >
                              <span>Open Full Service Vertical</span>
                            </button>
                          )}
                        </div>
                      )}

                      {msg.sender === 'bot' && msg.actionType === 'call_connected' && (
                        <div className="mt-3 pt-2.5 border-t border-navy/10 dark:border-white/10 flex flex-col gap-1.5">
                          <a
                            href={SITE_CONFIG.phoneHref}
                            className="w-full bg-emerald-brand hover:bg-emerald-bright text-white font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-xs text-center cursor-pointer"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Tap to Dial {SITE_CONFIG.phoneDisplay}</span>
                          </a>
                        </div>
                      )}

                      {msg.sender === 'bot' && msg.title && (
                        <div className="mt-2.5 pt-2 border-t border-navy/10 dark:border-white/10 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => handleCopyContent(`${msg.title}\n\n${msg.text}`, msg.id)}
                            className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-emerald-brand dark:hover:text-gold transition-colors cursor-pointer px-1.5 py-0.5 rounded hover:bg-navy/5"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-brand dark:text-emerald-glow" />
                                <span className="text-emerald-brand dark:text-emerald-glow font-medium">Copied</span>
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
                    className="flex items-center gap-1 bg-white dark:bg-[#171E2E] border border-navy/12 dark:border-gold/18 p-2.5 rounded-xl rounded-tl-xs w-fit shadow-xs"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-brand animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-emerald-brand animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-emerald-brand animate-bounce" style={{ animationDelay: '300ms' }} />
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}

            {/* Bottom Interactive Menu */}
            {searchQuery.trim() === '' && (
              <div className="p-3 bg-white dark:bg-[#111622] border-t border-navy/12 dark:border-gold/20 flex flex-col gap-2">
                <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center justify-between">
                  <span>
                    {currentView === 'welcome' && 'Select Vertical or Quick Tool'}
                    {currentView === 'vertical_topics' && `${activeVertical?.name || 'Service'} Directory`}
                    {currentView === 'topic_detail' && 'Next Actions'}
                    {currentView === 'enquiry' && 'Submit Enquiry'}
                    {currentView === 'calling' && 'Direct Desk Call'}
                  </span>
                  <span className="text-[9px] text-muted-foreground font-normal">
                    Rule-based &bull; {SERVICE_CATALOG.length} Services
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 max-h-[205px] overflow-y-auto pr-1 custom-scrollbar">
                  {currentView === 'welcome' && (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICE_VERTICALS.map((v) => {
                          const count = getServicesByVertical(v.slug).length;
                          return (
                            <button
                              key={v.slug}
                              type="button"
                              onClick={() => selectVertical(v.slug)}
                              className="bg-surface-elevated hover:border-emerald-brand border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-100 p-2 rounded-xl text-left transition-all cursor-pointer flex items-center gap-2"
                            >
                              <div className="w-7 h-7 rounded-lg bg-navy text-gold-light flex items-center justify-center shrink-0">
                                <VerticalIcon slug={v.slug} className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-[11px] text-navy dark:text-white truncate">
                                  {v.shortName}
                                </div>
                                <div className="text-[9.5px] text-muted-foreground truncate">
                                  {count} services
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Quick Calculator Shortcut Chips */}
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {QUICK_ASSISTANT_CALCS.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handleOpenCalculator(c.id)}
                            className="text-[10.5px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-brand/10 hover:bg-emerald-brand hover:text-white text-emerald-brand dark:text-emerald-glow border border-emerald-brand/25 transition-colors cursor-pointer"
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenRoute('/knowledge')}
                          className="bg-gold/15 hover:bg-gold/25 border border-gold/30 text-gold-dim dark:text-gold font-semibold px-2 py-2 rounded-xl text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span>Knowledge</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenRoute('/calculators')}
                          className="bg-navy/6 dark:bg-white/6 hover:bg-navy/12 border border-navy/15 dark:border-gold/20 text-navy dark:text-slate-100 font-semibold px-2 py-2 rounded-xl text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                        >
                          <Calculator className="w-3.5 h-3.5 text-emerald-brand dark:text-gold shrink-0" />
                          <span>{CALCULATOR_REGISTRY.length} Calcs</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCallDesk}
                          className="bg-emerald-brand hover:bg-emerald-bright text-white font-semibold px-2 py-2 rounded-xl text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                        >
                          <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                          <span>Call Desk</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {currentView === 'vertical_topics' && activeVertical && (
                    <>
                      {activeVerticalServices.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => selectServiceItem(svc)}
                          className="w-full bg-surface-elevated hover:border-emerald-brand border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-100 font-medium px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-all text-left cursor-pointer"
                        >
                          <span className="font-semibold truncate">{svc.name}</span>
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                              svc.authorization.verified
                                ? 'text-emerald-brand dark:text-emerald-glow bg-emerald-brand/12'
                                : 'text-gold-dim dark:text-gold bg-gold/12'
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
                        className="w-full bg-navy/5 dark:bg-white/5 hover:bg-navy/10 border border-navy/12 dark:border-gold/15 text-muted-foreground font-medium px-3 py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer mt-1"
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
                            className="w-full bg-navy hover:bg-navy-light text-white font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center justify-between transition-all shadow-xs cursor-pointer"
                          >
                            <span>Open Full {activeService.name} Page</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleEnquiryClick(activeService)}
                          className="w-full bg-surface-elevated hover:border-emerald-brand border border-navy/15 dark:border-gold/20 text-navy dark:text-slate-100 font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center justify-between transition-all shadow-xs cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <FileSignature className="w-3.5 h-3.5 text-emerald-brand dark:text-gold" />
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
                          className="bg-surface-elevated hover:bg-navy/6 border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-200 font-medium py-1.5 px-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ListFilter className="w-3.5 h-3.5 text-emerald-brand dark:text-gold" />
                          <span>{activeVertical?.shortName || 'Services'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="bg-surface-elevated hover:bg-navy/6 border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-200 font-medium py-1.5 px-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Home className="w-3.5 h-3.5 text-muted-foreground" />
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
                          className="w-full bg-navy hover:bg-navy-light text-white font-semibold px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
                        >
                          <span>Submit Online Google Form</span>
                        </a>

                        <a
                          href={SITE_CONFIG.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-emerald-brand hover:bg-emerald-bright text-white font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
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
                          className="flex-1 bg-surface-elevated border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-200 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="flex-1 bg-surface-elevated border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-200 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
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
                          className="w-full bg-emerald-brand hover:bg-emerald-bright text-white font-semibold px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer text-center"
                        >
                          <PhoneCall className="w-4 h-4" />
                          <span>Dial {SITE_CONFIG.phoneDisplay}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleEnquiryClick(activeService)}
                          className="w-full bg-surface-elevated border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-200 font-medium py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <FileSignature className="w-3.5 h-3.5 text-emerald-brand dark:text-gold" />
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
                          className="flex-1 bg-surface-elevated border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-200 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="flex-1 bg-surface-elevated border border-navy/12 dark:border-gold/18 text-navy dark:text-slate-200 font-medium py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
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
            <div className="px-3 py-1.5 bg-bg-dark-2 dark:bg-[#0D111A] border-t border-navy/10 dark:border-gold/15 text-[9.5px] text-muted-foreground text-center leading-tight select-none">
              Non-RIA educational assistant (AMFI {SITE_CONFIG.amfiArn}). Never share OTPs, Aadhaar, PAN, PINs, or passwords. Mutual funds are subject to market risks.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
