import React, { useEffect, useCallback, useRef } from 'react';
import { X } from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../Dialog";
import { cn } from '../utils';

interface ModalProps {
  /** Controls the visibility of the modal */
  isOpen: boolean;
  /** Callback function called when the modal should close */
  onClose: () => void;
  /** The content to be rendered inside the modal */
  children?: React.ReactNode;
  /** Optional title for the modal */
  title?: string;
  /** Optional description for the modal */
  description?: string;
  /** Optional class name for the modal container */
  className?: string;
  /** Optional class name for the content */
  contentClassName?: string;
  /** Whether to show close button - defaults to true */
  showCloseButton?: boolean;
  /** Optional custom close button content */
  closeButtonContent?: React.ReactNode;
  /** Optional width configuration - defaults to 'default' */
  width?: 'sm' | 'default' | 'lg' | 'xl' | 'full';
}

export const Modal = ({
  isOpen,
  onClose,
  children,
  title,
  description,
  className,
  contentClassName,
  showCloseButton = true,
  closeButtonContent,
  width = 'default',
}: ModalProps) => {
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Store the focused element before modal opens
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      return () => {
        // Restore focus when modal closes
        previousFocusRef.current?.focus();
      };
    }
  }, [isOpen]);

  // Handle ESC key
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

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

  // Width classes mapping
  const widthClasses = {
    sm: 'max-w-sm',
    default: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-full mx-4'
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className={cn(
          'shadow-lg rounded-lg border bg-background p-0',
          widthClasses[width],
          className
        )}
      >
        {/* Header Section */}
        {(title || description) && (
          <DialogHeader className="p-6 space-y-2 border-b">
            {title && (
              <DialogTitle className="text-xl font-semibold leading-none tracking-tight">
                {title}
              </DialogTitle>
            )}
            {description && (
              <DialogDescription className="text-sm text-muted-foreground">
                {description}
              </DialogDescription>
            )}
          </DialogHeader>
        )}

        {/* Content Section */}
        <div className={cn(contentClassName)}>
          {children}
        </div>

        {/* Close Button */}
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            {closeButtonContent || (
              <X className="h-4 w-4" />
            )}
            <span className="sr-only">Close</span>
          </button>
        )}
      </DialogContent>
    </Dialog>
  );
};