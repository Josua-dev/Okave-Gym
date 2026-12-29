import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { business, whatsappLink, defaultWhatsappMessage } from '@/config/business';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-20 right-5 z-[66] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lift md:bottom-6 md:right-6"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      aria-label={`Chat with ${business.name} on WhatsApp`}
    >
      <MessageCircle className="h-6 w-6 text-white" fill="white" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-pill bg-ink px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100 md:block">
        Chat with us on WhatsApp
      </span>
    </motion.a>
  );
}
