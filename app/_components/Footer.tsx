/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#000000] px-6 py-16 text-white">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col flex-wrap justify-between gap-8 md:flex-row">
        {/* Company Info */}
        <div className="min-w-[200px] flex-1 space-y-4">
          <h3 className="text-xl font-semibold">Tech Leonel Technology</h3>
          <p className="text-sm leading-relaxed text-gray-300">
            Transformando ideias em soluções digitais de alto desempenho.
          </p>
        </div>

        {/* Contact */}
        <div className="min-w-[200px] flex-1 space-y-4">
          <h4 className="text-lg font-medium">Contato</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Mail className="h-4 w-4" />
              <span>igorfeleonel@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Phone className="h-4 w-4" />
              <span>+55 (45) 99921-4989</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <MapPin className="h-4 w-4" />
              <span>Cascavel, Paraná, Brasil</span>
            </div>
          </div>
        </div>

        {/* Institutional */}
        <div className="min-w-[200px] flex-1 space-y-4">
          <h4 className="text-lg font-medium">Institucional</h4>
          <nav className="space-y-2">
            <a
              href="#home"
              className="block text-sm text-gray-300 hover:text-white"
            >
              Home
            </a>
            <a
              href="#aboutus"
              className="block text-sm text-gray-300 hover:text-white"
            >
              Sobre Nós
            </a>
            <a
              href="#"
              className="block text-sm text-gray-300 hover:text-white"
            >
              Serviços
            </a>
            <a
              href="#"
              className="block text-sm text-gray-300 hover:text-white"
            >
              Portfólio
            </a>
            <a
              href="#"
              className="block text-sm text-gray-300 hover:text-white"
            ></a>
          </nav>
        </div>

        {/* Legal Terms */}
        <div className="min-w-[200px] flex-1 space-y-4">
          <h4 className="text-lg font-medium">Termos Legais</h4>
          <nav className="space-y-2">
            <a
              href="#"
              className="block text-sm text-gray-300 hover:text-white"
            >
              Política de Privacidade
            </a>
            <a
              href="#"
              className="block text-sm text-gray-300 hover:text-white"
            >
              Termos de Uso
            </a>
          </nav>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 border-t border-gray-800 pt-6">
        <p className="text-center text-sm text-gray-400">
          © 2025 Tech Leonel Technology ❤️. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
