"use client";

import { motion, Variants } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Brutal Shop",
    description:
      "Brutal Shop is a modern, feature-rich e-commerce platform developed as a portfolio project to showcase full-stack development skills.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Better Auth", "Neon Postgres"],
    links: {
      demo: "https://brutal-shop.vercel.app",
      code: "https://github.com/peterVoid/normal-ecommerce",
    },
  },
];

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
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50 },
  },
};

export function Projects() {
  return (
    <section
      id="projects"
      className="py-32 px-4 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-foreground mb-6 flex items-center gap-4 tracking-tight">
            <span className="text-[#00ff9d] bg-black px-2 transform -rotate-2 inline-block">
              //
            </span>{" "}
            Projects
          </h2>
          <p className="text-xl text-muted-foreground/80 font-medium max-w-2xl leading-relaxed">
            A collection of learning based projects.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative bg-white dark:bg-zinc-900 border-4 border-black dark:border-white p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-3xl font-black text-foreground group-hover:text-[#00ff9d] transition-colors mb-4 tracking-tight">
                  {project.title}
                </h3>

                <p className="text-muted-foreground font-medium mb-8 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-black/5 dark:bg-white/10 text-xs font-bold uppercase tracking-wider text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 pt-6 border-t-4 border-black/10 dark:border-white/10 group-hover:border-[#00ff9d] transition-colors">
                <Link
                  href={project.links.demo}
                  className="flex items-center gap-2 text-foreground font-bold hover:text-[#00ff9d] transition-colors uppercase tracking-tight text-sm group/link"
                >
                  <ExternalLink
                    size={16}
                    className="group-hover/link:-translate-y-1 group-hover/link:translate-x-0.5 transition-transform"
                  />
                  Live Demo
                </Link>

                <Link
                  href={project.links.code}
                  className="flex items-center gap-2 text-foreground font-bold hover:text-[#00ff9d] transition-colors uppercase tracking-tight text-sm group/link"
                >
                  <Github
                    size={16}
                    className="group-hover/link:-translate-y-1 group-hover/link:translate-x-0.5 transition-transform"
                  />
                  Source Code
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
