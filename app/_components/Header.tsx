"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, MessageCircle } from "lucide-react";
import Link from "next/link";
import React from "react";

const navigationItems = [
  { name: "Início", href: "/home" },
  { name: "Sobre mim", href: "/sobre" },
  { name: "Serviços", href: "/servicos" },
  { name: "Portfólio", href: "/portfolio" },
  { name: "Contato", href: "/contato" },
  { name: "FAQ", href: "/faq" },
];

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [hideHeader, setHideHeader] = React.useState(false);
  const lastScrollY = React.useRef(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setHideHeader(true); // Rolando para baixo
      } else {
        setHideHeader(false); // Rolando para cima
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full backdrop-blur transition-transform duration-300 ${
        hideHeader ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2 py-1">
          <Link href="/" className="flex items-center space-x-2">
            <span className="from-primary to-primary/70 bg-gradient-to-r bg-clip-text text-xl font-bold text-transparent">
              <img src="/logo.svg" alt="Minha logo" className="h-auto w-12" />
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-6 md:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative text-sm font-medium transition-colors hover:text-white"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* WhatsApp Button + Mobile Menu */}
        <div className="flex items-center space-x-4">
          <Button
            asChild
            className="hidden border-0 bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transition-all duration-300 hover:from-green-600 hover:to-green-700 hover:shadow-xl sm:inline-flex"
          >
            <Link
              href="https://wa.me/5545999214989"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="font-semibold">Dúvidas? Fale Conosco!</span>
            </Link>
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="text-left">
                  Tech Leonel Technology
                </SheetTitle>
                <SheetDescription className="text-left">
                  Navegue pelo nosso site
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 flex flex-col space-y-4">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="border-t px-4 pt-4">
                  <Button
                    asChild
                    className="w-full border-0 bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transition-all duration-200 hover:from-green-600 hover:to-green-700 hover:shadow-xl"
                  >
                    <Link
                      href="https://wa.me/5545999214989"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2"
                      onClick={() => setIsOpen(false)}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Nosso WhatsApp</span>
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
