import * as React from 'react';
import ModalPopup from '@mui/material/Modal';

interface ModalProps {
    children: React.ReactNode;
    open: boolean
    onClose: () => void;
}

const Modal = ({ children, open, onClose }: ModalProps) => {

    return (
        <ModalPopup
            open={open}
            onClose={onClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <div>{children}</div>
        </ModalPopup>
    );
};

export default Modal;
