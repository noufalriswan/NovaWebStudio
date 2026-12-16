import Link from "next/link";

// Shared building blocks so every page uses the same minimal style.

export function Container({ children, className = "", narrow = false }) {
  return (
    <div className={`mx-auto px-6 ${narrow ? "max-w-3xl" : "max-w-6xl"} ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
      {children}
    </p>
  );
}

export function SectionHeader({ eyebrow, title, text, as: Heading = "h2" }) {
  // Page titles (h1) show instantly; section titles fade in on scroll.
  return (
    <div data-aos={Heading === "h1" ? undefined : "fade-up"} className="max-w-2xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading
        className={`mt-4 font-semibold tracking-tight text-neutral-900 ${
          Heading === "h1"
            ? "text-4xl sm:text-5xl lg:text-6xl"
            : "text-3xl sm:text-4xl"
        }`}
      >
        {title}
      </Heading>
      {text && (
        <p className="mt-6 text-base leading-7 text-neutral-500 sm:text-lg sm:leading-8">
          {text}
        </p>
      )}
    </div>
  );
}

const buttonStyles = {
  primary: "bg-neutral-900 text-white hover:bg-neutral-700",
  secondary:
    "border border-neutral-300 text-neutral-900 hover:border-neutral-900",
};

export function ButtonLink({ href, children, variant = "primary", className = "", ...props }) {
  const isExternal = href.startsWith("http");
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors ${buttonStyles[variant]} ${className}`;

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

export function Stats({ items }) {
  return (
    <dl className="grid grid-cols-2 gap-8 border-t border-neutral-200 pt-10 sm:grid-cols-4">
      {items.map(([value, label]) => (
        <div key={label}>
          <dt className="text-sm text-neutral-500">{label}</dt>
          <dd className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Numbered list of items, used for services, values and reasons.
export function NumberedGrid({ items }) {
  return (
    <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <div key={item.title} data-aos="fade-up" className="border-t border-neutral-200 pt-6">
          <span className="text-sm text-neutral-400">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-lg font-medium text-neutral-900">
            {item.title}
          </h3>
          <p className="mt-3 leading-7 text-neutral-500">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
