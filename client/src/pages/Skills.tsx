import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM"] },
  { category: "Design", items: ["Figma", "Blender", "Adobe CC", "UI/UX Principles"] },
  { category: "Tools", items: ["Git", "Docker", "Linux", "Vercel"] },
];

const experience = [
  {
    role: "Senior Frontend Developer",
    company: "Tech Corp",
    period: "2023 - Present",
    description: "Leading the frontend team in building scalable web applications using Next.js and React."
  },
  {
    role: "Creative Developer",
    company: "Digital Agency",
    period: "2021 - 2023",
    description: "Developed immersive 3D web experiences for high-profile clients using Three.js and WebGL."
  }
];

export default function Skills() {
  return (
    <div className="space-y-12 pb-12">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-2"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
          SKILLS & <span className="text-neon-pink">XP</span>
        </h2>
        <p className="font-mono text-gray-400">The arsenal I use to conquer the digital realm.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-black/40 border-white/10 backdrop-blur-md hover:border-neon-green/50 transition-colors duration-300 rounded-none">
              <CardHeader>
                <CardTitle className="font-display text-neon-green text-xl tracking-wider">
                  // {skillGroup.category.toUpperCase()}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {skillGroup.items.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="bg-white/5 border-white/10 text-white hover:bg-neon-green hover:text-black hover:border-neon-green transition-all duration-300 font-mono rounded-none"
                  >
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="space-y-8 mt-16"
      >
        <h3 className="font-display text-2xl text-white border-b border-white/10 pb-4">
          EXPERIENCE_LOG
        </h3>
        
        <div className="space-y-8">
          {experience.map((job, index) => (
            <div key={index} className="relative pl-8 border-l border-white/10 group">
              <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-neon-purple rounded-full group-hover:shadow-[0_0_10px_#bc13fe] transition-all" />
              <div className="space-y-2">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <h4 className="font-display text-xl text-white group-hover:text-neon-purple transition-colors">
                    {job.role}
                  </h4>
                  <span className="font-mono text-xs text-neon-cyan bg-neon-cyan/10 px-2 py-1">
                    {job.period}
                  </span>
                </div>
                <p className="font-mono text-neon-green text-sm">{job.company}</p>
                <p className="text-gray-400 max-w-2xl">{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
