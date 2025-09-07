// app/_components/Header.tsx
"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, MessageCircle } from "lucide-react";
import Link from "next/link";
import React from "react";

const navigationItems = [
  { name: "Início", href: "#home" },
  { name: "Meus Serviços", href: "#servicos" },
  { name: "Portfólio", href: "#portfolio" },
  { name: "Sobre Nós", href: "#sobre" },
  { name: "FAQ", href: "#faq" },
];

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [hideHeader, setHideHeader] = React.useState(false);
  const lastScrollY = React.useRef(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHideHeader(
        currentScrollY > lastScrollY.current && currentScrollY > 50,
      );
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Rolagem suave com offset do header
  const handleNavigation = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const yOffset = -64; // altura do header sticky
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setIsOpen(false); // Fecha menu mobile
  };

  return (
    <header
      className={`bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-gray-600 backdrop-blur transition-transform duration-300 ${
        hideHeader ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo sempre visível */}
        <div className="flex items-center gap-2">
          <Link
            href="#home"
            onClick={() => handleNavigation("#home")}
            className="flex items-center gap-2"
          >
            <img src="/tl.svg" alt="logo" className="h-10 w-auto" />
            <span className="text-base font-bold text-white sm:text-lg lg:text-xl">
              Tech Leonel Technology
            </span>
          </Link>
        </div>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex md:items-center md:gap-6">
          {navigationItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavigation(item.href)}
              className="group relative text-sm font-medium text-white transition-colors hover:text-gray-300"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Ações e Menu Mobile */}
        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden border-0 bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transition-all duration-300 hover:from-green-600 hover:to-green-700 hover:shadow-xl sm:inline-flex"
          >
            <Link
              href="https://wa.me/5545999214989"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="font-semibold">Dúvidas? Fale Conosco!</span>
            </Link>
          </Button>

          {/* Menu Mobile */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5 text-white" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[85vw] max-w-sm bg-black text-white"
            >
              <SheetHeader>
                <SheetTitle className="text-left text-lg text-white">
                  Tech Leonel Technology
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex flex-col space-y-4">
                {navigationItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.href)}
                    className="rounded-md px-3 py-2 text-left text-sm font-medium md:hover:bg-gray-800"
                  >
                    {item.name}
                  </button>
                ))}

                <div className="border-t border-gray-600 px-4 pt-4">
                  <Button
                    asChild
                    className="w-full border-0 bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transition-all duration-200 hover:from-green-600 hover:to-green-700 hover:shadow-xl"
                  >
                    <Link
                      href="https://wa.me/5545999214989"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                      onClick={() => setIsOpen(false)}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Meu WhatsApp</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
