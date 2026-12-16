import Link from "next/link";
import { Container } from "@/components/ui";

const pages = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
];

const services = [
  "Business Websites",
  "E-Commerce",
  "Responsive Design",
  "ERP",
  "Deployment",
];

const socials = [
  { name: "GitHub", href: "https://github.com/noufalriswan" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/noufalriswan/" },
  { name: "Instagram", href: "https://www.instagram.com/r_izwann__/" },
];

function ColumnTitle({ children }) {
  return (
    <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
      {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 text-sm">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="text-base font-semibold tracking-tight">
              NovaWeb Studio
            </p>
            <p className="mt-4 max-w-xs leading-6 text-neutral-500">
              We create modern, responsive, and high-performance websites that
              help businesses grow online.
            </p>
          </div>

          {/* Pages */}
          <div>
            <ColumnTitle>Pages</ColumnTitle>
            <ul className="mt-5 space-y-3">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="text-neutral-600 transition-colors hover:text-neutral-900"
                  >
                    {page.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <ColumnTitle>Services</ColumnTitle>
            <ul className="mt-5 space-y-3 text-neutral-600">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="mt-5 space-y-3 text-neutral-600">
              <li>admin.novawebstudio.com</li>
              <li>+91 63826 28624</li>
              <li>Tiruvallur, Tamil Nadu, India</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-4 border-t border-neutral-200 pt-8 text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NovaWeb Studio. All rights reserved.</p>

          <div className="flex gap-6">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-neutral-900"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
