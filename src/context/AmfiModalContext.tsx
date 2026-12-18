import React, { createContext, useCallback, useContext, useState } from 'react';

export type AmfiModalTab = 'registry' | 'verify-steps' | 'scope';

interface AmfiModalContextValue {
  isOpen: boolean;
  activeTab: AmfiModalTab;
  openModal: (tab?: AmfiModalTab) => void;
  closeModal: () => void;
  setActiveTab: (tab: AmfiModalTab) => void;
}

const AmfiModalContext = createContext<AmfiModalContextValue | null>(null);

export const AmfiModalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<AmfiModalTab>('registry');

  const openModal = useCallback((tab: AmfiModalTab = 'registry') => {
    setActiveTab(tab);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <AmfiModalContext.Provider
      value={{ isOpen, activeTab, openModal, closeModal, setActiveTab }}
    >
      {children}
    </AmfiModalContext.Provider>
  );
};

export function useAmfiModal(): AmfiModalContextValue {
  const ctx = useContext(AmfiModalContext);
  if (!ctx) {
    throw new Error('useAmfiModal must be used inside AmfiModalProvider');
  }
  return ctx;
}
