"use client";

import { motion, Variants } from "framer-motion";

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

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Prisma",
  "Drizzle ORM",
  "MySQL",
  "Express.js",
  "Better Auth",
];

export function About() {
  return (
    <section id="about" className="py-32 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-foreground mb-6 flex items-center gap-4 tracking-tight">
            <span className="text-[#00ff9d] bg-black px-2 transform -rotate-1 inline-block">
              //
            </span>{" "}
            About Me
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <motion.div
            variants={item}
            className="p-8 md:p-10 bg-white dark:bg-[#0d1514] border-[3px] border-black dark:border-zinc-800 hover:border-[#00ff9d] transition-colors duration-300 md:row-span-2 flex flex-col group shadow-[8px_8px_0px_#000] dark:shadow-none hover:shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] h-fit"
          >
            <h3 className="text-2xl font-black text-foreground mb-6 group-hover:text-[#00ff9d] transition-colors">
              Who I Am
            </h3>
            <div className="space-y-6 text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed text-lg">
              <p>
                Hi, I'm Haikal — a 5th year Software Engineering student who
                loves building web applications with modern technologies.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="p-8 md:p-10 bg-white dark:bg-[#0d1514] border-[3px] border-black dark:border-zinc-800 hover:border-[#00ff9d] transition-colors duration-300 group shadow-[8px_8px_0px_#000] dark:shadow-none hover:shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            <h3 className="text-2xl font-black text-foreground mb-6 flex items-center gap-3 group-hover:text-[#00ff9d] transition-colors">
              <span className="w-3 h-3 bg-[#00ff9d] inline-block border border-black" />{" "}
              Experience
            </h3>

            <div className="flex items-center justify-center h-[200px] border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-lg group-hover:border-[#00ff9d]/30 transition-colors">
              <p className="text-zinc-500 font-mono text-sm">
                Waiting for new adventures...
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="p-8 md:p-10 bg-white dark:bg-[#0d1514] border-[3px] border-black dark:border-zinc-800 hover:border-[#00ff9d] transition-colors duration-300 md:col-span-2 group shadow-[8px_8px_0px_#000] dark:shadow-none hover:shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            <h3 className="text-2xl font-black text-foreground mb-8 flex items-center gap-3 group-hover:text-[#00ff9d] transition-colors">
              <span className="w-3 h-3 bg-[#00ff9d] inline-block border border-black" />{" "}
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-zinc-100 dark:bg-[#1a2c2a] text-zinc-700 dark:text-zinc-300 font-bold border border-black dark:border-zinc-700 hover:border-[#00ff9d] hover:text-[#00ff9d] transition-all duration-300 select-none cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
