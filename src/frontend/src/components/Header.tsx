import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type PopupType = "mail" | "phone" | "location" | null;

const contactDetails = {
  mail: { icon: Mail, label: "Email", value: "info@goodtogrow.com" },
  phone: { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  location: {
    icon: MapPin,
    label: "Address",
    value: "123 Green Valley, Agricultural Hub, India - 500001",
  },
};

export default function Header() {
  const [activePopup, setActivePopup] = useState<PopupType>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        setActivePopup(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const togglePopup = (type: PopupType) => {
    setActivePopup((prev) => (prev === type ? null : type));
  };

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-header w-full"
      data-ocid="header.section"
    >
      <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0" data-ocid="header.link">
          <img
            src="/assets/generated/g2g-logo-transparent.dim_200x200.png"
            alt="G2G Logo"
            className="h-14 w-14 object-contain"
          />
        </Link>

        {/* Brand Name */}
        <Link
          to="/"
          className="flex-1 text-center text-primary font-bold text-lg sm:text-xl md:text-2xl tracking-wide leading-tight no-underline hover:no-underline"
          data-ocid="brand.link"
        >
          GOOD TO GROW (G2G)
        </Link>

        {/* Contact Icons */}
        <div className="flex-shrink-0 relative" ref={popupRef}>
          <div
            className="flex items-center gap-1 border-2 border-border rounded-lg px-3 py-2 bg-muted"
            data-ocid="contact.panel"
          >
            {(["mail", "phone", "location"] as NonNullable<PopupType>[]).map(
              (type) => {
                const item = contactDetails[type];
                const Icon = item.icon;
                return (
                  <button
                    type="button"
                    key={type}
                    onClick={() => togglePopup(type)}
                    className={`p-1.5 rounded-md transition-colors hover:bg-accent ${
                      activePopup === type
                        ? "bg-accent text-primary"
                        : "text-secondary"
                    }`}
                    aria-label={item.label}
                    data-ocid="contact.toggle"
                  >
                    <Icon size={18} />
                  </button>
                );
              },
            )}
          </div>

          {/* Popup */}
          {activePopup && (
            <div
              className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-card-hover border border-border p-4 z-50"
              data-ocid="contact.popover"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    {contactDetails[activePopup].label}
                  </p>
                  <p className="text-sm text-foreground font-medium">
                    {contactDetails[activePopup].value}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePopup(null)}
                  className="text-muted-foreground hover:text-foreground"
                  data-ocid="contact.close_button"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
