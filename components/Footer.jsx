import Link from "next/link";
import {
  FaCode,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl">
                <img
                  src="/logo.png"
                  alt="NovaWeb Studio"
                  className="h-10 w-auto sm:h-12 logo"
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  NovaWeb
                </h2>

                <p className="text-sm tracking-[3px] text-cyan-400">
                  STUDIO
                </p>
              </div>
            </div>

            <p className="mt-6 leading-7 text-slate-400">
              We create modern, responsive, and high-performance websites
              that help businesses grow online.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link href="/" className="hover:text-cyan-400">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/services" className="hover:text-cyan-400">
                  Services
                </Link>
              </li>

              <li>
                <Link href="/portfolio" className="hover:text-cyan-400">
                  Portfolio
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-cyan-400">
                  About
                </Link>
              </li>

            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Our Services
            </h3>

            <ul className="space-y-3">

              <li>💻 Business Websites</li>
              <li>🛒 E-Commerce</li>
              <li>📱 Responsive Design</li>
              <li>📊 ERP</li>
              <li>☁ Deployment</li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-cyan-400" />
                <span>admin.novawebstudio.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-cyan-400" />
                <span>+91 63826 28624</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-cyan-400" />
                <span>Tiruvallur, Tamil Nadu, India</span>
              </div>

            </div>

            {/* Social Icons */}
            <div className="mt-8 flex gap-4">

              <a
                href="https://github.com/noufalriswan" target="_blank"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-cyan-500"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/noufalriswan/" target="_blank"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-cyan-500"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.instagram.com/r_izwann__/" target="_blank"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-cyan-500"
              >
                <FaInstagram />
              </a>
            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-slate-500">
          © {new Date().getFullYear()} NovaWeb Studio. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}