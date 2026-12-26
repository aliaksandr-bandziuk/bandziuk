"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

type ModalContextType = {
  isModalOpen: boolean;
  /** Text the message field starts with (the SEO ROI calculator passes its figures). */
  prefill: string;
  /** Sent with the enquiry whatever is in the message field, and the line that tells the visitor so. */
  attached: string;
  attachedNote: string;
  openModal: (prefill?: string, attached?: string, attachedNote?: string) => void;
  closeModal: () => void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prefill, setPrefill] = useState("");
  const [attached, setAttached] = useState({ text: "", note: "" });

  const openModal = (text = "", extra = "", note = "") => {
    setPrefill(text);
    setAttached({ text: extra, note });
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  return (
    <ModalContext.Provider value={{ isModalOpen, prefill, attached: attached.text, attachedNote: attached.note, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
