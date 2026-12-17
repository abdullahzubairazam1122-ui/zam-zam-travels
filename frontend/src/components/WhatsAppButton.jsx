import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/923000953911"
      target="_blank"
      rel="noreferrer"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-xl flex items-center justify-center transition transform hover:scale-105"
    >
      <MessageCircle size={28} />
    </a>
  );
}
