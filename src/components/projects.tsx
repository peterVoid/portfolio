"use client";

import { motion, Variants } from "framer-motion";
import { ExternalLink, Github, Construction } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  status: "completed" | "in-progress";
  links: {
    demo?: string;
    code: string;
  };
};

const projects: Project[] = [
  {
    title: "Brutal Shop",
    description:
      "Full-stack e-commerce platform with complete shopping flow — product browsing, cart, wishlist, and checkout. Features secure authentication with OAuth (Google), Midtrans payment gateway integration for the Indonesian market, cloud-based image storage with Tigris S3, and a comprehensive admin dashboard with real-time sales analytics.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Better Auth", "Neon Postgres"],
    image: "/projects/brutal-shop-preview.png",
    status: "completed",
    links: {
      demo: "https://brutal-shop.vercel.app",
      code: "https://github.com/haikalprasetyaalhakim/normal-ecommerce",
    },
  },
  {
    title: "MahasiswaOS",
    description:
      "Academic management app built from a personal pain point — struggling to track assignments across multiple courses. Helps university students organize subjects by semester, track assignment deadlines with priority levels, and monitor progress through a visual dashboard. Includes a built-in Pomodoro timer for focused study sessions.",
    tags: [
      "Next.js 16",
      "PostgreSQL",
      "Prisma",
      "Tailwind",
      "Better Auth",
      "Framer Motion",
    ],
    image: "/projects/mahasiswa-os-preview.png",
    status: "completed",
    links: {
      demo: "https://mahasiswa-os.vercel.app",
      code: "https://github.com/haikalprasetyaalhakim/mahasiswa-os",
    },
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 15 },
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
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative bg-white dark:bg-zinc-900 border-4 border-black dark:border-white overflow-hidden hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] transition-all duration-300 flex flex-col"
            >
              {/* Preview Image */}
              <div className="relative w-full aspect-video overflow-hidden border-b-4 border-black dark:border-white">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {project.status === "in-progress" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 text-black text-xs font-black uppercase tracking-wider">
                      <Construction size={12} />
                      In Progress
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#00ff9d] text-black text-xs font-black uppercase tracking-wider">
                      ✓ Completed
                    </span>
                  )}
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex-1">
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
                  {project.links.demo && (
                    <Link
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-foreground font-bold hover:text-[#00ff9d] transition-colors uppercase tracking-tight text-sm group/link"
                    >
                      <ExternalLink
                        size={16}
                        className="group-hover/link:-translate-y-1 group-hover/link:translate-x-0.5 transition-transform"
                      />
                      Live Demo
                    </Link>
                  )}

                  <Link
                    href={project.links.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-foreground font-bold hover:text-[#00ff9d] transition-colors uppercase tracking-tight text-sm group/link"
                  >
                    <Github
                      size={16}
                      className="group-hover/link:-translate-y-1 group-hover/link:translate-x-0.5 transition-transform"
                    />
                    Source Code
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
