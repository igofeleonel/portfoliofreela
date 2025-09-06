import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaTimes } from "react-icons/fa";
import { Card, CardContent } from "@/components/ui/card";

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isOnline, setIsOnline] = useState(false);

  // Função para verificar se está no horário de atendimento
  const checkBusinessHours = () => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Domingo, 1 = Segunda, 2 = Terça, ..., 6 = Sábado
    const hour = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hour + minutes / 60; // hora decimal

    // Online apenas Terça (2), Quinta (4), Sexta (5) e Sábado (6)
    if ([2, 4, 5, 6].includes(dayOfWeek)) {
      // Horário: 13:30 (13.5) até 17:00
      return currentTime >= 13.5 && currentTime < 17;
    }

    // Demais dias: offline
    return false;
  };

  useEffect(() => {
    setIsOnline(checkBusinessHours());

    const interval = setInterval(() => {
      setIsOnline(checkBusinessHours());
    }, 60000); // atualiza a cada minuto

    // Mostrar tooltip imediatamente ao carregar a página
    setShowTooltip(true);

    // Esconder tooltip após 10 segundos
    const hideTimer = setTimeout(() => setShowTooltip(false), 10000);

    return () => {
      clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, []);

  const handleWhatsAppClick = () => {
    const message = isOnline
      ? "Olá! Quero criar um site moderno e profissional para meu negócio. Pode me ajudar?"
      : "Olá! Tenho interesse em criar um site. Aguardo seu retorno.";
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/+5545999214989?text=${encodedMessage}`,
      "_blank",
    );
    setShowTooltip(false);
  };

  const handleCloseTooltip = () => setShowTooltip(false);

  if (!isVisible) return null;

  return (
    <>
      {/* Botão flutuante do WhatsApp */}
      <div className="fixed right-6 bottom-6 z-50">
        <button
          onClick={handleWhatsAppClick}
          className={`whatsapp-btn ${
            isOnline
              ? "bg-[#25D366] hover:bg-[#1ebe5d]"
              : "bg-[#25D366] hover:bg-[#1ebe5d]"
          } animate-pulse-ring relative flex transform items-center justify-center rounded-full p-4 text-white shadow-2xl transition-all duration-300 hover:scale-110`}
          aria-label="Falar no WhatsApp"
        >
          <FaWhatsapp className="h-8 w-8" />
        </button>
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="animate-slide-in fixed right-6 bottom-24 z-40">
          <Card className="max-w-sm border-0 bg-white shadow-2xl">
            <CardContent className="relative p-4">
              <button
                onClick={handleCloseTooltip}
                className="absolute top-2 right-2 text-gray-400 transition-colors hover:text-gray-600"
                aria-label="Fechar"
              >
                <FaTimes className="h-4 w-4" />
              </button>

              <div className="pr-6">
                <div className="mb-3 flex items-center gap-3">
                  <div
                    className={`h-10 w-10 ${isOnline ? "bg-[#25D366]" : "bg-[#25D366]"} flex items-center justify-center rounded-full`}
                  >
                    <FaWhatsapp className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-navy-800 font-semibold">
                      Igor Felipe – Criação de Sites
                    </div>
                    <div className="text-sm text-gray-600">
                      {isOnline
                        ? "Online agora"
                        : "Fora do horário de atendimento"}
                    </div>
                  </div>
                </div>

                {/* Mensagem Marketing */}
                <p className="mb-3 text-sm text-gray-700">
                  {isOnline
                    ? "🚀 Olá! Quer um site moderno e profissional para impulsionar seu negócio? Fale comigo agora e vamos criar algo incrível!"
                    : "💡 Precisa de um site que destaque sua marca? Deixe sua mensagem e responderei assim que possível para começarmos seu projeto!"}
                </p>

                <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                  <div
                    className={`h-2 w-2 ${isOnline ? "bg-[#25D366]" : "bg-[#25D366]"} rounded-full`}
                  ></div>
                  <span>
                    {isOnline
                      ? "Atendimento imediato"
                      : "Horário: Ter, Qui, Sex e Sáb 13:30 às 17h"}
                  </span>
                </div>

                <button
                  onClick={handleWhatsAppClick}
                  className={`w-full ${
                    isOnline
                      ? "bg-[#25D366] hover:bg-[#1ebe5d]"
                      : "bg-[#25D366] hover:bg-[#1ebe5d]"
                  } rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors`}
                >
                  {isOnline ? "Falar agora" : "Deixar mensagem"}
                </button>
              </div>

              {/* Seta do tooltip */}
              <div className="absolute right-8 bottom-0 translate-y-full transform">
                <div className="h-0 w-0 border-t-8 border-r-8 border-l-8 border-t-white border-r-transparent border-l-transparent"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default WhatsAppButton;
