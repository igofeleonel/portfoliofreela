/* eslint-disable import/order */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Menu, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
} from "@/components/ui/sheet";

const links = [
  { id: "home", label: "Início" },
  { id: "servicos", label: "Meus Serviços" },
  { id: "portfolio", label: "Portfólio" },
  { id: "aboutus", label: "Sobre Nós" },
  { id: "faq", label: "FAQ" },
  { id: "contato", label: "Entre em Contato" },
];

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setHidden(current > lastScroll && current > 80);
      setLastScroll(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const handleNav = useCallback((e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 flex h-16 w-full items-center bg-[#0F0F0F]/90 px-6 text-white backdrop-blur transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => handleNav(e as any, "home")}
          className="flex items-center gap-2"
        >
          <Image
            src="/tl.svg"
            alt="Logo Tech Leonel Technology"
            width={40}
            height={40}
            priority
          />
          <span className="text-lg font-bold">Tech Leonel Technology</span>
        </button>
      </div>

      {/* Desktop Links */}
      <nav className="hidden flex-1 justify-center gap-8 lg:flex">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => handleNav(e, link.id)}
            className="transition hover:text-gray-300"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* WhatsApp Desktop */}
      <div className="hidden items-center lg:flex">
        <Button
          asChild
          className="h-9 border-0 bg-gradient-to-r from-green-500 to-green-600 px-3 text-sm text-white shadow-lg hover:from-green-600 hover:to-green-700"
        >
          <a
            href="https://wa.me/5545999214989"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Entrar em contato pelo WhatsApp"
            className="flex items-center gap-1.5"
          >
            <MessageCircle className="h-4 w-4" />
            Meu WhatsApp
          </a>
        </Button>
      </div>

      {/* Mobile Menu */}
      <div className="ml-auto flex items-center lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              type="button"
              aria-label="Abrir menu"
            >
              <Menu className="h-6 w-6 text-white" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-[#0F0F0F] text-white">
            <nav className="mt-10 flex flex-col gap-6 pl-4">
              {links.map((link) => (
                <SheetClose asChild key={link.id}>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, link.id)}
                    className="text-left text-lg transition hover:text-gray-300"
                  >
                    {link.label}
                  </button>
                </SheetClose>
              ))}
              <div className="mt-6 flex justify-center border-t border-gray-700 pt-6">
                <Button
                  asChild
                  className="h-9 w-[90%] border-0 bg-gradient-to-r from-green-500 to-green-600 px-4 text-sm text-white shadow-lg hover:from-green-600 hover:to-green-700"
                >
                  <a
                    href="https://wa.me/5545999214989"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp contato"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Meu WhatsApp
                  </a>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
