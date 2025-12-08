import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="space-y-12 pb-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
          GET IN <span className="text-neon-green">TOUCH</span>
        </h2>
        <p className="font-mono text-gray-400">Let's build the future together.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-6">
            <div className="flex items-center space-x-4 text-gray-300 hover:text-neon-pink transition-colors group">
              <div className="p-3 border border-white/10 bg-white/5 group-hover:border-neon-pink group-hover:bg-neon-pink/10 transition-all">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-mono text-xs text-gray-500 uppercase">Email</p>
                <p className="font-display text-lg">contact@abhinav.dev</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-gray-300 hover:text-neon-cyan transition-colors group">
              <div className="p-3 border border-white/10 bg-white/5 group-hover:border-neon-cyan group-hover:bg-neon-cyan/10 transition-all">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-mono text-xs text-gray-500 uppercase">Phone</p>
                <p className="font-display text-lg">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-gray-300 hover:text-neon-green transition-colors group">
              <div className="p-3 border border-white/10 bg-white/5 group-hover:border-neon-green group-hover:bg-neon-green/10 transition-all">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-mono text-xs text-gray-500 uppercase">Location</p>
                <p className="font-display text-lg">Digital Nomad / Remote</p>
              </div>
            </div>
          </div>

          <div className="p-6 border border-neon-purple/20 bg-neon-purple/5 backdrop-blur-sm">
            <p className="font-mono text-neon-purple text-sm mb-2">&gt; STATUS</p>
            <p className="text-white">
              Currently open for freelance projects and collaborations.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-black/40 border-white/10 backdrop-blur-md rounded-none">
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="font-mono text-xs text-neon-green uppercase">Name</label>
                <Input className="bg-white/5 border-white/10 text-white focus:border-neon-green rounded-none" placeholder="ENTER_NAME" />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-xs text-neon-green uppercase">Email</label>
                <Input className="bg-white/5 border-white/10 text-white focus:border-neon-green rounded-none" placeholder="ENTER_EMAIL" />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-xs text-neon-green uppercase">Message</label>
                <Textarea className="bg-white/5 border-white/10 text-white focus:border-neon-green min-h-[150px] rounded-none" placeholder="TRANSMIT_MESSAGE..." />
              </div>
              <Button className="w-full bg-neon-green text-black hover:bg-neon-green/80 font-mono rounded-none">
                SEND_TRANSMISSION
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
