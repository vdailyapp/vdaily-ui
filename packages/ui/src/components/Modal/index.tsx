import React, { useEffect, useCallback, useMemo, useRef } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';

interface ModalProps {
  /** Controls the visibility of the modal */
  isOpen: boolean;
  /** Callback function called when the modal should close */
  onClose: () => void;
  /** The content to be rendered inside the modal */
  children?: React.ReactNode;
  /** Optional title for the modal - used for accessibility */
  title?: string;
  /** Optional class name for the modal container */
  className?: string;
  /** Optional class name for the backdrop */
  backdropClassName?: string;
  /** Whether to close on backdrop click - defaults to true */
  closeOnBackdropClick?: boolean;
  /** Whether to close on Escape key press - defaults to true */
  closeOnEsc?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  className = '',
  backdropClassName = '',
  closeOnBackdropClick = true,
  closeOnEsc = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Memoize the portal element to prevent unnecessary re-renders
  const portalElement = useMemo(() => {
    if (typeof document === 'undefined') return null;
    return document.body;
  }, []);

  const handleBackdropClick = useCallback(
    (event: React.MouseEvent) => {
      if (closeOnBackdropClick && event.target === event.currentTarget) {
        onClose();
      }
    },
    [closeOnBackdropClick, onClose],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (closeOnEsc && event.key === 'Escape') {
        onClose();
      }
    },
    [closeOnEsc, onClose],
  );

  // Handle focus management
  useEffect(() => {
    if (isOpen) {
      // Store the current focused element
      previousFocusRef.current = document.activeElement as HTMLElement;
      // Focus the modal
      modalRef.current?.focus();

      return () => {
        // Restore focus when modal closes
        previousFocusRef.current?.focus();
      };
    }
  }, [isOpen]);

  // Add event listeners
  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, handleKeyDown]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  console.log('title', title);

  if (!isOpen || !portalElement) return null;

  return ReactDOM.createPortal(
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Backdrop */}
        <motion.div
          onClick={handleBackdropClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`fixed inset-0 bg-black opacity-50 ${backdropClassName}`}
          aria-hidden="true"
        />

        {/* Modal Content */}
        <motion.div
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className={`relative w-auto max-w-3xl mx-auto my-6 ${className}`}
          tabIndex={-1}
        >
          <div className="relative flex flex-col w-full bg-white border-0 rounded-lg shadow-lg">
            {title && (
              <h2
                id="modal-title"
                className="px-6 py-3 text-lg font-semibold text-gray-800 rounded-t-lg border border-b-[1px]"
              >
                {title}
              </h2>
            )}
            {children}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    portalElement,
  );
};
