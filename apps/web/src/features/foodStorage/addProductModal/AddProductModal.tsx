import { Modal } from "../../../shared/ui/modal/Modal";

import { AddProductForm } from "./components/addProductForm/AddProductForm";
import { AddModalHeader } from "./components/Header/AddModalHeader";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const AddProductModal = ({ isOpen, onClose }: AddItemModalProps) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={ isOpen }>
      <AddModalHeader onClose={ onClose } />
      <AddProductForm onClose={ onClose } />
    </Modal>
  );
};
