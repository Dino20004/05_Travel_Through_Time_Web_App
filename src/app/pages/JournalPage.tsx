import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { BookOpen, Calendar, MapPin, X } from 'lucide-react';
import { Footer } from '../components/Footer';

interface JournalEntry {
  id: string;
  date: string;
  era: string;
  location: string;
  title: string;
  excerpt: string;
  content: string;
  mood: string;
  temperature: string;
  coordinates: string;
}

const journalEntries: JournalEntry[] = [
  {
    id: 'entry_001',
    date: 'March 15, 1550 BCE',
    era: 'Ancient Egypt',
    location: 'Valley of the Kings, Luxor',
    title: 'Discovery of the Golden Chamber',
    excerpt: 'The heat is unbearable, but what I witnessed today transcends all discomfort...',
    content: `The heat is unbearable, but what I witnessed today transcends all discomfort. I arrived at dawn, just as the first rays of Ra touched the pyramids. The golden light illuminated hieroglyphs that haven't been seen for millennia.

Inside the tomb, the air was thick with ancient perfume and mystery. The walls told stories of pharaohs and gods, of journeys to the afterlife. I found the Golden Scarab, perfectly preserved, its lapis lazuli eyes seeming to follow my every movement.

The priests here possess knowledge far beyond what history books suggest. They understand astronomy, mathematics, and something else—something about the nature of time itself that they guard jealously.

I've spent three days documenting everything, but I know I must leave soon. The temporal coordinates are becoming unstable. Yet part of me wants to stay, to unlock more of these ancient secrets.

Note to self: The scarab's inscription references "the eternal cycle"—there's something here about time being circular, not linear. Must research this further when I return to base.`,
    mood: 'Awe-struck',
    temperature: '42°C',
    coordinates: 'LAT: 25.7403° N, LONG: 32.6014° E',
  },
  {
    id: 'entry_002',
    date: 'July 4, 1483',
    era: 'Renaissance Italy',
    location: 'Florence, Italy',
    title: 'Meeting with the Master',
    excerpt: 'Today I witnessed genius at work. Leonardo da Vinci is everything history says and more...',
    content: `Today I witnessed genius at work. Leonardo da Vinci is everything history says and more. I found him in his workshop, surrounded by sketches of flying machines, anatomical drawings, and mathematical calculations.

What struck me most was his obsession with time. Not just its measurement, but its nature. He spoke of past, present, and future as if they were rooms in a house, each accessible if you could find the right door.

I showed him nothing of my technology, of course—temporal protocol forbids it. But our conversation about the mechanics of bird flight and the principles of leverage gave me new insights into my own time machine's propulsion system.

The Renaissance mind is beautiful in its innocence and terrifying in its potential. Da Vinci came dangerously close to theorizing temporal mechanics today. I had to redirect the conversation to his art.

Before leaving, he showed me his latest painting—a portrait of a woman with an enigmatic smile. "She knows a secret," he told me, "a secret about time." I wonder what he meant.

The city itself is a marvel of human achievement, teetering on the edge of modernity but still clinging to medieval superstition. I collected a few artifacts—nothing that would be missed—before initiating my jump sequence.`,
    mood: 'Inspired',
    temperature: '28°C',
    coordinates: 'LAT: 43.7696° N, LONG: 11.2558° E',
  },
  {
    id: 'entry_003',
    date: 'August 22, 1985',
    era: 'The 1980s',
    location: 'Los Angeles, California',
    title: 'Neon Dreams and Digital Frontiers',
    excerpt: 'The arcade was packed tonight. The sounds of Pac-Man and Space Invaders created a symphony...',
    content: `The arcade was packed tonight. The sounds of Pac-Man and Space Invaders created a symphony of electronic beeps and bloops. This era is fascinating—humanity stands on the precipice of the digital age, yet most have no idea what's coming.

I spent three hours at the Starcade, documenting the social dynamics. Teenagers huddle around machines, competing for high scores and bragging rights. The arcade token I acquired will be worth preserving—it represents the democratization of computing, the first steps toward the connected world.

Caught a movie later: Back to the Future. The irony isn't lost on me. They imagine time travel as a souped-up DeLorean. If only they knew the truth was far stranger and more beautiful.

The Walkman I procured is a marvel of miniaturization. People walk the streets, lost in their own soundtrack, isolated yet connected. This personal music revolution will shape social dynamics for decades.

I stopped by a computer store. The IBM PC they're selling for $3,000 has less computing power than my wristwatch. Yet in this primitive technology lies the seeds of AI, virtual reality, and eventually, temporal mapping.

Met a kid named Kevin at the arcade—high score champion. Told me computers were the future. He has no idea how right he is. In 35 years, his generation will carry devices in their pockets more powerful than anything that exists today.

Grabbed a few cassette tapes: Prince, Madonna, Duran Duran. The music of this era is pure energy—synthetic, rebellious, optimistic. They truly believe the future will be better. I hope they're right.`,
    mood: 'Nostalgic',
    temperature: '31°C',
    coordinates: 'LAT: 34.0522° N, LONG: 118.2437° W',
  },
  {
    id: 'entry_004',
    date: 'November 11, 1944',
    era: 'World War II',
    location: 'London, England',
    title: 'Shadows and Courage',
    excerpt: 'The sirens wailed tonight. Air raid warnings sent everyone to the Underground...',
    content: `The sirens wailed tonight. Air raid warnings sent everyone to the Underground shelters. I've seen many dark moments in history, but war—especially this war—tests human resilience in ways that make me question everything.

The courage here is extraordinary. People face death daily yet maintain their routines, their hope, their humanity. Children play in bombed-out buildings. Women work in factories. Men fight for a future they may never see.

I'm here to observe, to document, not to interfere. Temporal protocols are absolute on this point. Yet watching families huddle in subway stations, hearing the bombs fall above, I've never felt the weight of the observer's burden so heavily.

Collected propaganda posters, ration cards, a soldier's letter home. These artifacts tell the story of sacrifice and determination. But they can't capture the smell of smoke, the sound of fear, the strength in a mother's voice as she comforts her children.

Met an old man in the shelter who told me, "We're living through history, son. Someday people will remember this." He has no idea how right he is. I'm carrying his story forward through time itself.

I should feel privileged to witness these pivotal moments. Instead, I feel hollow. The temporal barrier prevents me from helping, from changing anything. I'm a ghost, a witness to humanity's darkest hours.

Tomorrow I jump to 1945, May 8th. VE Day. I want to see the joy, the relief, the triumph. After tonight's darkness, I need to see the light.`,
    mood: 'Somber',
    temperature: '7°C',
    coordinates: 'LAT: 51.5074° N, LONG: 0.1278° W',
  },
  {
    id: 'entry_005',
    date: 'April 18, 3018',
    era: 'The Far Future',
    location: 'New Singapore Orbital Station',
    title: 'Post-Human Perspectives',
    excerpt: 'Today I interfaced with the Collective Consciousness for the first time...',
    content: `Today I interfaced with the Collective Consciousness for the first time. Words are inadequate to describe the experience. Imagine feeling the thoughts of millions of minds simultaneously, each distinct yet part of a greater whole.

The beings here—I hesitate to call them human, though they descended from humanity—exist partially in digital space. Their quantum processors allow them to experience multiple timelines simultaneously. They knew I was coming before I arrived.

They showed me their history: the Climate Catastrophe of 2087, the Great Migration to orbital habitats in 2156, the Singularity in 2347 when AI and biological consciousness merged. Each event was experienced not as memory but as present reality—time, for them, is non-linear.

The Neural Interface Device I acquired is primitive by their standards, designed for "temporal tourists" like myself. Even this basic model overwhelms my biological brain. I can only use it for short periods before I need to disconnect and remember what it means to be individual.

They asked me about my journey, about the past. When I told them about ancient Egypt, Renaissance Italy, World War II, they experienced my memories directly through the interface. For a moment, I felt their collective wonder at their own ancestors' struggles and triumphs.

One entity—they/them/collective prefer singular-plural pronouns—told me something profound: "You travel through time linearly, seeing cause and effect. We exist in time non-linearly, seeing patterns and probability waves. Neither perspective is complete. Both are necessary."

The Quantum Chip they gifted me is worth more than my entire temporal lab. It processes information across multiple dimensions simultaneously. They laughed—a strange sensation when it comes from a collective mind—when I asked if it might damage our timeline. "All timelines exist simultaneously," they said. "You cannot damage what is infinite."

Before I left, they shared a warning: "Your species approaches a critical juncture. The choices made in your home era will determine whether you evolve toward consciousness expansion or temporal collapse. Choose wisely, Traveler."

I'm back in my ship now, preparing to jump home. But I'm different. Having touched the Collective Consciousness, having seen what humanity becomes, I can never view my own time the same way again.

The question haunts me: Are we living up to our potential? Or are we squandering it?`,
    mood: 'Transcendent',
    temperature: '22°C (Climate Controlled)',
    coordinates: 'ORBITAL: 35,786 km above equator',
  },
  {
    id: 'entry_006',
    date: 'December 25, 1620',
    era: 'Colonial America',
    location: 'Plymouth Colony',
    title: 'The First Winter',
    excerpt: 'Snow falls softly on the colony. Half the settlers have died since they arrived...',
    content: `Snow falls softly on the colony. Half the settlers have died since they arrived two months ago. The survivors move like ghosts through the small settlement, sustained only by desperate hope and stubborn determination.

I arrived invisible, cloaked by temporal shielding, to observe this pivotal moment in American history. The reality is harsher than any textbook describes. These people are starving, freezing, dying. Yet they persist.

Met with the Wampanoag observers from a distance. They watch the settlers with a mixture of pity and concern. The translator, Squanto, debates whether to help. The decision he makes will change history, though he doesn't know it yet.

I've documented everything: their crude shelters, their meager supplies, the frozen ground that won't yield to their English farming methods. I've recorded their prayers, their songs, their whispered fears.

In six months, they'll celebrate harvest with their Native American neighbors. History will call it Thanksgiving. But tonight, in this frozen darkness, that future seems impossible to these people.

A child died today. I watched them bury her in the frozen ground while my temporal protocols prevented me from offering medicine that could have saved her. This is the burden of temporal observation: to witness suffering without intervention.

I remind myself that I'm here to preserve history, not change it. These people's sacrifices, their struggles, their courage—all of it matters. All of it shaped the future. To interfere would be to negate their achievement.

But that doesn't make it easier to watch.`,
    mood: 'Melancholic',
    temperature: '-8°C',
    coordinates: 'LAT: 41.9584° N, LONG: 70.6673° W',
  },
];

export function JournalPage() {
  const navigate = useNavigate();
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  return (
    <div className="relative w-full min-h-screen bg-[#1a1410]">
      {/* Vintage paper texture background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1561040377-60432c7afee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdHlwZXdyaXRlciUyMHBhcGVyJTIwbWFudXNjcmlwdHxlbnwxfHx8fDE3NzI0NDk3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'sepia(0.5)',
        }}
      />

      {/* Paper grain overlay */}
      <div
        className="absolute inset-0 opacity-10 mix-blend-multiply"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.03) 1px, rgba(0,0,0,0.03) 2px)`,
        }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 px-8 py-6"
        style={{
          background: 'rgba(26, 20, 16, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="text-yellow-700/60 hover:text-yellow-700 transition-colors text-sm tracking-wider"
          >
            ← HOME
          </button>
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-yellow-700" />
            <span className="text-yellow-700 text-sm tracking-widest uppercase font-serif">
              Traveler's Journal
            </span>
          </div>
          <button
            onClick={() => navigate('/timeline')}
            className="text-yellow-700/60 hover:text-yellow-700 transition-colors text-sm tracking-wider"
          >
            TIMELINE →
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1
              className="mb-4"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 400,
                color: '#d4af37',
                fontFamily: 'Georgia, serif',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
              }}
            >
              Personal Logs
            </h1>
            <p className="text-yellow-700/70 text-lg italic max-w-2xl mx-auto">
              "Time is not a line, but a vast landscape. These are my footprints across the ages."
              <span className="block mt-2 text-sm not-italic tracking-wider">— Traveler #07</span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Journal Entries */}
      <div className="relative px-8 pb-24">
        <div className="max-w-5xl mx-auto space-y-8">
          {journalEntries.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              onClick={() => setSelectedEntry(entry)}
              className="group relative cursor-pointer"
            >
              <div
                className="relative p-8 rounded-lg"
                style={{
                  background: 'rgba(255, 248, 240, 0.8)',
                  border: '2px solid rgba(139, 69, 19, 0.3)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
                }}
              >
                {/* Vintage stamp decoration */}
                <div
                  className="absolute top-4 right-4 w-16 h-16 rounded-full flex items-center justify-center border-2 border-red-800/40 rotate-12"
                  style={{
                    background: 'rgba(139, 0, 0, 0.1)',
                  }}
                >
                  <span className="text-red-800/60 text-xs font-bold tracking-wider">
                    LOGGED
                  </span>
                </div>

                {/* Header */}
                <div className="flex items-start gap-4 mb-4 pb-4 border-b border-yellow-900/20">
                  <Calendar className="w-5 h-5 text-yellow-800 mt-1" />
                  <div className="flex-1">
                    <div className="text-yellow-900 font-mono text-sm mb-1">
                      {entry.date}
                    </div>
                    <h2
                      className="text-yellow-900 mb-2"
                      style={{
                        fontSize: '1.75rem',
                        fontFamily: 'Georgia, serif',
                        fontWeight: 600,
                      }}
                    >
                      {entry.title}
                    </h2>
                    <div className="flex items-center gap-4 text-xs text-yellow-800/70">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {entry.location}
                      </span>
                      <span className="px-2 py-1 bg-yellow-900/10 rounded">
                        {entry.era}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Excerpt */}
                <p
                  className="text-yellow-900/80 leading-relaxed italic mb-4"
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: '1.05rem',
                  }}
                >
                  {entry.excerpt}
                </p>

                {/* Meta info */}
                <div className="flex items-center gap-6 text-xs text-yellow-800/60 font-mono">
                  <span>Mood: {entry.mood}</span>
                  <span>•</span>
                  <span>{entry.temperature}</span>
                </div>

                {/* Read more indicator */}
                <div className="absolute bottom-4 right-4 text-yellow-700 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Read Full Entry →
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEntry(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
            style={{
              background: 'rgba(0, 0, 0, 0.9)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl my-8"
              style={{
                background: 'rgba(255, 248, 240, 0.98)',
                border: '3px solid rgba(139, 69, 19, 0.5)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedEntry(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center text-yellow-900/60 hover:text-yellow-900 hover:bg-yellow-900/10 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-12 max-h-[80vh] overflow-y-auto">
                {/* Header */}
                <div className="mb-8 pb-6 border-b-2 border-yellow-900/20">
                  <div className="text-yellow-800 font-mono text-sm mb-2">
                    {selectedEntry.date}
                  </div>
                  <h2
                    className="mb-4"
                    style={{
                      fontSize: '2.5rem',
                      fontFamily: 'Georgia, serif',
                      fontWeight: 600,
                      color: '#8b4513',
                    }}
                  >
                    {selectedEntry.title}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-sm text-yellow-800/70">
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {selectedEntry.location}
                    </span>
                    <span>•</span>
                    <span>{selectedEntry.era}</span>
                    <span>•</span>
                    <span>Mood: {selectedEntry.mood}</span>
                  </div>
                  <div className="mt-2 text-xs text-yellow-800/60 font-mono">
                    <div>Temperature: {selectedEntry.temperature}</div>
                    <div>Coordinates: {selectedEntry.coordinates}</div>
                  </div>
                </div>

                {/* Content */}
                <div
                  className="text-yellow-900 leading-relaxed whitespace-pre-line"
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: '1.125rem',
                    lineHeight: '2',
                  }}
                >
                  {selectedEntry.content}
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t-2 border-yellow-900/20 text-right">
                  <div className="text-yellow-800/70 italic font-serif">
                    — End of Entry —
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
