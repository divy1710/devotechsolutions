import { createContext, useContext, useMemo, useState } from "react";

const LeadModalContext = createContext(null);

export function LeadModalProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null);

  const value = useMemo(
    () => ({
      activeModal,
      openConsultation: () => setActiveModal("consultation"),
      openBooking: () => setActiveModal("booking"),
      closeModal: () => setActiveModal(null),
    }),
    [activeModal],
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
