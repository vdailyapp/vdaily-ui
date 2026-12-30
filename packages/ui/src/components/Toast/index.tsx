import { ToastContainer as ToastifyContainer, toast as toastify } from 'react-toastify';

// Re-exporting react-toastify directly keeps it in every bundle that imports from the package root,
// because it does not declare itself free of side effects
export const ToastContainer = ToastifyContainer;
export const toast = toastify;
