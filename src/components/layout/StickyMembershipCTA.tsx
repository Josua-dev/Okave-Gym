import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { whatsappLink } from '@/config/business';

export default function StickyMembershipCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[64] border-t border-line bg-panel/95 px-4 py-3 backdrop-blur-xl md:hidden"
        >
          <div className="flex gap-3">
            <Link to="/memberships#enquiry" className="btn-primary flex-1 !px-4 !py-3 !text-xs">
              Join OKAVE
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink("Hi OKAVE! I'd like to ask about membership.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex-1 !px-4 !py-3 !text-xs"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
