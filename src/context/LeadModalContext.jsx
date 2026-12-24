import { createContext, useContext, useMemo, useState } from "react";

const LeadModalContext = createContext(null);

export function LeadModalProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(
    "VASTRON – Textile Manufacturing Software",
  );

  const value = useMemo(
    () => ({
      activeModal,
      selectedProduct,
      openDemoModal: (productLabel) => {
        if (productLabel) {
          setSelectedProduct(productLabel);
        }
        setActiveModal("demo");
      },
      openConsultation: (productLabel) => {
        if (productLabel) {
          setSelectedProduct(productLabel);
        }
        setActiveModal("demo");
      },
      closeModal: () => setActiveModal(null),
    }),
    [activeModal, selectedProduct],
  );

  return (
    <LeadModalContext.Provider value={value}>
      {children}
    </LeadModalContext.Provider>
  );
}

export function useLeadModals() {
  const context = useContext(LeadModalContext);

  if (!context) {
    throw new Error("useLeadModals must be used within LeadModalProvider");
  }

  return context;
}
