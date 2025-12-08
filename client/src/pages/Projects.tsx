import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import generatedImage from '@assets/generated_images/dark_rave_abstract_texture.png';

const projects = [
  {
    title: "Neon Nexus",
    description: "A cyberpunk-inspired social platform connecting digital artists.",
    tags: ["Next.js", "Three.js", "Socket.io"],
    image: generatedImage,
    link: "#",
    github: "#"
  },
  {
    title: "Glitch Commerce",
    description: "E-commerce template with brutalist design and fluid animations.",
    tags: ["React", "Tailwind", "Framer Motion"],
    image: generatedImage,
    link: "#",
    github: "#"
  },
  {
    title: "Synthwave Audio",
    description: "Web-based audio visualizer and synthesizer interface.",
    tags: ["Web Audio API", "Canvas", "React"],
    image: generatedImage,
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  return (
    <div className="space-y-12 pb-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
          SELECTED <span className="text-neon-cyan">WORKS</span>
        </h2>
        <p className="font-mono text-gray-400">Artifacts from my code explorations.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-black/40 border-white/10 backdrop-blur-md overflow-hidden group hover:border-neon-cyan/50 transition-all duration-300 rounded-none h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-neon-cyan/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
              </div>
              
              <CardHeader>
                <CardTitle className="font-display text-white text-xl group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </CardTitle>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-neon-pink border border-neon-pink/30 px-1 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </CardHeader>
              
              <CardContent className="flex-grow">
                <CardDescription className="text-gray-400 font-sans">
                  {project.description}
                </CardDescription>
              </CardContent>
              
              <CardFooter className="flex gap-4 border-t border-white/5 pt-4">
                <Button variant="ghost" size="sm" className="text-white hover:text-neon-cyan hover:bg-neon-cyan/10 rounded-none">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Demo
                </Button>
                <Button variant="ghost" size="sm" className="text-white hover:text-neon-purple hover:bg-neon-purple/10 rounded-none">
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
