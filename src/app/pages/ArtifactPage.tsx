import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { X, Clock, MapPin } from 'lucide-react';
import { Footer } from '../components/Footer';

interface Artifact {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  image: string;
  era: string;
  eraName: string;
  date: string;
  location: string;
}

const artifacts: Artifact[] = [
  {
    id: 'scarab',
    name: 'Golden Scarab',
    description: 'A sacred amulet representing rebirth and the eternal cycle of the sun.',
    fullDescription:
      'This exquisite golden scarab was discovered in the tomb of a high priest. Meticulously crafted with lapis lazuli inlays, it was believed to grant protection in the afterlife. The scarab beetle symbolized transformation and resurrection in ancient Egyptian culture, connecting the deceased to the eternal cycle of Ra, the sun god.',
    image: 'https://images.unsplash.com/photo-1743850094244-842c3a210393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzY2FyYWIlMjBiZWV0bGUlMjBhbmNpZW50fGVufDF8fHx8MTc3MjQ0OTEzMnww&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'egypt',
    eraName: 'Ancient Egypt',
    date: '1550 BCE',
    location: 'Valley of the Kings, Luxor',
  },
  {
    id: 'papyrus',
    name: 'Papyrus Map',
    description: 'Ancient cartography revealing hidden temple locations along the Nile.',
    fullDescription:
      'This remarkably preserved papyrus scroll contains detailed geographical information about temple complexes along the Nile River. Written in hieratic script, it served as a guide for priests traveling between sacred sites. The map includes annotations about ritual timing and astronomical alignments.',
    image: 'https://images.unsplash.com/photo-1734357288506-5271d99f306c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwZWd5cHQlMjBoaWVyb2dseXBocyUyMHBhcHlydXN8ZW58MXx8fHwxNzcyNDQ5MTMwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    era: 'egypt',
    eraName: 'Ancient Egypt',
    date: '1250 BCE',
    location: 'Temple of Karnak',
  },
  {
    id: 'walkman',
    name: 'Sony Walkman',
    description: 'Portable cassette player - the soundtrack of a generation.',
    fullDescription:
      'The Sony Walkman TPS-L2 revolutionized personal music consumption in 1979. This particular model, still functional, contains a mixtape labeled "Summer 85" with hits from Duran Duran, Madonna, and Prince. The device represents a pivotal moment in cultural history when music became truly portable.',
    image: 'https://images.unsplash.com/photo-1673829754882-0ced60536fcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2Fzc2V0dGUlMjB0YXBlJTIwd2Fsa21hbnxlbnwxfHx8fDE3NzI0NDkxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    era: '1980s',
    eraName: 'The 1980s',
    date: '1985',
    location: 'Tokyo, Japan',
  },
  {
    id: 'token',
    name: 'Arcade Token',
    description: 'Currency of the digital playground, gateway to high scores.',
    fullDescription:
      'This brass token granted access to the legendary arcade game Pac-Man at the Starcade in downtown Los Angeles. The arcade culture of the 1980s created a social phenomenon where teenagers gathered to compete for high scores and bragging rights. This token was used by the 1983 regional champion.',
    image: 'https://images.unsplash.com/photo-1759774587581-2ea14a1795a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNhZGUlMjBnYW1lJTIwdG9rZW4lMjByZXRyb3xlbnwxfHx8fDE3NzI0NDkxMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    era: '1980s',
    eraName: 'The 1980s',
    date: '1983',
    location: 'Los Angeles, California',
  },
  {
    id: 'quantum',
    name: 'Quantum Processing Chip',
    description: 'Processing unit capable of computing across multiple dimensions.',
    fullDescription:
      'The Q-7 Quantum Chip represents the pinnacle of computational technology. Operating at near-absolute zero temperatures, it processes information across 512 qubits simultaneously. This chip was instrumental in solving the unified field equations and enabling faster-than-light communication protocols.',
    image: 'https://images.unsplash.com/photo-1641926489586-dd5dae881415?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwY2hpcCUyMGNpcmN1aXR8ZW58MXx8fHwxNzcyNDQ5MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    era: '3020',
    eraName: 'Year 3020',
    date: '3018',
    location: 'New Singapore Orbital Station',
  },
  {
    id: 'neural',
    name: 'Neural Interface Device',
    description: 'Direct consciousness uplink to the global neural network.',
    fullDescription:
      'The Neural Interface Device (NID-9) allows direct brain-computer interfacing through bio-compatible neural lace technology. Users can access the collective consciousness network, share experiences, and communicate telepathically. This model features enhanced privacy protocols and emotion filtering.',
    image: 'https://images.unsplash.com/photo-1673255745677-e36f618550d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwaG9sb2dyYW0lMjB0ZWNobm9sb2d5JTIwY3liZXJ8ZW58MXx8fHwxNzcyNDQ5MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    era: '3020',
    eraName: 'Year 3020',
    date: '3015',
    location: 'Mars Colony Alpha',
  },
];

export function ArtifactPage() {
  const navigate = useNavigate();
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);

  const getEraColor = (era: string) => {
    switch (era) {
      case 'egypt':
        return { primary: '#d4af37', secondary: 'rgba(212, 175, 55, 0.2)' };
      case '1980s':
        return { primary: '#ff00ff', secondary: 'rgba(255, 0, 255, 0.2)' };
      case '3020':
        return { primary: '#64c8ff', secondary: 'rgba(100, 200, 255, 0.2)' };
      default:
        return { primary: '#ffffff', secondary: 'rgba(255, 255, 255, 0.2)' };
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 px-8 py-6"
        style={{
          background: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/timeline')}
            className="text-white/60 hover:text-white transition-colors text-sm tracking-wider"
          >
            ← BACK TO TIMELINE
          </button>
          <div className="text-white/40 text-xs tracking-widest">ARTIFACT LOG</div>
          <button
            onClick={() => navigate('/')}
            className="text-white/60 hover:text-white transition-colors text-sm tracking-wider"
          >
            HOME
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-4"
          >
            <h1
              className="mb-4"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 300,
                background: 'linear-gradient(135deg, #ffffff 0%, #64c8ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.05em',
              }}
            >
              Collected Through Time
            </h1>
            <p className="text-white/50 text-sm tracking-[0.3em] uppercase">
              Museum of Temporal Artifacts
            </p>
          </motion.div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="relative px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artifacts.map((artifact, idx) => {
              const colors = getEraColor(artifact.era);
              return (
                <motion.div
                  key={artifact.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedArtifact(artifact)}
                  className="group relative cursor-pointer overflow-hidden rounded-lg"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${colors.secondary}`,
                  }}
                >
                  {/* Image */}
                  <div className="aspect-square overflow-hidden relative">
                    <img
                      src={artifact.image}
                      alt={artifact.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                      <div className="text-white text-sm tracking-wider">VIEW DETAILS →</div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: colors.primary }}
                      />
                      <div
                        className="text-xs tracking-widest uppercase"
                        style={{ color: colors.primary }}
                      >
                        {artifact.eraName}
                      </div>
                    </div>
                    <h3
                      className="mb-2"
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 400,
                        color: '#ffffff',
                      }}
                    >
                      {artifact.name}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed line-clamp-2">
                      {artifact.description}
                    </p>
                  </div>

                  {/* Era badge */}
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono"
                    style={{
                      background: colors.secondary,
                      color: colors.primary,
                      border: `1px solid ${colors.primary}`,
                    }}
                  >
                    {artifact.date}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedArtifact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArtifact(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            style={{
              background: 'rgba(0, 0, 0, 0.95)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl"
              style={{
                background: 'rgba(10, 10, 10, 0.95)',
                border: `1px solid ${getEraColor(selectedArtifact.era).primary}`,
                boxShadow: `0 0 60px ${getEraColor(selectedArtifact.era).secondary}`,
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedArtifact(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
                style={{
                  background: 'rgba(0, 0, 0, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="aspect-video overflow-hidden rounded-t-2xl relative">
                <img
                  src={selectedArtifact.image}
                  alt={selectedArtifact.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"
                />
              </div>

              {/* Content */}
              <div className="p-8 md:p-12">
                {/* Era badge */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-xs tracking-widest uppercase"
                  style={{
                    background: getEraColor(selectedArtifact.era).secondary,
                    color: getEraColor(selectedArtifact.era).primary,
                    border: `1px solid ${getEraColor(selectedArtifact.era).primary}`,
                  }}
                >
                  {selectedArtifact.eraName}
                </div>

                {/* Title */}
                <h2
                  className="mb-6"
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 300,
                    color: getEraColor(selectedArtifact.era).primary,
                  }}
                >
                  {selectedArtifact.name}
                </h2>

                {/* Meta info */}
                <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white/40" />
                    <span className="text-white/60 text-sm">{selectedArtifact.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white/40" />
                    <span className="text-white/60 text-sm">{selectedArtifact.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p
                  className="text-white/70 leading-relaxed"
                  style={{
                    fontSize: '1.125rem',
                    lineHeight: '1.8',
                  }}
                >
                  {selectedArtifact.fullDescription}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </div>
  );
}
