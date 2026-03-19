import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="bg-footer-bg text-white mt-20"
      data-ocid="footer.section"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/assets/generated/g2g-logo-transparent.dim_200x200.png"
              alt="G2G Logo"
              className="h-12 w-12 object-contain brightness-0 invert"
            />
            <span className="font-bold text-lg leading-tight">
              GOOD TO GROW (G2G)
            </span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Premium agricultural products sourced directly from certified farms.
            Quality you can trust, nature you can taste.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
            Our Products
          </h3>
          <ul className="space-y-2 text-sm">
            {(["Coconut", "Lemon", "Honey", "Ginger"] as const).map((p) => (
              <li key={p}>
                <Link
                  to={
                    `/${p.toLowerCase()}` as
                      | "/coconut"
                      | "/lemon"
                      | "/honey"
                      | "/ginger"
                  }
                  className="text-white/70 hover:text-white transition-colors"
                  data-ocid="footer.link"
                >
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 text-white/70">
              <MapPin
                size={16}
                className="mt-0.5 flex-shrink-0 text-white/50"
              />
              123 Green Valley, Agricultural Hub, India - 500001
            </li>
            <li className="flex items-center gap-2 text-white/70">
              <Mail size={16} className="flex-shrink-0 text-white/50" />
              info@goodtogrow.com
            </li>
            <li className="flex items-center gap-2 text-white/70">
              <Phone size={16} className="flex-shrink-0 text-white/50" />
              +91 98765 43210
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        <span>© {year} GOOD TO GROW (G2G). Powered by </span>
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/70 hover:text-white transition-colors"
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}
