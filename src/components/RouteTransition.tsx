import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function RouteTransition() {
  const location = useLocation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const t = setTimeout(() => setShow(false), 420);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.83, 0, 0.17, 1] }}
          style={{ transformOrigin: "top" }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#0b0b0b]"
        >
          <span className="font-serif text-2xl tracking-[0.3em] text-[#f4efe6]/70">HARJAIS</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
