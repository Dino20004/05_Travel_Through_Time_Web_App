import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useNavigate } from 'react-router';
import { Scroll, Zap, Cpu, Crown, Sword, BookOpen } from 'lucide-react';
import { Footer } from '../components/Footer';

interface Artifact {
  id: string;
  name: string;
  description: string;
  image: string;
  era: string;
}

const artifacts: Artifact[] = [
  {
    id: 'scarab',
    name: 'Golden Scarab',
    description: 'A sacred amulet representing rebirth and the eternal cycle of the sun.',
    image: 'https://images.unsplash.com/photo-1743850094244-842c3a210393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzY2FyYWIlMjBiZWV0bGUlMjBhbmNpZW50fGVufDF8fHx8MTc3MjQ0OTEzMnww&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'egypt',
  },
  {
    id: 'papyrus',
    name: 'Papyrus Map',
    description: 'Ancient cartography revealing hidden temple locations along the Nile.',
    image: 'https://images.unsplash.com/photo-1734357288506-5271d99f306c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwZWd5cHQlMjBoaWVyb2dseXBocyUyMHBhcHlydXN8ZW58MXx8fHwxNzcyNDQ5MTMwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'egypt',
  },
  {
    id: 'tomb',
    name: 'Tomb Inscription',
    description: 'Sacred hieroglyphs detailing the journey to the underworld.',
    image: 'https://images.unsplash.com/photo-1563190166-3c199778ce79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwZWd5cHRpYW4lMjB0b21iJTIwaW50ZXJpb3IlMjBoaWVyb2dseXBoaWNzfGVufDF8fHx8MTc3MjQ0OTc5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'egypt',
  },
  {
    id: 'sword',
    name: "Knight's Sword",
    description: 'Battle-worn blade from the Crusades, still sharp after centuries.',
    image: 'https://images.unsplash.com/photo-1600081728723-c8aa2ee3236a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMGNhc3RsZSUyMGtuaWdodCUyMGFybW9yfGVufDF8fHx8MTc3MjQ0OTgwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'medieval',
  },
  {
    id: 'manuscript',
    name: 'Illuminated Manuscript',
    description: 'Hand-painted medieval text with gold leaf embellishments.',
    image: 'https://images.unsplash.com/photo-1748075823969-0f3b0870912a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5haXNzYW5jZSUyMHBhaW50aW5nJTIwaGlzdG9yaWMlMjBhcnR8ZW58MXx8fHwxNzcyNDQ5ODAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'medieval',
  },
  {
    id: 'fog',
    name: 'Victorian Pocket Watch',
    description: 'Precision timepiece from industrial revolution London.',
    image: 'https://images.unsplash.com/photo-1581156974991-ef44820e396a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWN0b3JpYW4lMjBsb25kb24lMjBzdHJlZXQlMjBmb2d8ZW58MXx8fHwxNzcyNDQ5ODAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'victorian',
  },
  {
    id: 'bunker',
    name: 'War Correspondence',
    description: 'Letters from the front lines, documenting human courage.',
    image: 'https://images.unsplash.com/photo-1576087414739-ec9dfa11f349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMHdhciUyMGJ1bmtlciUyMHZpbnRhZ2UlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NzI0NDk4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'ww2',
  },
  {
    id: 'walkman',
    name: 'Sony Walkman',
    description: 'Portable cassette player - the soundtrack of a generation.',
    image: 'https://images.unsplash.com/photo-1673829754882-0ced60536fcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2Fzc2V0dGUlMjB0YXBlJTIwd2Fsa21hbnxlbnwxfHx8fDE3NzI0NDkxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    era: '1980s',
  },
  {
    id: 'neon',
    name: 'Neon Sign Fragment',
    description: 'From a legendary nightclub in downtown Tokyo.',
    image: 'https://images.unsplash.com/photo-1573529034998-1d2e6eb2adf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwY2l0eSUyMGxpZ2h0cyUyMGN5YmVycHVuayUyMG5pZ2h0fGVufDF8fHx8MTc3MjQ0OTc5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    era: '1980s',
  },
  {
    id: 'quantum',
    name: 'Quantum Processor',
    description: 'Processing unit capable of computing across multiple dimensions.',
    image: 'https://images.unsplash.com/photo-1641926489586-dd5dae881415?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwY2hpcCUyMGNpcmN1aXR8ZW58MXx8fHwxNzcyNDQ5MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    era: '3020',
  },
  {
    id: 'hologram',
    name: 'Holographic Interface',
    description: 'Advanced AR projection system from orbital station.',
    image: 'https://images.unsplash.com/photo-1764549906172-0153db0825bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2l0eXNjYXBlJTIwaG9sb2dyYW0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjQ0OTc5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    era: '3020',
  },
];

export function TimelinePage() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={containerRef} className="relative w-full bg-black">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-8 py-6"
        style={{
          background: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="text-white/60 hover:text-white transition-colors text-sm tracking-wider font-mono"
          >
            ← HOME
          </button>
          <div className="text-white/40 text-xs tracking-widest uppercase">Temporal Timeline</div>
          <button
            onClick={() => navigate('/artifacts')}
            className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm tracking-wider font-mono"
          >
            ARTIFACTS →
          </button>
        </div>
      </motion.nav>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
        style={{ 
          scaleX: scrollYProgress,
          background: 'linear-gradient(90deg, #d4af37 0%, #ff00ff 33%, #00ffff 66%, #64c8ff 100%)',
        }}
      />

      {/* Era 1: Ancient Egypt (3100 BCE) */}
      <EraEgypt artifacts={artifacts.filter((a) => a.era === 'egypt')} />
      <TransitionDivider from="egypt" to="medieval" />

      {/* Era 2: Medieval Times (1000-1400 CE) */}
      <EraMedieval artifacts={artifacts.filter((a) => a.era === 'medieval')} />
      <TransitionDivider from="medieval" to="victorian" />

      {/* Era 3: Victorian Era (1837-1901) */}
      <EraVictorian artifacts={artifacts.filter((a) => a.era === 'victorian')} />
      <TransitionDivider from="victorian" to="ww2" />

      {/* Era 4: World War II (1939-1945) */}
      <EraWW2 artifacts={artifacts.filter((a) => a.era === 'ww2')} />
      <TransitionDivider from="ww2" to="1980s" />

      {/* Era 5: The 1980s */}
      <Era1980s artifacts={artifacts.filter((a) => a.era === '1980s')} />
      <TransitionDivider from="1980s" to="3020" />

      {/* Era 6: Year 3020 */}
      <Era3020 artifacts={artifacts.filter((a) => a.era === '3020')} />

      <Footer />
    </div>
  );
}

function EraEgypt({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden" style={{ background: '#1a1410' }}>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1767797864473-1d34d23fd948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBweXJhbWlkJTIwc3Vuc2V0JTIwYW5jaWVudHxlbnwxfHx8fDE3NzI0NDkxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <Scroll className="w-16 h-16 text-yellow-600" />
            <div className="h-px flex-1 bg-gradient-to-r from-yellow-600 to-transparent" />
          </div>
          <h2
            className="mb-6"
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 300,
              color: '#d4af37',
              letterSpacing: '0.05em',
              fontFamily: 'Georgia, serif',
              textShadow: '4px 4px 12px rgba(212, 175, 55, 0.4)',
            }}
          >
            Ancient Egypt
          </h2>
          <p
            className="text-yellow-700/90 max-w-3xl"
            style={{
              fontSize: '1.25rem',
              lineHeight: '1.8',
              letterSpacing: '0.02em',
            }}
          >
            3100 BCE — The age of pyramids and pharaohs. Where mathematics, astronomy, and mysticism 
            intertwined. The civilization that understood the stars before understanding the atom.
          </p>
          <div className="mt-4 text-yellow-700/60 text-sm uppercase tracking-[0.2em]">
            Technology Level: Stone Tools • Writing Systems • Monumental Architecture
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {artifacts.map((artifact, idx) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(139, 69, 19, 0.15) 100%)',
                border: '2px solid rgba(212, 175, 55, 0.4)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
              }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={artifact.image}
                  alt={artifact.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ filter: 'sepia(0.4) contrast(1.1)' }}
                />
              </div>
              <div className="p-6 bg-gradient-to-t from-black/50 to-transparent">
                <h3
                  className="mb-2"
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 400,
                    color: '#d4af37',
                    fontFamily: 'Georgia, serif',
                  }}
                >
                  {artifact.name}
                </h3>
                <p className="text-yellow-700/80 text-sm leading-relaxed">
                  {artifact.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EraMedieval({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#1a1a2e]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600081728723-c8aa2ee3236a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMGNhc3RsZSUyMGtuaWdodCUyMGFybW9yfGVufDF8fHx8MTc3MjQ0OTgwMHww&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <Sword className="w-16 h-16 text-blue-400" />
            <div className="h-px flex-1 bg-gradient-to-r from-blue-400 to-transparent" />
          </div>
          <h2
            className="mb-6"
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 700,
              color: '#7ba3d1',
              letterSpacing: '0.05em',
              fontFamily: '"Times New Roman", serif',
              textTransform: 'uppercase',
            }}
          >
            Medieval Times
          </h2>
          <p className="text-blue-300/80 max-w-3xl text-lg leading-relaxed">
            1000-1400 CE — The age of knights and castles, crusades and manuscripts. 
            Where honor was currency and knowledge was preserved by candlelight.
          </p>
          <div className="mt-4 text-blue-400/60 text-sm uppercase tracking-[0.2em]">
            Technology Level: Iron Forging • Gothic Architecture • Illuminated Texts
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {artifacts.map((artifact, idx) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative group"
            >
              <div
                className="overflow-hidden rounded-lg"
                style={{
                  border: '3px solid rgba(123, 163, 209, 0.4)',
                }}
              >
                <img
                  src={artifact.image}
                  alt={artifact.name}
                  className="w-full h-80 object-cover transition-all duration-500 group-hover:scale-105"
                  style={{ filter: 'brightness(0.9) contrast(1.2)' }}
                />
              </div>
              <div
                className="mt-4 p-6 rounded"
                style={{
                  background: 'rgba(123, 163, 209, 0.1)',
                  border: '1px solid rgba(123, 163, 209, 0.3)',
                }}
              >
                <h3 className="text-2xl text-blue-300 mb-2 font-serif">{artifact.name}</h3>
                <p className="text-blue-200/70">{artifact.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EraVictorian({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#2b2b2b]">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1581156974991-ef44820e396a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWN0b3JpYW4lMjBsb25kb24lMjBzdHJlZXQlMjBmb2d8ZW58MXx8fHwxNzcyNDQ5ODAxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <Crown className="w-16 h-16 text-amber-600" />
            <div className="h-px flex-1 bg-gradient-to-r from-amber-600 to-transparent" />
          </div>
          <h2
            className="mb-6"
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 500,
              color: '#d97706',
              fontFamily: '"Playfair Display", serif',
            }}
          >
            Victorian Era
          </h2>
          <p className="text-amber-200/80 max-w-3xl text-lg leading-relaxed">
            1837-1901 — The Industrial Revolution transforms society. Steam engines, 
            gaslight streets, and the birth of modern science.
          </p>
          <div className="mt-4 text-amber-600/60 text-sm uppercase tracking-[0.2em]">
            Technology Level: Steam Power • Telegraph • Photography
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {artifacts.map((artifact, idx) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <img
                src={artifact.image}
                alt={artifact.name}
                className="w-full h-96 object-cover rounded-lg"
                style={{ filter: 'sepia(0.3) contrast(1.1)' }}
              />
              <div className="mt-6 text-center">
                <h3 className="text-3xl text-amber-400 mb-3 font-serif">{artifact.name}</h3>
                <p className="text-amber-200/70 text-lg">{artifact.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EraWW2({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#1a1a1a]">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1576087414739-ec9dfa11f349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMHdhciUyMGJ1bmtlciUyMHZpbnRhZ2UlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NzI0NDk4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <h2
            className="mb-6"
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 700,
              color: '#9ca3af',
              fontFamily: '"Courier New", monospace',
              textTransform: 'uppercase',
            }}
          >
            World War II
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            1939-1945 — Humanity's darkest hour and finest moment. 
            The war that changed everything.
          </p>
          <div className="mt-4 text-red-600/60 text-sm uppercase tracking-[0.2em]">
            Technology Level: Radio • Radar • Nuclear Physics • Computers
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {artifacts.map((artifact) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div
                className="p-8 rounded-lg"
                style={{
                  background: 'rgba(0, 0, 0, 0.7)',
                  border: '2px solid rgba(156, 163, 175, 0.3)',
                }}
              >
                <img
                  src={artifact.image}
                  alt={artifact.name}
                  className="w-full h-80 object-cover rounded mb-6"
                  style={{ filter: 'grayscale(0.8) contrast(1.2)' }}
                />
                <h3 className="text-3xl text-gray-300 mb-3 font-mono">{artifact.name}</h3>
                <p className="text-gray-500 text-lg">{artifact.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Era1980s({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1769120062361-0a6469f5d7b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMHN5bnRod2F2ZSUyMG5lb24lMjBncmlkfGVufDF8fHx8MTc3MjM4MjkyOXww&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      {/* VHS scan lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.05) 2px, rgba(255, 255, 255, 0.05) 4px)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <Zap className="w-16 h-16 text-fuchsia-500" />
            <div className="h-px flex-1 bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-transparent" />
          </div>
          <motion.h2
            className="mb-6"
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #ff00ff 0%, #00ffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.15em',
              fontFamily: '"Orbitron", monospace',
              textTransform: 'uppercase',
            }}
            animate={{
              textShadow: [
                '0 0 20px rgba(255, 0, 255, 0.5)',
                '0 0 40px rgba(0, 255, 255, 0.5)',
                '0 0 20px rgba(255, 0, 255, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            The 1980s
          </motion.h2>
          <p className="text-cyan-400/90 max-w-3xl text-xl leading-relaxed font-mono">
            1980-1989 — Neon nights and digital dawns. The decade that birthed 
            personal computing, MTV, and arcade culture.
          </p>
          <div className="mt-4 text-fuchsia-500/60 text-sm uppercase tracking-[0.2em] font-mono">
            Technology Level: Personal Computers • CD • Video Games • Cable TV
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {artifacts.map((artifact, idx) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              style={{
                background: 'rgba(0, 0, 0, 0.8)',
                border: '3px solid transparent',
                borderImage: 'linear-gradient(135deg, #ff00ff, #00ffff) 1',
                boxShadow: '0 0 30px rgba(255, 0, 255, 0.4)',
              }}
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={artifact.image}
                  alt={artifact.name}
                  className="w-full h-full object-cover"
                  style={{ filter: 'contrast(1.3) saturate(1.6)' }}
                />
                {/* Glitch overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/20 to-cyan-400/20 mix-blend-overlay"
                  animate={{ opacity: [0, 0.7, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
              </div>
              <div className="p-6">
                <h3
                  className="mb-2"
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    color: '#ff00ff',
                    fontFamily: '"Orbitron", monospace',
                    textTransform: 'uppercase',
                  }}
                >
                  {artifact.name}
                </h3>
                <p className="text-cyan-400/80 font-mono text-sm">{artifact.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Era3020({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#050810]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1764549906172-0153db0825bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2l0eXNjYXBlJTIwaG9sb2dyYW0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjQ0OTc5OHww&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <Cpu className="w-16 h-16 text-blue-400" />
            <div className="h-px flex-1 bg-gradient-to-r from-blue-400 via-cyan-300 to-transparent" />
          </div>
          <h2
            className="mb-6"
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 200,
              background: 'linear-gradient(135deg, #a0d8f1 0%, #64c8ff 50%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.2em',
              fontFamily: '"Space Grotesk", sans-serif',
              textTransform: 'uppercase',
            }}
          >
            Year 3020
          </h2>
          <p className="text-blue-300/80 max-w-3xl text-xl leading-loose">
            3020 CE — Post-singularity civilization. Consciousness exists beyond flesh. 
            Time is no longer linear but navigable.
          </p>
          <div className="mt-4 text-blue-400/60 text-sm uppercase tracking-[0.3em]">
            Technology Level: Quantum Computing • Neural Interfaces • Consciousness Transfer
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {artifacts.map((artifact, idx) => (
            <motion.div
              key={artifact.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.3 }}
              whileHover={{ y: -15 }}
              className="relative group"
              style={{
                background: 'rgba(100, 200, 255, 0.05)',
                border: '1px solid rgba(100, 200, 255, 0.3)',
                borderRadius: '1.5rem',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 15px 50px rgba(100, 200, 255, 0.2)',
              }}
            >
              <div className="aspect-square overflow-hidden rounded-t-3xl relative">
                <img
                  src={artifact.image}
                  alt={artifact.name}
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(1.1) contrast(1.1)' }}
                />
                {/* Hologram scan */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/30 to-transparent h-full"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl text-blue-300 mb-3 tracking-wide">
                  {artifact.name}
                </h3>
                <p className="text-blue-300/70 leading-relaxed">{artifact.description}</p>
              </div>

              {/* Hologram corners */}
              {[
                { top: 12, left: 12 },
                { top: 12, right: 12 },
                { bottom: 12, left: 12 },
                { bottom: 12, right: 12 },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-8 h-8"
                  style={{
                    ...pos,
                    border: '2px solid rgba(100, 200, 255, 0.5)',
                    borderWidth: i < 2 ? '2px 2px 0 0' : '0 0 2px 2px',
                  }}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransitionDivider({ from, to }: { from: string; to: string }) {
  const colors = {
    egypt: '#d4af37',
    medieval: '#7ba3d1',
    victorian: '#d97706',
    ww2: '#9ca3af',
    '1980s': '#ff00ff',
    '3020': '#64c8ff',
  };

  return (
    <motion.div
      className="relative h-80 w-full overflow-hidden flex items-center justify-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        background: `linear-gradient(180deg, ${colors[from as keyof typeof colors]}10 0%, transparent 50%, ${colors[to as keyof typeof colors]}10 100%)`,
      }}
    >
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2"
        style={{
          background: `linear-gradient(180deg, ${colors[from as keyof typeof colors]} 0%, ${colors[to as keyof typeof colors]} 100%)`,
        }}
      />

      <motion.div
        className="relative z-10"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${colors[from as keyof typeof colors]}, ${colors[to as keyof typeof colors]})`,
            boxShadow: `0 0 40px ${colors[to as keyof typeof colors]}`,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        >
          <motion.div
            className="w-8 h-8 rounded-full bg-black"
            animate={{
              boxShadow: [
                `0 0 20px ${colors[to as keyof typeof colors]}`,
                `0 0 40px ${colors[to as keyof typeof colors]}`,
                `0 0 20px ${colors[to as keyof typeof colors]}`,
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mt-20 text-center whitespace-nowrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-white/40 text-xs tracking-[0.3em] uppercase font-mono">
            Temporal Transition
          </div>
        </motion.div>
      </motion.div>

      {/* Particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${50 + (Math.random() - 0.5) * 30}%`,
            background: colors[to as keyof typeof colors],
          }}
          animate={{
            y: ['0%', '100%'],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}
    </motion.div>
  );
}
