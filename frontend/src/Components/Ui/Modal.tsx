import type React from "react";

export interface ModalProps {
  isOpen: Boolean;
  OnClose: () => void;
  title: string;
  body: React.ReactNode;
}

const Modal = ({ isOpen, OnClose, title, body }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={OnClose}
      className="fixed inset-0 flex items-center 
        justify-center bg-black/40
        border-2 border-slate-900"
      aria-modal="true"
      role="dialog"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md min-w-md min-h-96
         rounded-lg bg-slate-700 shadow-2xl
         flex flex-col text-center"
      >
        {title && <h2 className="text-lg font-semibold mb-1">{title}</h2>}
        {body}
      </div>
    </div>
  );
};

export default Modal;
