"use client";
import { usePathname } from "next/navigation";
import MaxWidthWrapper from "../wrappers/max-width-wrapper";
import ThemeSwitcher from "../atoms/theme-switcher";
import BurgerMenu from "../molecules/burger-menu";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 bg-background z-20">
      <MaxWidthWrapper>
        <div className="h-20 md:h-28 flex justify-between items-center gap-4 border-b">
          <Link
            href="/"
            aria-label="Sulav Baral — home"
            className="text-4xl averta-bold hover:text-accent-red transition-colors"
          >
            &lt;sb<span className="text-accent-red">.</span>/&gt;
          </Link>
          <div className="flex items-center gap-3 md:gap-4">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex gap-7 mr-2 text-sm"
            >
              {[
                { label: "Work", href: "/work" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/#services" },
                { label: "Contact", href: "/#contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={
                    pathname.startsWith(item.href) ? "page" : undefined
                  }
                  className="hover:text-accent-red aria-[current=page]:text-accent-red transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <ThemeSwitcher />
            <BurgerMenu />
          </div>
        </div>
      </MaxWidthWrapper>
    </header>
  );
}
