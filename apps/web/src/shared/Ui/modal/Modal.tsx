import { ReactNode } from "react";

interface AddItemModalProps {
  isOpen: boolean;
  onClose?: () => void;
  onSuccess?: () => void;
  children: ReactNode;
}

export const Modal = ({ isOpen, children }: AddItemModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl mx-4 transform transition-all duration-300">{ children }</div>
    </div>
  );
};
