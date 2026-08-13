"use client";

import React, { createContext, useContext, useMemo, useState, useCallback } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { legalDocuments, type LegalDocument } from "@/config/legal";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

type LegalDocumentType = keyof typeof legalDocuments;

interface LegalModalContextValue {
  openModal: (type: LegalDocumentType) => void;
}

const LegalModalContext = createContext<LegalModalContextValue | null>(null);

function LegalDocumentContent({ document }: { document: LegalDocument }) {
  return (
    <>
      <p className="rounded-xl bg-primary/5 border border-primary/10 p-4 text-xs text-stone-500">
        {document.intro}
      </p>
      {document.sections.map((section) => (
        <div key={section.heading}>
          <h3 className="font-headline text-sm font-semibold text-stone-800 mb-1.5">{section.heading}</h3>
          {section.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-sm text-stone-600 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      ))}
      <p className="text-xs text-stone-400">Última atualização: {document.updatedAt}.</p>
    </>
  );
}

export const LegalModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeType, setActiveType] = useState<LegalDocumentType | null>(null);
  const { accept } = useCookieConsent();

  const openModal = useCallback((type: LegalDocumentType) => setActiveType(type), []);
  const closeModal = useCallback(() => setActiveType(null), []);

  const contextValue = useMemo(() => ({ openModal }), [openModal]);
  const activeDocument = activeType ? legalDocuments[activeType] : null;

  return (
    <LegalModalContext.Provider value={contextValue}>
      {children}

      <Modal
        isOpen={activeDocument !== null}
        onClose={closeModal}
        title={activeDocument?.title ?? ""}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={closeModal}>
              Fechar
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                accept();
                closeModal();
              }}
            >
              Li e aceito
            </Button>
          </>
        }
      >
        {activeDocument && <LegalDocumentContent document={activeDocument} />}
      </Modal>
    </LegalModalContext.Provider>
  );
};

export function useLegalModal(): LegalModalContextValue {
  const context = useContext(LegalModalContext);
  if (!context) {
    throw new Error("useLegalModal deve ser usado dentro de <LegalModalProvider>");
  }
  return context;
}
