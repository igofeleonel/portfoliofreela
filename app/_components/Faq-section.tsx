"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_DATA } from "../_constants/faq";

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section className="px-4 py-16" style={{ backgroundColor: "#0F0F0F" }}>
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div
              className="rounded-full p-2"
              style={{ backgroundColor: "#1192FC" }}
            >
              <HelpCircle className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white">
              Perguntas <span style={{ color: "#1192FC" }}>Frequentes</span>
            </h2>
          </div>
          <p className="mx-auto max-w-2xl text-lg text-gray-300">
            Tire suas dúvidas sobre nossos serviços e processo de trabalho
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {FAQ_DATA.map((item) => {
            const isOpen = openItems.includes(item.id);

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-lg"
                style={{
                  backgroundColor: "#0F0F0F",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <h3
                    className="pr-4 text-lg font-semibold transition-colors duration-300"
                    style={{ color: isOpen ? "#05DF72" : "white" }}
                  >
                    {item.title}
                  </h3>
                  <div
                    className="transition-all duration-300"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      color: isOpen ? "#05DF72" : "white",
                    }}
                  >
                    <ChevronDown className="h-5 w-5 flex-shrink-0" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5">
                        <p className="leading-relaxed text-gray-400">
                          {item.content}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
