import { Link, NavLink } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Leaf, ScanLine, Github, Twitter } from "lucide-react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "@/components/LanguageToggle";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b bg-background/70">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md shadow-neon">
              <Leaf className="h-4 w-4 text-primary" />
            </span>
            <span className="text-lg tracking-tight">AyurTrace</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/#hyperledger">Hyperledger</NavItem>
            <NavItem to="/dashboard">Dashboard</NavItem>
            <NavItem to="/#tracking">Blockchain Tracking</NavItem>
            <NavItem to="/#contracts">Smart Contracts</NavItem>
            <NavItem to="/#nodes">Network Nodes</NavItem>
            <NavItem to="/#fhir">FHIR Compliance</NavItem>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/#verify"
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-primary-foreground shadow-neon transition hover:opacity-90"
            >
              <ScanLine className="h-4 w-4" />
              Scan QR
            </Link>
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-24 border-t">
        <div className="container py-10 grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-semibold">
              <Leaf className="h-4 w-4 text-primary" />
              <span>AyurChain</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-sm">
              Authenticity. Transparency. Ayurveda on Blockchain.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
              <FooterLink to="/#verify">Blockchain Verification</FooterLink>
              <FooterLink to="/dashboard">Dashboard</FooterLink>
              <FooterLink to="/api-docs">API Docs</FooterLink>
            </div>
            <div className="space-y-2">
              <a href="#" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href="#" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <Twitter className="h-4 w-4" /> Twitter
              </a>
            </div>
          </div>
          <div className="text-sm text-muted-foreground md:text-right">
            <p>© {new Date().getFullYear()} AyurChain Labs</p>
            <p>Light 🌞 / Dark 🌑 supported</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "text-muted-foreground hover:text-foreground transition",
          isActive && "text-foreground",
        )
      }
    >
      {children}
    </NavLink>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "block text-muted-foreground hover:text-foreground transition",
          isActive && "text-foreground",
        )
      }
    >
      {children}
    </NavLink>
  );
}
