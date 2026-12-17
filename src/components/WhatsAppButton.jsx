import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function FloatingContactButtons() {
  const phoneNumber = "923422755150";

  const message =
    "Hello! I want to know more about your services.";

  const whatsappUrl =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // Open a ready-to-compose Gmail message instead of relying on the
  // visitor having a desktop mail app configured for mailto: links.
  const emailUrl =
    "https://mail.google.com/mail/?view=cm&fs=1&to=contact%40thereelbazar.com";

  return (
    <div
      className="
        fixed
        bottom-6
        right-5
        z-[9999]
        flex
        flex-col
        items-center
        gap-4
        sm:bottom-8
        sm:right-8
      "
    >
      {/* EMAIL BUTTON */}
      <a
        href={emailUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Compose an email to The Reel Bazar in Gmail"
        title="Email The Reel Bazar"
        className="
          whatsapp-bounce
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-[var(--red)]
          text-white
          rb-contact-shadow-red
          transition-shadow
          hover:shadow-xl
        "
      >
        <MdEmail size={28} />
      </a>

      {/* WHATSAPP BUTTON */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="
          whatsapp-bounce
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-full
          bg-[var(--tl)]
          text-white
          rb-contact-shadow-teal
          transition-shadow
          hover:shadow-xl
        "
        style={{
          animationDelay: "0.3s",
        }}
      >
        <FaWhatsapp size={36} />
      </a>
    </div>
  );
}
