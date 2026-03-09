import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { Clock, Sparkles, BookOpen, Map, Cpu, Archive } from 'lucide-react';

export function HeroPage() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const x = useTransform(mouseX, [0, window.innerWidth], [-20, 20]);
  const y = useTransform(mouseY, [0, window.innerHeight], [-20, 20]);

  const pages = [
    { path: '/timeline', label: 'Timeline', icon: Clock, desc: 'Journey through eras' },
    { path: '/journal', label: 'Journal', icon: BookOpen, desc: 'Read traveler logs' },
    { path: '/artifacts', label: 'Artifacts', icon: Archive, desc: 'Collection gallery' },
    { path: '/technology', label: 'Technology', icon: Cpu, desc: 'Time machine evolution' },
    { path: '/map', label: 'Map', icon: Map, desc: 'Temporal coordinates' },
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#000000]">
      {/* HD 4K Cosmic Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://wallpaperbat.com/time-travel-wallpapers')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.7,
        }}
      />

      {/* Animated gradient overlay with parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ x, y }}
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(138, 43, 226, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(0, 191, 255, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(138, 43, 226, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(138, 43, 226, 0.3) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Floating particles - enhanced */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 1 + 'px',
              height: Math.random() * 4 + 1 + 'px',
              background: i % 3 === 0 ? '#00d4ff' : i % 3 === 1 ? '#8a2be2' : '#ffffff',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: `0 0 ${Math.random() * 20 + 10}px currentColor`,
            }}
            animate={{
              y: [0, -50 - Math.random() * 50, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5 + Math.random(), 1],
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Grid overlay for retro tech feel */}
      <div 
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        {/* Animated Clock Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: mounted ? 1 : 0,
            scale: mounted ? 1 : 0,
            rotate: 360,
          }}
          transition={{ 
            opacity: { duration: 1, delay: 0.3 },
            scale: { duration: 1, delay: 0.3 },
            rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
          }}
          className="mb-12 relative"
        >
          <Clock className="w-20 h-20 text-cyan-400" strokeWidth={1} />
          {/* Pulsing rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border border-cyan-400"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ 
                scale: [1, 2 + i * 0.5, 1],
                opacity: [0.8, 0, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 1,
              }}
            />
          ))}
        </motion.div>

        {/* Title with typewriter effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 30 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-center mb-8 relative"
        >
          {/* CRT scanline effect */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 212, 255, 0.1) 2px, rgba(0, 212, 255, 0.1) 4px)',
            }}
          />
          
          <h1 
            className="mb-6 tracking-tight relative"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 7rem)',
              fontWeight: 300,
              letterSpacing: '0.02em',
              color: 'transparent',
              backgroundImage: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 50%, #b388ff 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 80px rgba(0, 212, 255, 0.4)',
              fontFamily: '"Space Grotesk", -apple-system, sans-serif',
            }}
          >
            The Time Traveler's Diary
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: mounted ? 1 : 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-cyan-300/80 tracking-[0.3em] uppercase mb-4"
            style={{
              fontSize: 'clamp(0.75rem, 1.5vw, 1.125rem)',
              fontWeight: 400,
              letterSpacing: '0.3em',
              fontFamily: '"Orbitron", monospace',
            }}
          >
            Chronicles from Across the Ages
          </motion.p>

          {/* System info display */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="font-mono text-xs text-cyan-400/60 space-y-1"
          >
            <div>SYSTEM: TEMPORAL_ARCHIVE_v7.0</div>
            <div>STATUS: [ONLINE] | COORDINATES: SYNCED</div>
            <div>USER: TRAVELER_#07 | ACCESS: GRANTED</div>
          </motion.div>
        </motion.div>

        {/* Navigation Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-12 max-w-6xl w-full"
        >
          {pages.map((page, idx) => {
            const Icon = page.icon;
            return (
              <motion.button
                key={page.path}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7 + idx * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 30px rgba(0, 212, 255, 0.5)',
                  y: -5,
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(page.path)}
                className="group relative p-6 rounded-lg overflow-hidden cursor-pointer"
                style={{
                  background: 'rgba(0, 212, 255, 0.05)',
                  border: '1px solid rgba(0, 212, 255, 0.3)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(0, 212, 255, 0.2) 0%, transparent 70%)',
                  }}
                />
                
                <div className="relative flex flex-col items-center gap-3">
                  <Icon className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors" strokeWidth={1.5} />
                  <div className="text-center">
                    <div className="text-white text-sm font-medium mb-1 tracking-wider uppercase">
                      {page.label}
                    </div>
                    <div className="text-cyan-400/60 text-xs">
                      {page.desc}
                    </div>
                  </div>
                </div>

                {/* Corner decorations */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-cyan-400/30 group-hover:border-cyan-400 transition-colors" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-cyan-400/30 group-hover:border-cyan-400 transition-colors" />
              </motion.button>
            );
          })}
        </motion.div>

        {/* Main CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
          transition={{ duration: 1, delay: 2.2 }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: '0 0 50px rgba(0, 212, 255, 0.7)',
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/timeline')}
          className="group relative px-14 py-6 rounded-full overflow-hidden cursor-pointer mt-12"
          style={{
            background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.3) 0%, rgba(138, 43, 226, 0.3) 100%)',
            border: '2px solid rgba(0, 212, 255, 0.6)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Animated shimmer */}
          <motion.div
            className="absolute inset-0"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            }}
          />
          
          <div className="relative flex items-center gap-4">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <span 
              className="text-white tracking-wider uppercase font-semibold"
              style={{
                fontSize: '1.25rem',
                letterSpacing: '0.15em',
                fontFamily: '"Orbitron", monospace',
              }}
            >
              Begin Journey
            </span>
            <Sparkles className="w-6 h-6 text-purple-400" />
          </div>
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: mounted ? 1 : 0 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-cyan-400 to-transparent" />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-cyan-400/60 text-xs tracking-widest uppercase font-mono"
          >
            Initialize System
          </motion.div>
        </motion.div>

        {/* Corner tech decorations */}
        <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-cyan-400/30">
          <div className="absolute -top-2 -left-2 w-2 h-2 bg-cyan-400 rounded-full animate-pulse-slow" />
        </div>
        <div className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-cyan-400/30">
          <div className="absolute -top-2 -right-2 w-2 h-2 bg-cyan-400 rounded-full animate-pulse-slow" />
        </div>
        <div className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-purple-400/30">
          <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-purple-400 rounded-full animate-pulse-slow" />
        </div>
        <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-purple-400/30">
          <div className="absolute -bottom-2 -right-2 w-2 h-2 bg-purple-400 rounded-full animate-pulse-slow" />
        </div>
      </div>
    </div>
  );
}
