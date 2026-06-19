"use client";

import { Github, Linkedin } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-32 pb-12 px-4"
    >
      <div className="relative w-full max-w-[800px]">
        <div className="relative z-10 bg-white dark:bg-[#0d1514] border-[3px] border-black dark:border-black p-12 md:p-16 shadow-[8px_8px_0px_#000] dark:shadow-none">
          <div className="absolute -top-[15px] -right-[15px] w-[30px] h-[30px] bg-[#00ff9d] z-20 border-[3px] border-black" />

          <div className="absolute -bottom-[15px] -left-[15px] w-[30px] h-[30px] border-[3px] border-black dark:border-[#3f3f46] bg-white dark:bg-[#0d1514] z-20" />

          <div className="space-y-6">
            <h2 className="text-[#00ff9d] dark:text-[#00ff9d] font-bold text-xl tracking-tight bg-black inline-block px-2 transform -rotate-1">
              Hello, I&apos;m
            </h2>

            <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter text-black dark:text-white leading-[0.9]">
              Haikal <br /> Prasetya
            </h1>

            <h3 className="text-2xl md:text-3xl font-bold text-zinc-600 dark:text-[#94a3b8] tracking-tight">
              Software Engineering Student
            </h3>

            <div className="flex flex-wrap gap-4 pt-8">
              <Link
                href="https://github.com/haikalprasetyaalhakim"
                target="_blank"
                className="flex items-center gap-3 bg-[#00ff9d] text-black px-8 py-3 font-bold text-lg shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all border border-black"
              >
                <Github size={22} className="stroke-[2.5px]" />
                GitHub
              </Link>

              <Link
                href="https://www.linkedin.com/in/haikal-alhakim-b02626287"
                target="_blank"
                className="flex items-center gap-3 bg-black dark:bg-[#18181b] text-white px-8 py-3 font-bold text-lg shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all border border-black dark:border-[#27272a]"
              >
                <Linkedin size={22} className="stroke-[2.5px]" />
                LinkedIn
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-full h-full bg-black translate-x-3 translate-y-3 -z-10" />
      </div>
    </section>
  );
}
