import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { toastVariants, toastVariantsReduced } from '../constants/animations';
import { useToast, type Toast } from '../context/ToastContext';

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useToast();

  return (
    <motion.div
      layout
      className={`toast toast-${toast.type}`}
      role="status"
      aria-live="polite"
    >
      <span>{toast.message}</span>
      <button
        className="toast-close"
        onClick={() => removeToast(toast.id)}
        aria-label="Zamknij powiadomienie"
      >
        ✕
      </button>
    </motion.div>
  );
}

export function ToastContainer() {
  const { toasts } = useToast();
  const shouldReduce = useReducedMotion();
  const variants = shouldReduce ? toastVariantsReduced : toastVariants;

  return (
    <div className="toast-container" aria-label="Powiadomienia">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="toast-wrapper"
          >
            <ToastItem toast={toast} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
