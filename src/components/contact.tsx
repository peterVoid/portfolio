"use client";

import { motion, Variants } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50 },
  },
};

export function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "haikalprasetya.alhakim12@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-32 px-4 min-h-[80vh] flex items-center transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-black dark:text-white mb-6 tracking-tight"
          >
            LET&apos;S{" "}
            <span className="text-black bg-[#00ff9d] px-2 transform -rotate-2 inline-block">
              CONNECT
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 dark:text-zinc-400 text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Have a project in mind or just want to say hi? I&apos;m always open
            to discussing new ideas and opportunities.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-12"
        >
          <motion.div
            variants={item}
            className="bg-white dark:bg-[#0d1514] border-[3px] border-black dark:border-zinc-700 p-8 md:p-12 relative group hover:border-[#00ff9d] transition-colors duration-300 shadow-[8px_8px_0px_#000] dark:shadow-none hover:shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-zinc-100 dark:bg-[#1a2c2a] flex items-center justify-center border border-black dark:border-[#00ff9d]/20 rounded-none transform rotate-3 group-hover:rotate-0 transition-transform duration-300">
                  <Mail size={32} className="text-black dark:text-[#00ff9d]" />
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-zinc-500 font-bold uppercase tracking-wider text-sm mb-1">
                    Drop me a line
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="text-2xl md:text-3xl lg:text-4xl font-black text-black dark:text-white hover:text-[#00ff9d] transition-colors tracking-tight"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-6 py-3 bg-zinc-100 dark:bg-[#1a2c2a] text-black dark:text-white font-bold border border-black dark:border-zinc-700 hover:border-[#00ff9d] hover:bg-[#00ff9d] hover:text-black transition-all active:scale-95 shadow-[4px_4px_0px_#000] dark:shadow-none"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                  {copied ? "COPIED!" : "COPY"}
                </button>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 px-6 py-3 bg-[#00ff9d] text-black font-bold border border-black hover:bg-white hover:border-black transition-all active:scale-95 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                >
                  Write Message
                </a>
              </div>
            </div>

            <div className="absolute top-0 right-0 w-6 h-6 border-t-[3px] border-r-[3px] border-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-[3px] border-l-[3px] border-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
