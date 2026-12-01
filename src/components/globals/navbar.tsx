"use client";
import { usePathname } from "next/navigation";
import MaxWidthWrapper from "../wrappers/max-width-wrapper";
import ThemeSwitcher from "../atoms/theme-switcher";
import LanguageSwitcher from "../atoms/language-switcher";
import BurgerMenu from "../molecules/burger-menu";
import Link from "next/link";
import { useLocale } from "@/provider/LocaleProvider";

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLocale();
  const navLinks = [
    { label: t.nav.work, href: "/work" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.contact, href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 bg-background z-20">
      <MaxWidthWrapper>
        <div className="h-20 md:h-28 flex justify-between items-center gap-3 md:gap-4 border-b">
          <Link
            href="/"
            aria-label={t.nav.brandAria}
            className="shrink-0 text-3xl averta-bold transition-colors hover:text-accent-red sm:text-4xl"
          >
            &lt;sb<span className="text-accent-red">.</span>/&gt;
          </Link>
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <nav
              aria-label={t.nav.primaryAria}
              className="hidden md:flex gap-7 mr-2 text-sm"
            >
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    pathname.startsWith(item.href) ? "page" : undefined
                  }
                  className="whitespace-nowrap hover:text-accent-red aria-[current=page]:text-accent-red transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <LanguageSwitcher />
            <ThemeSwitcher />
            <BurgerMenu />
          </div>
        </div>
      </MaxWidthWrapper>
    </header>
  );
}
