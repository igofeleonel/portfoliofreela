"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_DATA } from "../_constants/faq";

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: "#0F0F0F" }}
    >
      <div className="mx-auto w-full max-w-4xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div
              className="rounded-full p-2 sm:p-3"
              style={{ backgroundColor: "#1192FC" }}
            >
              <HelpCircle className="h-6 w-6 text-white sm:h-8 sm:w-8" />
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Perguntas <span style={{ color: "#1192FC" }}>Frequentes</span>
            </h2>
          </div>
          <p className="mx-auto max-w-xl text-base text-gray-300 sm:max-w-2xl sm:text-lg">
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
                className="overflow-hidden rounded-lg border border-white/10"
                style={{ backgroundColor: "#0F0F0F" }}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-4 text-left sm:px-6 sm:py-5"
                >
                  <h3
                    className="pr-4 text-base font-semibold transition-colors duration-300 sm:text-lg"
                    style={{ color: isOpen ? "#05DF72" : "white" }}
                  >
                    {item.title}
                  </h3>
                  <motion.div
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      color: isOpen ? "#05DF72" : "white",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-5 w-5 flex-shrink-0 sm:h-6 sm:w-6" />
                  </motion.div>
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
                      <div className="px-4 pb-4 sm:px-6 sm:pb-5">
                        <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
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
