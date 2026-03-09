import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative w-full py-16 px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-8">
          {/* Loading animation */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Clock className="w-8 h-8 text-cyan-400/60" />
            </motion.div>
            <div>
              <div className="text-white/60 text-sm tracking-wider mb-2">
                Coordinating Next Jump...
              </div>
              {/* Loading bar */}
              <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-400"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ width: '50%' }}
                />
              </div>
            </div>
          </motion.div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <div className="text-white/40 text-xs tracking-[0.3em] uppercase mb-2">
              Temporal Log Entry
            </div>
            <div
              className="text-cyan-400/70 font-mono"
              style={{
                fontSize: '0.875rem',
                letterSpacing: '0.1em',
              }}
            >
              Logged by Traveler #07
            </div>
          </motion.div>

          {/* Decorative elements */}
          <div className="flex items-center gap-4 opacity-30">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-white" />
            <div className="w-2 h-2 rounded-full bg-white" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-white" />
          </div>

          {/* Copyright */}
          <div className="text-white/20 text-xs">
            © 3026 Temporal Archives Initiative
          </div>
        </div>
      </div>
    </footer>
  );
}
