import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Icon } from '../Icon';

export type ModalProps = React.PropsWithChildren<{
  isOpen: boolean;
  onClose: () => void;
  title?: string | React.ReactNode;
  description?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeOnOverlayClick?: boolean;
  showCloseButton?: boolean;
  padding?: string;
  rounded?: string;
  overlayBlur?: boolean;
  footer?: React.ReactNode;
  initialFocus?: React.MutableRefObject<HTMLElement | null>;
}>;

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  description,
  size = 'md',
  closeOnOverlayClick = true,
  showCloseButton = true,
  padding = 'p-6',
  rounded = 'rounded-xl',
  overlayBlur = false,
  footer,
  initialFocus,
}) => {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 overflow-y-auto"
        onClose={closeOnOverlayClick ? onClose : () => {}}
        initialFocus={initialFocus}
      >
        <div className="min-h-screen px-4 text-center">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-150"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className={`fixed inset-0 bg-black/30 ${overlayBlur ? 'backdrop-blur-sm' : ''}`} />
          </Transition.Child>

          {/* Centering trick */}
          <span className="inline-block h-screen align-middle" aria-hidden="true">
            &#8203;
          </span>

          <Transition.Child
            as={Fragment}
            enter="ease-out duration-150"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-100"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div
              className={`relative inline-block w-full ${sizeClasses[size]} ${padding} ${rounded} bg-white text-left align-middle shadow-2xl transition-all`}
            >
              {/* Header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="pr-4">
                  {title && (
                    <Dialog.Title as="h3" className="text-lg font-semibold leading-6 text-gray-900">
                      {title}
                    </Dialog.Title>
                  )}
                  {description && (
                    <Dialog.Description className="mt-1 text-sm text-gray-500">{description}</Dialog.Description>
                  )}
                </div>
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="-m-1 p-1 text-gray-400 transition-colors hover:text-gray-500"
                    aria-label="Close"
                  >
                    <Icon name="IoMdClose:io" className="h-5 w-5 cursor-pointer" />
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="max-h-[70vh] overflow-y-auto">
                <div className="pr-2">{children}</div>
              </div>

              {/* Footer */}
              {footer && <div className="mt-6 border-t border-gray-100 pt-4">{footer}</div>}
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};
