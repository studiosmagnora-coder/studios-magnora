import React from 'react';

const WHATSAPP_URL =
  'https://wa.me/919014425733?text=Hello%20Magnora%20Studios%2C%20I%20would%20like%20to%20discuss%20a%20website%20project.';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Magnora Studios on WhatsApp (+91 90144 25733)"
      title="Chat on WhatsApp: +91 90144 25733"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 w-13 h-13 rounded-full bg-gradient-to-br from-[#6554A4] to-[#4d3c8a] hover:from-[#28243A] hover:to-[#28243A] text-white border border-[#C4A9E8]/55 shadow-[0_14px_30px_-6px_rgba(101,84,164,0.5)] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6554A4]"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.556-1.72a12.74 12.74 0 0 0 6.346 1.692h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.72 12.72 0 0 0 16.002 3.2Zm7.458 18.146c-.314.884-1.832 1.69-2.53 1.794-.648.096-1.468.136-2.37-.15-.546-.174-1.248-.406-2.144-.794-3.774-1.63-6.238-5.43-6.426-5.682-.188-.252-1.536-2.044-1.536-3.9 0-1.856.972-2.768 1.318-3.146.346-.378.754-.472 1.006-.472.252 0 .502.002.722.014.232.012.542-.088.848.648.314.756 1.068 2.61 1.162 2.798.094.188.156.408.032.66-.126.252-.188.408-.376.628-.188.22-.396.492-.566.66-.188.188-.384.392-.166.77.22.378.976 1.61 2.094 2.606 1.438 1.282 2.65 1.68 3.028 1.868.378.188.598.158.818-.094.22-.252.942-1.1 1.194-1.478.252-.378.504-.314.848-.188.346.126 2.198 1.038 2.574 1.226.378.188.628.284.722.44.094.158.094.912-.22 1.796Z" />
      </svg>
    </a>
  );
};
