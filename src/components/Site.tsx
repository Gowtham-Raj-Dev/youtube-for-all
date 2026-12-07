import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, AudioLines, Box, Clapperboard, Download, Film, Gamepad2, Gauge, Globe, Images, Link2, Menu, RefreshCw, Scissors, Smartphone, Sparkles, User, X } from "lucide-react";
import { useAuth } from "../lib/auth";
import { HeartButton } from "./HeartButton";
import { ContactLinks } from "./ContactLinks";
import { Logo, ThemeToggle } from "./Layout";
import { Button, cx } from "./ui";

export const CODELOVE = "https://codelove.in";

/** Every other site in the CodeLove network, main site first. */
export const PLATFORMS = [
  { name: "CodeLove", text: "Free tools, games & guides — the main site", href: CODELOVE, icon: Globe },
  { name: "Gowtham Portfolio", text: "Gowtham — developer & 3D portfolio", href: "https://gowtham.codelove.in", icon: User },
  { name: "Free 3D Models", text: "Free 3D models to download", href: "https://models.codelove.in", icon: Box },
  { name: "Free 3D Games", text: "Free 3D games in your browser", href: "https://games.codelove.in", icon: Gamepad2 },
  { name: "Insta Downloader", text: "Save Instagram Reels, videos & photos", href: "https://downloader.codelove.in", icon: Download },
  { name: "Link in Bio", text: "One link for all your profiles", href: "https://linkinbio.codelove.in", icon: Link2 },
  { name: "Video to GIF", text: "Turn any clip into a GIF", href: "https://videotogif.codelove.in", icon: Film },
  { name: "Video to Images", text: "Extract frames from videos", href: "https://videotoimages.codelove.in", icon: Images },
  { name: "Video Cut", text: "Cut & split videos into Shorts in-browser", href: "https://videocut.codelove.in", icon: Scissors },
  { name: "Free AI Video Maker", text: "Script to talking cartoon video, with lip sync", href: "https://videomaker.codelove.in", icon: Clapperboard },
  { name: "Free Java Games", text: "Old Java phone games, free in your browser", href: "https://javaplay.codelove.in", icon: Smartphone },
  { name: "VOLTARC Arcade", text: "3,000+ instant HTML5 & 3D browser games", href: "https://voltarc.codelove.in", icon: Gamepad2 },
  { name: "Satisfying Video Maker", text: "Physics simulations & ASMR video studio", href: "https://satisfying-video-maker.codelove.in", icon: Sparkles },
  { name: "Toolkit – Free Online Tools", text: "Free online file, image & developer tools", href: "https://toolkit.codelove.in", icon: RefreshCw },
  { name: "Webly – Website Tools", text: "Free website tools: analytics, SEO audit & site checks", href: "https://webly.codelove.in", icon: Gauge },
  { name: "Minisites – Small Website", text: "Free small website builder", href: "https://minisites.codelove.in", icon: Globe },
  { name: "Noise Remover", text: "Free AI noise remover & audio tools", href: "https://noiseremover.codelove.in", icon: AudioLines },
  { name: "Audio to Text", text: "Free audio & video to text with timestamps: Tamil, Tanglish, English", href: "https://audiototext.codelove.in", icon: AudioLines },
  { name: "Audio Translator", text: "Free Tamil audio & video to English text, subtitles and voice", href: "https://audiotranslator.codelove.in", icon: AudioLines },
];

export function CodeLoveLogo({ className }: { className?: string }) {
  return (
    <a href={CODELOVE} target="_blank" rel="noreferrer" className={cx("inline-block", className)} aria-label="CodeLove — codelove.in">
      <img src="brand/codelove-footer-on-dark.png" alt="codelove.in" width={140} height={28} className="only-dark h-full w-auto" />
      <img src="brand/codelove-footer-on-light.png" alt="codelove.in" width={140} height={28} className="only-light h-full w-auto" />
    </a>
  );
}

/** The standard CodeLove credit line, shared by every CodeLove site's footer. */
export function MadeBy({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex flex-wrap items-center justify-center gap-1.5", className)}>
      Built with <HeartButton /> by{" "}
      <a href="https://gowtham.codelove.in" target="_blank" rel="noopener noreferrer" className="font-medium text-fg transition hover:text-accent">
        Gowtham
      </a>
      <span className="hidden text-muted/50 sm:inline">•</span>
      <a href={CODELOVE} target="_blank" rel="noopener noreferrer" className="font-medium text-fg transition hover:text-accent">
        CodeLove
      </a>
      <span className="text-muted/50">•</span>
      <ContactLinks className="text-fg" />
    </span>
  );
}

const NAV = [
  ["Features", "/#features"],
  ["How it works", "/#how"],
  ["Autopilot", "/#autopilot"],
  ["FAQ", "/#faq"],
  ["Channels", "/channels"],
  ["Community", "/community"],
];

/** Fixed, glassy top bar for the public pages. Pages add `pt-16` (its height) themselves. */
export function SiteHeader() {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cx("glass fixed inset-x-0 top-0 z-50 border-b border-line transition-shadow duration-300", (scrolled || open) && "shadow-lg shadow-black/5")}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-line bg-card p-1 md:flex">
          {NAV.map(([label, href]) => (
            <Link key={href} to={href} className="rounded-full px-4 py-1.5 text-sm text-muted transition hover:bg-card-hover hover:text-fg">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <Link to="/dashboard"><Button variant="primary" size="sm">Dashboard</Button></Link>
          ) : (
            <>
              <Link to="/login" className="hidden sm:block"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link to="/login"><Button variant="primary" size="sm">Start free</Button></Link>
            </>
          )}
          <button onClick={() => setOpen(!open)} className="grid size-9 place-items-center rounded-xl text-muted md:hidden" aria-label="Menu">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line px-4 py-2 md:hidden">
          {NAV.map(([label, href]) => (
            <Link key={href} to={href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-sm text-muted hover:text-fg">
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg-soft/60">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Free YouTube automation for every creator. Bulk upload, schedule and let Autopilot post on time — from your own Google account.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-faint uppercase">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/#features" className="text-muted hover:text-fg">Features</Link></li>
              <li><Link to="/#autopilot" className="text-muted hover:text-fg">Autopilot</Link></li>
              <li><Link to="/#faq" className="text-muted hover:text-fg">FAQ</Link></li>
              <li><Link to="/channels" className="text-muted hover:text-fg">Creator channels</Link></li>
              <li><Link to="/login" className="text-muted hover:text-fg">Sign in</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-faint uppercase">Legal & help</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about" className="text-muted hover:text-fg">About</Link></li>
              <li><Link to="/privacy" className="text-muted hover:text-fg">Privacy</Link></li>
              <li><Link to="/terms" className="text-muted hover:text-fg">Terms</Link></li>
              <li><Link to="/community" className="text-muted hover:text-fg">Community</Link></li>
              <li><Link to="/contact" className="text-muted hover:text-fg">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-xs font-semibold tracking-wider text-faint uppercase">CodeLove network</h3>
          {/* Flex, not grid, so a short last row sits centered. */}
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {PLATFORMS.map(({ name, text, href, icon: Icon }) => (
              <li key={name} className="w-full sm:w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-2.25rem)/4)]">
                <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-line bg-card p-3 transition hover:-translate-y-0.5 hover:border-accent/40">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="size-4.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{name}</span>
                    <span className="block truncate text-xs text-muted">{text}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-faint transition group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-faint">
            <span>© {year} UTubeFlow</span>
            <span>·</span>
            <MadeBy />
            <span className="hidden sm:inline">· Not affiliated with YouTube or Google</span>
          </span>
          <span className="flex flex-col items-center gap-1.5 text-xs text-faint sm:items-end">
            <span className="flex items-center gap-2.5">
              A product of <CodeLoveLogo className="h-7" />
            </span>
            {/* What CodeLove is, in one line — same text on every CodeLove site. */}
            <span className="max-w-xs text-center sm:text-right">
              Free web tools, apps and games for creators, students and developers.
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
