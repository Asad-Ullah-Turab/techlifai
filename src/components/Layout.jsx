import { NavLink, Link, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_URL } from "../data.js";
import { useTheme } from "../lib/theme.js";
import {
  getLenis,
  scrollToTarget,
  useSmoothScroll,
} from "../lib/smoothScroll.js";
import { Button } from "./Site.jsx";
import PageTransition from "./PageTransition.jsx";
import { IconArrow, IconChat } from "../icons.jsx";

const LINKS = [
  { label: "Work", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "About", to: "/about" },
  { label: "Reviews", to: "/reviews" },
  { label: "Blog", to: "/blog" },
];

function ScrollManager() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const target = document.getElementById(hash.slice(1));
        if (target) scrollToTarget(target);
      }, 120);
      return () => clearTimeout(timer);
    }
    scrollToTarget(0, { immediate: true });
  }, [hash]);
  return null;
}

export function Logo({ className = "" }) {
  return (
    <Link
      to="/"
      aria-label="Techlifai home"
      title="Techlifai home"
      className={`flex items-center ${className}`}
      style={{ isolation: "isolate", backgroundColor: "var(--c-paper)" }}
    >
      <span className="site-logo site-logo--light" aria-hidden="true" />
      <span className="site-logo site-logo--dark" aria-hidden="true" />
    </Link>
  );
}

function ThemeToggle() {
  const [theme, toggle] = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
    >
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M12 3.5a8.5 8.5 0 0 1 0 17z"
          fill="currentColor"
          style={{
            transformOrigin: "12px 12px",
            transform: theme === "dark" ? "rotate(0)" : "rotate(180deg)",
            transition: "transform .6s cubic-bezier(.16,1,.3,1)",
          }}
        />
      </svg>
    </button>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuRef = useRef(null);
  const menuContentRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    let lenis;
    let frame;
    const timer = setTimeout(() => {
      if (!menuRef.current) return;
      lenis = new Lenis({
        wrapper: menuRef.current,
        content: menuContentRef.current,
        lerp: 0.09,
        syncTouch: false,
      });
      const raf = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }, 0);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    addEventListener("scroll", fn, { passive: true });
    return () => removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-[45] transition-all duration-500 ${
        scrolled || open
          ? "border-b border-line bg-paper/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-site flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
        <Logo className="relative z-50 text-ink" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              title={link.label}
              className={({ isActive }) =>
                `px-3.5 py-2 text-[0.88rem] transition-colors duration-300 ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <span className={`link-u ${isActive ? "link-u-active" : ""}`}>
                  {link.label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="relative z-50 flex items-center gap-2.5">
          <ThemeToggle />
          <Button
            to="/contact"
            title="Start a project with Techlifai"
            className="!px-5 !py-2.5 !text-[0.85rem]"
            wrapperClassName="max-sm:hidden"
          >
            Start a project
          </Button>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="relative block h-3 w-[18px]">
              <span
                className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

    </header>
      <AnimatePresence>
        {open && (
          <m.nav
            aria-label="Mobile"
            data-lenis-prevent
            ref={menuRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper lg:hidden"
          >
            <div
              ref={menuContentRef}
              className="flex min-h-full flex-col justify-between px-6 pt-28 pb-8"
            >
            <ul className="m-0 list-none p-0">
              {[...LINKS, { label: "Contact", to: "/contact" }].map(
                (link, i) => (
                  <m.li
                    key={link.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + i * 0.05,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border-b border-line"
                  >
                    <Link
                      to={link.to}
                      title={link.label}
                      className="flex items-baseline justify-between py-4 text-[2.1rem] font-medium tracking-[-0.04em] text-ink"
                    >
                      {link.label}
                      <span className="mono-label text-muted">
                        0{i + 1}
                      </span>
                    </Link>
                  </m.li>
                ),
              )}
            </ul>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              title="Email Techlifai"
              className="mt-10 font-mono text-[0.85rem] text-muted"
            >
              {CONTACT_EMAIL}
            </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Berlin",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="mono-label inline-flex items-center gap-2 text-muted">
      <i className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
      Germany {time}
    </span>
  );
}

const FOOTER_LINKS = [
  ["Work", "/projects"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export function Footer() {
  return (
    <footer className="border-t border-line pt-20 md:pt-28">
      <div className="container-site">
        <span className="eyebrow">Next project</span>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          title="Email Techlifai"
          className="group block w-fit max-w-full text-[clamp(1.7rem,6.4vw,5.6rem)] leading-[1.05] font-medium tracking-[-0.045em] break-all md:break-normal"
        >
          <span className="link-u">{CONTACT_EMAIL}</span>
          <IconArrow
            className="ml-3 inline-block h-[0.6em] w-[0.6em] text-mint transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>

        <div className="mt-20 flex flex-col gap-8 border-t border-line py-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
            {FOOTER_LINKS.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                title={label}
                className="text-[0.92rem] text-muted transition-colors duration-300 hover:text-ink"
              >
                <span className="link-u">{label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {["LinkedIn", "Instagram", "X"].map((name) => (
              <a
                key={name}
                href={SOCIAL_LINKS[name]}
                target="_blank"
                rel="noreferrer"
                title={`Techlifai on ${name}`}
                className="text-[0.92rem] text-muted transition-colors duration-300 hover:text-ink"
              >
                <span className="link-u">{name}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-line py-6 text-[0.78rem] text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Techlifai</span>
          <LocalTime />
        </div>
      </div>
    </footer>
  );
}

function ChatButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Techlifai on WhatsApp"
      title="Chat with Techlifai on WhatsApp"
      className="fixed right-5 bottom-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-mint text-on-accent shadow-dropdown transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <IconChat width="22" height="22" />
    </a>
  );
}

export function Layout({ children }) {
  const location = useLocation();
  const { pathname } = location;
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });
  useSmoothScroll();
  return (
    <>
      <a
        href="#main"
        title="Skip to main content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <m.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-mint"
        style={{ scaleX: progress }}
      />
      <Header />
      <ChatButton />
      <AnimatePresence mode="wait" initial>
        <m.div key={pathname}>
          <ScrollManager />
          {!reduce && <PageTransition pathname={pathname} />}
          <main id="main">{children(location)}</main>
          <Footer />
        </m.div>
      </AnimatePresence>
    </>
  );
}
