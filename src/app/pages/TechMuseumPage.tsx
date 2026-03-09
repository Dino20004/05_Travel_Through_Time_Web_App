import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Cpu, Zap, ChevronRight, Info } from 'lucide-react';
import { Footer } from '../components/Footer';

interface TimeMachine {
  id: string;
  name: string;
  year: string;
  era: string;
  description: string;
  specs: {
    power: string;
    range: string;
    accuracy: string;
    capacity: string;
  };
  features: string[];
  image: string;
  status: 'prototype' | 'operational' | 'retired' | 'legendary';
}

const timeMachines: TimeMachine[] = [
  {
    id: 'mk1',
    name: 'Chronos Mark I',
    year: '2045',
    era: 'Early Development',
    description: 'The first successful temporal displacement device. Built from modified particle accelerator components and powered by a miniature fusion reactor. Could only jump forward in time, never backward.',
    specs: {
      power: '1.21 Gigawatts',
      range: '±50 years',
      accuracy: '±3 months',
      capacity: '1 passenger',
    },
    features: [
      'Forward-only temporal displacement',
      'Manual coordinate entry system',
      'Analog temporal compass',
      'Emergency timeline abort',
      'Lead-lined temporal shielding',
    ],
    image: 'https://images.unsplash.com/photo-1614779622523-9b240f06df96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhbXB1bmslMjBjbG9jayUyMGdlYXJzJTIwbWVjaGFuaXNtfGVufDF8fHx8MTc3MjQ0OTc5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'retired',
  },
  {
    id: 'mk2',
    name: 'Chronos Mark II',
    year: '2067',
    era: 'Bidirectional Era',
    description: 'Revolutionary breakthrough enabling backward time travel. Introduced quantum entanglement stabilizers and the first AI-assisted navigation system. Featured in the famous "Butterfly Protocol" incident.',
    specs: {
      power: '3.7 Terawatts',
      range: '±500 years',
      accuracy: '±2 weeks',
      capacity: '2 passengers',
    },
    features: [
      'Bidirectional temporal displacement',
      'Quantum entanglement stabilizers',
      'AI-assisted navigation (CHRONOS v1.0)',
      'Temporal paradox detection',
      'Holographic coordinate display',
      'Emergency temporal anchor',
    ],
    image: 'https://images.unsplash.com/photo-1758573466985-afab16774425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbGQlMjBjb21wdXRlciUyMHRlcm1pbmFsJTIwcmV0cm8lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjQ0OTc5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'retired',
  },
  {
    id: 'mk3',
    name: 'Chronos Mark III',
    year: '2089',
    era: 'Precision Age',
    description: 'The workhorse of temporal exploration. Introduced micro-temporal adjustments and the revolutionary "Timeline Integrity Scanner." Current model used by Traveler #07.',
    specs: {
      power: '12 Petawatts',
      range: '±5,000 years',
      accuracy: '±12 hours',
      capacity: '4 passengers + cargo',
    },
    features: [
      'Pinpoint temporal coordinates',
      'Timeline Integrity Scanner',
      'Multi-timeline navigation',
      'Quantum camouflage system',
      'Temporal observation mode (invisible)',
      'Neural interface controls',
      'Self-repair nanobots',
      'Emergency temporal evacuation',
    ],
    image: 'https://images.unsplash.com/photo-1641926489586-dd5dae881415?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwY2hpcCUyMGNpcmN1aXR8ZW58MXx8fHwxNzcyNDQ5MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'operational',
  },
  {
    id: 'mk4',
    name: 'Chronos Mark IV',
    year: '2124',
    era: 'Quantum Era',
    description: 'Cutting-edge prototype utilizing quantum superposition to exist in multiple timelines simultaneously. Still in testing phase due to observer effect complications.',
    specs: {
      power: '50 Exawatts',
      range: 'Unlimited',
      accuracy: '±1 minute',
      capacity: '10 passengers',
    },
    features: [
      'Multi-timeline quantum superposition',
      'Consciousness preservation matrix',
      'Temporal cloning prevention',
      'Timeline branching detection',
      'Automatic temporal correction',
      '4D spatial mapping',
      'Bio-temporal field generator',
      'Thought-controlled navigation',
    ],
    image: 'https://images.unsplash.com/photo-1673255745677-e36f618550d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwaG9sb2dyYW0lMjB0ZWNobm9sb2d5JTIwY3liZXJ8ZW58MXx8fHwxNzcyNDQ5MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'prototype',
  },
  {
    id: 'infinity',
    name: 'Infinity Engine',
    year: '3020',
    era: 'Post-Singularity',
    description: 'Theoretical time machine from the far future. Not a device but a state of consciousness. Allows instantaneous navigation across all possible timelines simultaneously.',
    specs: {
      power: 'Zero-point energy (infinite)',
      range: 'All of space-time',
      accuracy: 'Perfect',
      capacity: 'Unlimited (consciousness-based)',
    },
    features: [
      'Non-physical consciousness transfer',
      'Simultaneous multi-timeline existence',
      'Perfect temporal precision',
      'Timeline creation capability',
      'Probability wave manipulation',
      'Direct observation without interference',
      'Temporal omnipresence',
      'Past-present-future unification',
    ],
    image: 'https://images.unsplash.com/photo-1760389276411-b0e2f0cdfcd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBhcnQlMjBjb2xvcmZ1bCUyMHBhcnRpY2xlc3xlbnwxfHx8fDE3NzI0NDk4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    status: 'legendary',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'prototype':
      return { bg: 'rgba(255, 165, 0, 0.1)', border: '#ffa500', text: '#ffa500' };
    case 'operational':
      return { bg: 'rgba(0, 255, 0, 0.1)', border: '#00ff00', text: '#00ff00' };
    case 'retired':
      return { bg: 'rgba(128, 128, 128, 0.1)', border: '#808080', text: '#808080' };
    case 'legendary':
      return { bg: 'rgba(138, 43, 226, 0.1)', border: '#8a2be2', text: '#8a2be2' };
    default:
      return { bg: 'rgba(255, 255, 255, 0.1)', border: '#ffffff', text: '#ffffff' };
  }
};

export function TechMuseumPage() {
  const navigate = useNavigate();
  const [selectedMachine, setSelectedMachine] = useState<TimeMachine | null>(null);

  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Animated tech background */}
      <div
        className="fixed inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      {/* Circuit pattern overlay */}
      <motion.div
        className="fixed inset-0 opacity-10"
        animate={{
          backgroundPosition: ['0px 0px', '100px 100px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1641926489586-dd5dae881415?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwY2hpcCUyMGNpcmN1aXR8ZW58MXx8fHwxNzcyNDQ5MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: '200px 200px',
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
            onClick={() => navigate('/')}
            className="text-cyan-400/60 hover:text-cyan-400 transition-colors text-sm tracking-wider"
          >
            ← HOME
          </button>
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400 text-sm tracking-widest uppercase">
              Technology Museum
            </span>
          </div>
          <button
            onClick={() => navigate('/map')}
            className="text-cyan-400/60 hover:text-cyan-400 transition-colors text-sm tracking-wider"
          >
            TEMPORAL MAP →
          </button>
        </div>
      </motion.nav>

      {/* Hero */}
      <div className="relative pt-32 pb-20 px-8">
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
                background: 'linear-gradient(135deg, #00d4ff 0%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.1em',
                fontFamily: '"Space Grotesk", sans-serif',
              }}
            >
              Evolution of Time Travel
            </h1>
            <p className="text-cyan-400/70 text-lg max-w-3xl mx-auto leading-relaxed">
              From the first primitive temporal displacement devices to consciousness-based timeline navigation,
              witness the technological revolution that made time travel possible.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Vertical timeline line */}
          <div className="absolute left-1/2 top-0 bottom-24 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent hidden lg:block" />

          {/* Machines */}
          <div className="space-y-32">
            {timeMachines.map((machine, idx) => {
              const colors = getStatusColor(machine.status);
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={machine.id}
                  initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  <div className={`lg:grid lg:grid-cols-2 gap-12 items-center ${isLeft ? '' : 'lg:grid-flow-dense'}`}>
                    {/* Image */}
                    <motion.div
                      className={`relative ${isLeft ? '' : 'lg:col-start-2'}`}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedMachine(machine)}
                    >
                      <div
                        className="aspect-square rounded-lg overflow-hidden cursor-pointer"
                        style={{
                          border: `2px solid ${colors.border}`,
                          boxShadow: `0 0 30px ${colors.border}40`,
                        }}
                      >
                        <img
                          src={machine.image}
                          alt={machine.name}
                          className="w-full h-full object-cover transition-all duration-700 hover:scale-110"
                        />
                      </div>
                      {/* Status badge */}
                      <div
                        className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider"
                        style={{
                          background: colors.bg,
                          border: `1px solid ${colors.border}`,
                          color: colors.text,
                        }}
                      >
                        {machine.status}
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className={`${isLeft ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        {/* Year badge */}
                        <div className="flex items-center gap-3 mb-4">
                          <Zap className="w-5 h-5 text-cyan-400" />
                          <span className="text-cyan-400 font-mono text-sm tracking-wider">
                            {machine.year} • {machine.era}
                          </span>
                        </div>

                        {/* Title */}
                        <h2
                          className="mb-4"
                          style={{
                            fontSize: 'clamp(2rem, 4vw, 3rem)',
                            fontWeight: 300,
                            color: colors.text,
                            fontFamily: '"Space Grotesk", sans-serif',
                          }}
                        >
                          {machine.name}
                        </h2>

                        {/* Description */}
                        <p className="text-white/70 leading-relaxed mb-6">
                          {machine.description}
                        </p>

                        {/* Specs grid */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          {Object.entries(machine.specs).map(([key, value]) => (
                            <div
                              key={key}
                              className="p-3 rounded"
                              style={{
                                background: 'rgba(0, 212, 255, 0.05)',
                                border: '1px solid rgba(0, 212, 255, 0.2)',
                              }}
                            >
                              <div className="text-cyan-400/60 text-xs uppercase tracking-wider mb-1">
                                {key}
                              </div>
                              <div className="text-white text-sm font-mono">
                                {value}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* View details button */}
                        <button
                          onClick={() => setSelectedMachine(machine)}
                          className="group flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          <Info className="w-4 h-4" />
                          <span className="text-sm tracking-wider">View Full Specifications</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </motion.div>
                    </div>
                  </div>

                  {/* Timeline node */}
                  <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      className="w-6 h-6 rounded-full"
                      style={{
                        background: colors.border,
                        boxShadow: `0 0 20px ${colors.border}`,
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                        boxShadow: [
                          `0 0 20px ${colors.border}`,
                          `0 0 40px ${colors.border}`,
                          `0 0 20px ${colors.border}`,
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedMachine && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedMachine(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          style={{
            background: 'rgba(0, 0, 0, 0.95)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl my-8 p-8 rounded-2xl"
            style={{
              background: 'rgba(0, 0, 0, 0.9)',
              border: `2px solid ${getStatusColor(selectedMachine.status).border}`,
              boxShadow: `0 0 60px ${getStatusColor(selectedMachine.status).border}40`,
            }}
          >
            <button
              onClick={() => setSelectedMachine(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
              }}
            >
              ×
            </button>

            <h2
              className="mb-4"
              style={{
                fontSize: '2.5rem',
                color: getStatusColor(selectedMachine.status).text,
                fontFamily: '"Space Grotesk", sans-serif',
              }}
            >
              {selectedMachine.name}
            </h2>

            <div className="text-cyan-400 mb-6 font-mono">
              {selectedMachine.year} • {selectedMachine.era}
            </div>

            <p className="text-white/80 leading-relaxed mb-8">
              {selectedMachine.description}
            </p>

            <h3 className="text-cyan-400 text-xl mb-4">Technical Specifications</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {Object.entries(selectedMachine.specs).map(([key, value]) => (
                <div key={key} className="p-4 rounded bg-cyan-400/5 border border-cyan-400/20">
                  <div className="text-cyan-400/60 text-sm uppercase mb-1">{key}</div>
                  <div className="text-white font-mono">{value}</div>
                </div>
              ))}
            </div>

            <h3 className="text-cyan-400 text-xl mb-4">Key Features</h3>
            <ul className="space-y-2">
              {selectedMachine.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-white/70">
                  <ChevronRight className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
