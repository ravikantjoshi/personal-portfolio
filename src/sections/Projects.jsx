import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "E-Commerce GreenCart",
    description:
      "A fully responsive e-commerce platform featuring product browsing, shopping cart, checkout, and a seller dashboard for managing products and orders. Built with React.js, Context API, JavaScript, and Tailwind CSS for a fast, modern, and responsive user experience.",
    image: "/projects/project1.png",
    tags: ["React.js", "Context API", "JavaScript", "Tailwind CSS"],
    link: "https://green-cart-l8gn.vercel.app/",
    github: "https://github.com/ravikantjoshi/green-cart",
  },
  {
    title: "E-Commerce TechStore",
    description:
      "A fully responsive e-commerce application built with Next.js 16, featuring product listings, product details, shopping cart functionality, and Redux Toolkit for efficient state management. Designed with Tailwind CSS and shadcn/ui for a modern, fast, and responsive user experience.",
    image: "/projects/project2.png",
    tags: ["Next.js 16", "Redux Toolkit", "Tailwind CSS", "shadcn/ui", "TypeScript"],
    link: "https://tech-store-bay.vercel.app/",
    github: "https://github.com/ravikantjoshi/tech-store",
  },
  {
    title: "Crypto Tracker",
    description:
      "Crypto Tracker is a fully responsive cryptocurrency tracking application built with React.js, Recharts, and pure CSS using a CSS Grid-based layout. It displays real-time crypto market data with interactive charts, price trends, and a clean, modern UI optimized for desktop, tablet, and mobile devices.",
    image: "/projects/project3.png",
    tags: ["React.js", "JavaScript", "recharts", "HTML-5", "CSS-3"],
    link: "https://crypto-tracker-henna-pi.vercel.app/",
    github: "https://github.com/ravikantjoshi/crypto-tracker",
  },
  {
    title: "CodeFlow",
    description:
      "CodeFlow is a modern, responsive UI-based web application built with React.js and Tailwind CSS. It features a clean and scalable design using reusable components and a fully responsive layout. This static web application focuses on modern UI/UX, component reusability, and consistent styling across desktop, tablet, and mobile devices",
    image: "/projects/project4.png",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "React-syntax-highlighter"],
    link: "https://code-flow-ui.vercel.app/",
    github: "https://github.com/ravikantjoshi/code-flow-ui",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects{" "}
            <span className="font-serif font-normal text-white">
              I've Built.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A showcase of web applications, dashboards, and frontend solutions I've developed using modern web technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={400}
                  className=" object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                  bg-gradient-to-t from-card via-card/50
                  to-transparent opacity-60"
                />
                
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link} target="_blank"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github} target="_blank"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                    text-muted-foreground group-hover:text-primary
                    group-hover:translate-x-1 
                    group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};