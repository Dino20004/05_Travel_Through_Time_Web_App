import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Map, MapPin, Calendar, Clock, TrendingUp } from 'lucide-react';
import { Footer } from '../components/Footer';

interface TemporalLocation {
  id: string;
  name: string;
  date: string;
  year: number;
  coordinates: { x: number; y: number };
  era: string;
  status: 'visited' | 'current' | 'planned' | 'restricted';
  description: string;
  significance: string;
  riskLevel: 'low' | 'medium' | 'high' | 'extreme';
}

const locations: TemporalLocation[] = [
  {
    id: 'loc_001',
    name: 'Ancient Egypt',
    date: '1550 BCE',
    year: -1550,
    coordinates: { x: 15, y: 35 },
    era: 'Ancient World',
    status: 'visited',
    description: 'Valley of the Kings - Tomb discoveries and hieroglyphic studies',
    significance: 'Golden Scarab artifact recovered',
    riskLevel: 'low',
  },
  {
    id: 'loc_002',
    name: 'Renaissance Florence',
    date: '1483 CE',
    year: 1483,
    coordinates: { x: 25, y: 45 },
    era: 'Renaissance',
    status: 'visited',
    description: 'Workshop of Leonardo da Vinci - Scientific observations',
    significance: 'Encountered proto-temporal theory concepts',
    riskLevel: 'medium',
  },
  {
    id: 'loc_003',
    name: 'Victorian London',
    date: '1888 CE',
    year: 1888,
    coordinates: { x: 35, y: 50 },
    era: 'Industrial Age',
    status: 'visited',
    description: 'Observation of technological revolution and social change',
    significance: 'Documented birth of modern detective work',
    riskLevel: 'medium',
  },
  {
    id: 'loc_004',
    name: 'World War II London',
    date: '1944 CE',
    year: 1944,
    coordinates: { x: 45, y: 52 },
    era: '20th Century',
    status: 'visited',
    description: 'Critical historical juncture - Must not interfere',
    significance: 'Documented human resilience',
    riskLevel: 'extreme',
  },
  {
    id: 'loc_005',
    name: 'Los Angeles 1985',
    date: '1985 CE',
    year: 1985,
    coordinates: { x: 55, y: 48 },
    era: 'Digital Revolution',
    status: 'visited',
    description: 'Birth of personal computing and arcade culture',
    significance: 'Collected digital artifacts',
    riskLevel: 'low',
  },
  {
    id: 'loc_006',
    name: 'Temporal Lab Alpha',
    date: '2089 CE',
    year: 2089,
    coordinates: { x: 65, y: 55 },
    era: 'Present',
    status: 'current',
    description: 'Home base - Temporal Research Facility',
    significance: 'Mission control and artifact storage',
    riskLevel: 'low',
  },
  {
    id: 'loc_007',
    name: 'Climate Crisis Peak',
    date: '2087 CE',
    year: 2087,
    coordinates: { x: 68, y: 60 },
    era: 'Near Future',
    status: 'restricted',
    description: 'Environmental collapse event - Observation only',
    significance: 'Critical to human survival timeline',
    riskLevel: 'extreme',
  },
  {
    id: 'loc_008',
    name: 'First Mars Colony',
    date: '2156 CE',
    year: 2156,
    coordinates: { x: 75, y: 45 },
    era: 'Space Age',
    status: 'planned',
    description: 'Humanity becomes interplanetary species',
    significance: 'Beginning of solar system expansion',
    riskLevel: 'high',
  },
  {
    id: 'loc_009',
    name: 'The Singularity',
    date: '2347 CE',
    year: 2347,
    coordinates: { x: 82, y: 50 },
    era: 'Post-Human',
    status: 'restricted',
    description: 'AI-Human consciousness merger - Timeline fragile',
    significance: 'Point of no return for human evolution',
    riskLevel: 'extreme',
  },
  {
    id: 'loc_010',
    name: 'New Singapore Orbital',
    date: '3018 CE',
    year: 3018,
    coordinates: { x: 90, y: 55 },
    era: 'Far Future',
    status: 'visited',
    description: 'Advanced civilization - Quantum consciousness',
    significance: 'Acquired advanced temporal technology',
    riskLevel: 'low',
  },
];

const getRiskColor = (risk: string) => {
  switch (risk) {
    case 'low':
      return { color: '#00ff00', glow: 'rgba(0, 255, 0, 0.3)' };
    case 'medium':
      return { color: '#ffa500', glow: 'rgba(255, 165, 0, 0.3)' };
    case 'high':
      return { color: '#ff6b00', glow: 'rgba(255, 107, 0, 0.3)' };
    case 'extreme':
      return { color: '#ff0000', glow: 'rgba(255, 0, 0, 0.3)' };
    default:
      return { color: '#ffffff', glow: 'rgba(255, 255, 255, 0.3)' };
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'visited':
      return '✓';
    case 'current':
      return '◉';
    case 'planned':
      return '○';
    case 'restricted':
      return '⚠';
    default:
      return '•';
  }
};

export function MapPage() {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState<TemporalLocation | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Star field background */}
      <div
        className="fixed inset-0"
        style={{
          backgroundImage: `url('https://wallpaperbat.com/time-travel-wallpapers')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.3,
        }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 px-8 py-6"
        style={{
          background: 'rgba(0, 0, 0, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.3)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/technology')}
            className="text-cyan-400/60 hover:text-cyan-400 transition-colors text-sm tracking-wider"
          >
            ← TECHNOLOGY
          </button>
          <div className="flex items-center gap-3">
            <Map className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400 text-sm tracking-widest uppercase">
              Temporal Coordinates
            </span>
          </div>
          <button
            onClick={() => navigate('/')}
            className="text-cyan-400/60 hover:text-cyan-400 transition-colors text-sm tracking-wider"
          >
            HOME
          </button>
        </div>
      </motion.nav>

      {/* Hero */}
      <div className="relative pt-32 pb-12 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1
              className="mb-6"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 200,
                background: 'linear-gradient(135deg, #00d4ff 0%, #8a2be2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.1em',
              }}
            >
              Temporal Navigation Map
            </h1>
            <p className="text-cyan-400/70 text-lg max-w-3xl mx-auto">
              Interactive timeline of visited locations, planned jumps, and restricted zones.
              Each point represents a moment in history where Traveler #07 has left their mark.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Legend */}
      <div className="relative px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {[
              { status: 'visited', label: 'Visited', color: '#00ff00' },
              { status: 'current', label: 'Current Location', color: '#00d4ff' },
              { status: 'planned', label: 'Planned', color: '#ffa500' },
              { status: 'restricted', label: 'Restricted', color: '#ff0000' },
            ].map((item) => (
              <div key={item.status} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: item.color, boxShadow: `0 0 10px ${item.color}` }}
                />
                <span className="text-white/70">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Map */}
      <div className="relative px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          <div
            className="relative w-full rounded-2xl p-8"
            style={{
              height: '600px',
              background: 'rgba(0, 212, 255, 0.03)',
              border: '1px solid rgba(0, 212, 255, 0.2)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Timeline axis */}
            <div className="absolute bottom-8 left-8 right-8 h-px bg-gradient-to-r from-cyan-400/20 via-cyan-400 to-purple-500/20" />
            
            {/* Year markers */}
            <div className="absolute bottom-4 left-8 right-8 flex justify-between text-xs text-cyan-400/60 font-mono">
              <span>2000 BCE</span>
              <span>0 CE</span>
              <span>1000 CE</span>
              <span>2000 CE</span>
              <span>3000 CE</span>
            </div>

            {/* Locations */}
            {locations.map((location, idx) => {
              const riskColors = getRiskColor(location.riskLevel);
              const isHovered = hoveredLocation === location.id;
              const isSelected = selectedLocation?.id === location.id;

              return (
                <motion.div
                  key={location.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="absolute cursor-pointer"
                  style={{
                    left: `${location.coordinates.x}%`,
                    top: `${location.coordinates.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onMouseEnter={() => setHoveredLocation(location.id)}
                  onMouseLeave={() => setHoveredLocation(null)}
                  onClick={() => setSelectedLocation(location)}
                >
                  {/* Connection line to timeline */}
                  <svg
                    className="absolute pointer-events-none"
                    style={{
                      left: '50%',
                      top: '50%',
                      width: '2px',
                      height: `${(100 - location.coordinates.y) * 6}px`,
                    }}
                  >
                    <line
                      x1="1"
                      y1="0"
                      x2="1"
                      y2="100%"
                      stroke="rgba(0, 212, 255, 0.2)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  </svg>

                  {/* Point */}
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.5 }}
                    animate={isSelected ? { scale: 1.5 } : {}}
                  >
                    <motion.div
                      className="w-4 h-4 rounded-full flex items-center justify-center text-xs"
                      style={{
                        background: location.status === 'current' ? '#00d4ff' : 
                                  location.status === 'visited' ? '#00ff00' :
                                  location.status === 'planned' ? '#ffa500' : '#ff0000',
                        boxShadow: `0 0 20px ${riskColors.glow}`,
                        border: '2px solid rgba(0, 0, 0, 0.5)',
                      }}
                      animate={{
                        boxShadow: [
                          `0 0 20px ${riskColors.glow}`,
                          `0 0 40px ${riskColors.glow}`,
                          `0 0 20px ${riskColors.glow}`,
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span className="text-black font-bold">
                        {getStatusIcon(location.status)}
                      </span>
                    </motion.div>

                    {/* Pulse rings */}
                    {location.status === 'current' && (
                      <>
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="absolute inset-0 rounded-full border border-cyan-400"
                            initial={{ scale: 1, opacity: 0.8 }}
                            animate={{ scale: 3, opacity: 0 }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.7,
                            }}
                          />
                        ))}
                      </>
                    )}
                  </motion.div>

                  {/* Hover label */}
                  {(isHovered || isSelected) && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute left-1/2 -translate-x-1/2 -top-12 whitespace-nowrap px-3 py-1 rounded text-xs font-mono"
                      style={{
                        background: 'rgba(0, 0, 0, 0.9)',
                        border: '1px solid rgba(0, 212, 255, 0.5)',
                        pointerEvents: 'none',
                      }}
                    >
                      <div className="text-cyan-400">{location.name}</div>
                      <div className="text-white/60">{location.date}</div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Location details panel */}
          {selectedLocation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-8 rounded-2xl"
              style={{
                background: 'rgba(0, 0, 0, 0.8)',
                border: `2px solid ${getRiskColor(selectedLocation.riskLevel).color}`,
                boxShadow: `0 0 40px ${getRiskColor(selectedLocation.riskLevel).glow}`,
              }}
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Main info */}
                <div className="md:col-span-2">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-3xl text-cyan-400 mb-2">{selectedLocation.name}</h2>
                      <div className="flex items-center gap-4 text-white/60">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {selectedLocation.date}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {selectedLocation.era}
                        </span>
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-xs uppercase tracking-wider"
                      style={{
                        background: getRiskColor(selectedLocation.riskLevel).glow,
                        border: `1px solid ${getRiskColor(selectedLocation.riskLevel).color}`,
                        color: getRiskColor(selectedLocation.riskLevel).color,
                      }}
                    >
                      {selectedLocation.status}
                    </div>
                  </div>

                  <p className="text-white/80 leading-relaxed mb-4">
                    {selectedLocation.description}
                  </p>

                  <div className="flex items-start gap-2 text-yellow-400/80">
                    <TrendingUp className="w-5 h-5 flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-yellow-400/60 mb-1">
                        Significance
                      </div>
                      <div>{selectedLocation.significance}</div>
                    </div>
                  </div>
                </div>

                {/* Risk info */}
                <div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="text-white/60 text-xs uppercase tracking-wider mb-2">
                      Risk Assessment
                    </div>
                    <div
                      className="text-2xl font-bold mb-4 uppercase"
                      style={{ color: getRiskColor(selectedLocation.riskLevel).color }}
                    >
                      {selectedLocation.riskLevel}
                    </div>
                    <div className="space-y-2 text-sm text-white/70">
                      <div className="flex justify-between">
                        <span>Timeline Stability:</span>
                        <span className="text-cyan-400">
                          {selectedLocation.riskLevel === 'low' ? '100%' :
                           selectedLocation.riskLevel === 'medium' ? '85%' :
                           selectedLocation.riskLevel === 'high' ? '60%' : '25%'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Paradox Risk:</span>
                        <span className="text-cyan-400">
                          {selectedLocation.riskLevel === 'low' ? 'Minimal' :
                           selectedLocation.riskLevel === 'medium' ? 'Moderate' :
                           selectedLocation.riskLevel === 'high' ? 'Elevated' : 'Critical'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
