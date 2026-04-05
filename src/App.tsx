/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Anchor, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Copy, 
  AlertTriangle, 
  Video, 
  Users, 
  Target, 
  Check,
  X,
  ChevronRight,
  MessageCircle,
  Scissors,
  FolderDown,
  Smartphone,
  ListChecks
} from 'lucide-react';

// --- Data Models ---

const ANGLES = [
  {
    id: 1,
    tag: "PROOF / RESULTS",
    title: "This Is What You're Working For",
    desc: "Show the outcome. The ocean, the yacht deck, the golden hour. Let the visuals do the talking. Real result, no explanation needed."
  },
  {
    id: 2,
    tag: "EGO / STATUS",
    title: "POV: You Finally Made It",
    desc: "Position the viewer as the main character. This is what success looks like. This is where people like you go. Status-driven, aspirational flex — tasteful, not bragging."
  },
  {
    id: 3,
    tag: "ESCAPE / EMOTION",
    title: "I Needed This More Than I Thought",
    desc: "Lead with emotional release. Burnout, stress, the noise of daily life — then this. Raw human moment. Real reaction on deck. Wind in hair. Silence. Peace."
  },
  {
    id: 4,
    tag: "SOCIAL / FOMO",
    title: "This Is How Summer Should Feel",
    desc: "Friends, laughter, jumping into clear water. Group energy. Make the viewer feel like they're missing out on the best trip their friend group never planned."
  },
  {
    id: 5,
    tag: "ANTI-CATEGORY",
    title: "Not A Boat Rental. Not A Tour.",
    desc: "Call out the boring alternatives — crowded tourist boats, generic charters, overpriced resorts. Position SailPalma as the only choice that feels private and personal."
  },
  {
    id: 6,
    tag: "CURIOSITY / DISCOVERY",
    title: "I Didn't Know Life Could Feel Like This",
    desc: "Lean into disbelief and wonder. First-time energy. Hook viewers with an \"is this real?\" moment — a cliff, a cove, a sunset — and let them feel the discovery alongside you."
  }
];

const TIMELINE = [
  { time: "0–2s", label: "HOOK", desc: "Verbal + visual. Show the yacht or the ocean immediately. No black screen. No boring intro. Text overlay on screen from the first frame." },
  { time: "2–6s", label: "PROBLEM", desc: "Call out the pain, the routine, the ordinary. \"You haven't done this yet\" energy. Fast cut to contrast." },
  { time: "6–20s", label: "PROOF / STORY", desc: "Show raw lifestyle clips — deck, water, cliffs, laughing, jumping, relaxing. Fast cuts every 1–2 seconds. Layer reactions, VO, and text overlays. Make them feel like they're there." },
  { time: "20–28s", label: "VALUE", desc: "Name why SailPalma is different. Private. Seamless. Mallorca. The experience, not the boat. Short and punchy — 1–2 lines max." },
  { time: "28–35s", label: "CTA", desc: "Direct and specific. Tied to bookings. \"Link in bio.\" \"Book your escape now.\" \"DM @officialsailpalma.\" Clear action step." }
];

const CHECKLIST = [
  "Yacht or ocean is visible in the first 1–2 seconds",
  "Hook is strong — would you stop scrolling for it?",
  "Fast cuts every 1–2 seconds throughout the clip",
  "Subtitles are always visible and readable on screen",
  "Clip length is 25–35 seconds",
  "Matches ONE clear angle and follows the timing structure",
  "Feels different from other creators' edits (changed 3+ elements)",
  "No specs, pricing, or technical details mentioned",
  "No robotic AI VO — must sound human and natural",
  "Clear, specific CTA at the end tied to bookings",
  "Caption is lowercase-friendly, includes \"SailPalma\" or \"Mallorca,\" ends with CTA",
  "Tagged @officialsailpalma in top comment on post",
  "Final question: Does this make someone want to book? If no — redo it."
];

const VALUE_PROPS = [
  { prop: "Luxury Yacht Experience", points: "Private, exclusive, unforgettable" },
  { prop: "Escape Reality", points: "No stress, no noise, just ocean" },
  { prop: "Group Experience", points: "Friends, couples, lifelong memories" },
  { prop: "Aesthetic Lifestyle", points: "Instagram-worthy, cinematic, effortlessly beautiful" },
  { prop: "Premium Service", points: "Seamless, curated, high-end from start to finish" },
  { prop: "Mallorca Setting", points: "Crystal clear water, dramatic cliffs, full Mediterranean vibes" }
];

const SCRIPTS = [
  {
    title: "Script 1 — Escape",
    angle: "Escape / Emotion",
    scenes: [
      { time: "0–2s", label: "HOOK", content: "VO: \"I needed this more than I thought.\" | Screen: Wide shot of yacht on open blue water, golden light. Text overlay: \"no meetings. no noise. just this.\"" },
      { time: "2–6s", label: "PROBLEM", content: "VO: \"I was running on empty. Every week felt the same.\" | Screen: Fast cut to calming ocean B-roll. Text: \"burnout is real.\"" },
      { time: "6–20s", label: "PROOF / STORY", content: "Screen: Rapid lifestyle cuts — feet on the deck, jumping into crystal water, cliffside views, laughing with friends, lying back watching the horizon. Fast cuts every 1–2s. Soft ambient music. Text overlays: \"Mallorca.\" / \"private yacht.\" / \"just us.\"" },
      { time: "20–28s", label: "VALUE", content: "VO: \"SailPalma takes care of everything. It's not a rental — it's a full escape.\" | Text: \"private. seamless. unforgettable.\"" },
      { time: "28–35s", label: "CTA", content: "VO: \"Book yours before summer's gone.\" | Text overlay: \"link in bio. DM @officialsailpalma.\"" }
    ]
  },
  {
    title: "Script 2 — Status POV",
    angle: "Ego / Status",
    scenes: [
      { time: "0–2s", label: "HOOK", content: "VO: \"POV: you finally made it.\" | Screen: Close-up of hand on yacht railing, Mallorca ocean in background. Text: \"this is what it's supposed to feel like.\"" },
      { time: "2–6s", label: "PROBLEM", content: "VO: \"Most people never do this. They keep waiting.\" | Text overlay: \"stop waiting.\"" },
      { time: "6–20s", label: "PROOF / STORY", content: "Screen: Cinematic cuts — sun deck, cocktail in hand, clear cove, cliff diving, drone-style wide shot of yacht. Fast-paced. Music: aspirational, slightly luxe. Text overlays: \"Mallorca.\" / \"private charter.\" / \"your moment.\"" },
      { time: "20–28s", label: "VALUE", content: "VO: \"Private yacht. Mediterranean vibes. Zero logistics stress.\" | Text: \"SailPalma handles everything.\"" },
      { time: "28–35s", label: "CTA", content: "VO: \"This summer, stop scrolling and start living.\" | Text: \"Book now — link in bio.\"" }
    ]
  }
];

const CAPTIONS = [
  { title: "CAPTION 1 — ESCAPE", text: "i didn't know i needed this until i was already out there. no wifi, no stress, just clear water and a private deck in mallorca. sailpalma is genuinely something else. link in bio to book yours." },
  { title: "CAPTION 2 — STATUS", text: "this is what you're actually working for. a private yacht, mallorca's coastline, and literally nothing on the agenda. @officialsailpalma handled everything — we just showed up. dm them or hit the link in bio." },
  { title: "CAPTION 3 — FOMO / GROUP", text: "your friend group needs to stop planning boring trips. this summer we did mallorca on a private yacht and i'm still not over it. book before it fills up — link in bio 🌊" }
];

const PINNED_COMMENTS = [
  "\"dropping the link here so you can stop scrolling → [booking link]\"",
  "\"yes this is real. yes you can do this. DM @officialsailpalma 🌊\"",
  "\"answering all questions here — ask me anything about the trip 👇\"",
  "\"tag someone who needs to see this before they book another resort\"",
  "\"use my code / link in bio — limited spots left for summer\""
];

// --- Components ---

const CopyText = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative flex items-start justify-between gap-4 rounded-lg bg-white p-4 shadow-sm transition-all hover:shadow-md border border-gray-100">
      <p className="text-gray-700 italic font-serif text-lg leading-relaxed">"{text}"</p>
      <button 
        onClick={handleCopy}
        className="text-gray-400 hover:text-brand-blue transition-colors p-2 rounded-md hover:bg-gray-50 flex-shrink-0"
        title="Copy to clipboard"
      >
        {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
      </button>
    </div>
  );
};

const CollapsibleSection = ({ number, title, children, defaultOpen = false }: { number: string, title: string, children: React.ReactNode, defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="mb-8">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-brand-accent/50 transition-all text-left group"
      >
        <div className="flex items-center gap-4 md:gap-6">
          <div className={`flex h-12 w-12 items-center justify-center rounded-full font-bold text-lg shadow-sm shrink-0 transition-colors ${isOpen ? 'bg-brand-accent text-brand-navy' : 'bg-brand-navy text-white group-hover:bg-brand-blue'}`}>
            {number}
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-navy group-hover:text-brand-blue transition-colors">{title}</h2>
        </div>
        <div className={`flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-90' : ''}`}>
          <ChevronRight className="w-6 h-6 text-gray-500" />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());
  const [activeTab, setActiveTab] = useState<'ugc' | 'clipping'>('ugc');

  const toggleCheck = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  const progress = Math.round((checkedItems.size / CHECKLIST.length) * 100);

  return (
    <div className="min-h-screen bg-brand-light font-sans selection:bg-brand-accent selection:text-white">
      
      {/* Hero Section */}
      <header className="relative bg-brand-navy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1544333323-16715f33361c?q=80&w=2940&auto=format&fit=crop" 
            alt="Yacht in Mallorca" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy to-transparent"></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-32 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <Anchor className="w-12 h-12 mb-6 text-brand-accent" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-4">
              SAILPALMA
            </h1>
            <p className="text-lg md:text-xl text-gray-300 tracking-wide uppercase font-medium mb-8">
              Campaign Brief <span className="mx-2 text-brand-accent">•</span> Clipur Media
            </p>
            <div className="inline-block rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-6 py-3 text-sm md:text-base font-serif italic text-white/90">
              "This is what life feels like when you escape everything."
            </div>
          </motion.div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 flex items-center gap-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('ugc')}
            className={`py-4 px-2 font-bold text-sm uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'ugc' 
                ? 'border-brand-accent text-brand-navy' 
                : 'border-transparent text-gray-400 hover:text-brand-navy'
            }`}
          >
            UGC Creators
          </button>
          <button
            onClick={() => setActiveTab('clipping')}
            className={`py-4 px-2 font-bold text-sm uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'clipping' 
                ? 'border-brand-accent text-brand-navy' 
                : 'border-transparent text-gray-400 hover:text-brand-navy'
            }`}
          >
            Clipping Editors
          </button>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-24">
        {activeTab === 'ugc' && (
          <>
        {/* 1. Campaign Overview */}
        <CollapsibleSection number="1" title="Campaign Overview" defaultOpen={true}>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4 text-brand-blue">
                <Target className="w-6 h-6" />
                <h3 className="text-xl font-bold">Primary Goal</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Drive bookings, inquiries, and high-intent leads for SailPalma's luxury yacht experiences in Mallorca, Spain.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4 text-brand-blue">
                <Video className="w-6 h-6" />
                <h3 className="text-xl font-bold">Core Narrative</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Sell the <em className="text-brand-navy font-serif font-semibold">feeling</em>, not the boat. This is not a rental — it's a lifestyle moment people will remember forever.
              </p>
            </motion.div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex gap-4 items-start">
            <AlertTriangle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-blue-900 mb-2">Important: UGC Format Only</h4>
              <p className="text-blue-800/80 leading-relaxed">
                All clips are edited from <strong>brand-provided raw footage</strong>. Creators do not need to film. Your job is to add a hook, VO/text overlays, captions, and structure. Make it feel like <em>your</em> personal discovery — not a brand ad.
              </p>
            </div>
          </div>
        </CollapsibleSection>

        {/* 2. Target Audience */}
        <CollapsibleSection number="2" title="Target Audience">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6 text-brand-blue">
              <Users className="w-6 h-6" />
              <h3 className="text-xl font-bold">Who We're Reaching</h3>
            </div>
            <p className="text-gray-600 leading-relaxed mb-8">
              <strong className="text-brand-navy">Ages 25–45.</strong> Affluent travelers — couples, friend groups, and content creators — who are exhausted by routine and motivated by status, aesthetics, FOMO, and the desire for exclusive experiences. They scroll luxury travel content daily and are frustrated by generic package holidays that feel ordinary. They typically research visually-driven experiences on Instagram and TikTok before booking.
            </p>
            <div className="flex flex-wrap gap-3">
              {['✈️ Luxury Travel', '🌊 Summer Lifestyle', '📸 Aesthetic Content', '🥂 Couples & Groups', '🇪🇸 Mediterranean'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm font-medium text-gray-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </CollapsibleSection>

        {/* 3. What to Sell */}
        <CollapsibleSection number="3" title="What to Sell (Value Props)">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 bg-brand-navy text-white font-bold p-4">
              <div className="md:col-span-1">Primary Value Prop</div>
              <div className="md:col-span-2">Secondary Talking Points</div>
            </div>
            <div className="divide-y divide-gray-100">
              {VALUE_PROPS.map((prop, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-3 p-4 hover:bg-gray-50 transition-colors">
                  <div className="md:col-span-1 font-bold text-brand-blue mb-1 md:mb-0">{prop.prop}</div>
                  <div className="md:col-span-2 text-gray-600">{prop.points}</div>
                </div>
              ))}
            </div>
          </div>
        </CollapsibleSection>

        {/* 4. Content Angles */}
        <CollapsibleSection number="4" title="Content Angles">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-center justify-center text-amber-800 font-medium text-center">
            ⚡ Rule: Every clip MUST fit exactly one angle. Do not mix angles. Pick one and commit fully.
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ANGLES.map((angle, idx) => (
              <motion.div 
                key={angle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-brand-accent/50 transition-colors group"
              >
                <span className="inline-block px-3 py-1 bg-brand-navy text-white text-xs font-bold tracking-wider rounded-md mb-4">
                  ANGLE {angle.id} — {angle.tag}
                </span>
                <h4 className="text-lg font-bold text-brand-navy mb-3 group-hover:text-brand-accent transition-colors">
                  {angle.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {angle.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </CollapsibleSection>

        {/* 5. Clip Structure */}
        <CollapsibleSection number="5" title="Clip Structure & Timing Map">
          
          <div className="bg-brand-navy text-white rounded-2xl p-8 mb-8">
            <p className="text-lg text-center font-medium">
              Default Clip Length: <span className="text-brand-accent">25–35 seconds</span>. 
              Goal: <span className="text-brand-accent">70–80%</span> average view duration.<br/>
              <span className="text-gray-300 text-base font-normal mt-2 block">Shorter = easier to hit high retention. Never go past 40s.</span>
            </p>
          </div>

          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            {TIMELINE.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-brand-blue text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-brand-navy">{item.label}</h4>
                    <span className="text-sm font-mono font-semibold text-brand-accent bg-brand-accent/10 px-2 py-1 rounded">{item.time}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CollapsibleSection>

        {/* 6. Hook Bank */}
        <CollapsibleSection number="6" title="Hook Bank">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <h3 className="font-bold text-brand-navy mb-2">Pro Tip:</h3>
            <p className="text-gray-600">Record 3–4 different hook voiceovers over the same footage and tweak pacing + subtitle style = 3–4 unique clips. Swap angles (proof vs. ego vs. escape) = 2–3x more clips from the same raw assets.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-6 flex items-center gap-2">
                <ChevronRight className="text-brand-accent" /> Proof / Results
              </h3>
              <div className="space-y-4">
                <CopyText text="I didn't know life could feel like this." />
                <CopyText text="This is what you're actually working for." />
                <CopyText text="I can't believe this is real." />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-6 flex items-center gap-2">
                <ChevronRight className="text-brand-accent" /> Ego / Status
              </h3>
              <div className="space-y-4">
                <CopyText text="POV: you finally made it." />
                <CopyText text="This is what the good life actually looks like." />
                <CopyText text="Not everyone gets to do this. You should." />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-6 flex items-center gap-2">
                <ChevronRight className="text-brand-accent" /> Escape / Emotion
              </h3>
              <div className="space-y-4">
                <CopyText text="I needed this more than I thought." />
                <CopyText text="No WiFi. No stress. Just this." />
                <CopyText text="You don't need therapy. You need this." />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-6 flex items-center gap-2">
                <ChevronRight className="text-brand-accent" /> Social / FOMO
              </h3>
              <div className="space-y-4">
                <CopyText text="This is how summer should feel." />
                <CopyText text="Your friend group needs to do this." />
                <CopyText text="This is your sign to leave your life for a week." />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-6 flex items-center gap-2">
                <ChevronRight className="text-brand-accent" /> Anti-Category
              </h3>
              <div className="space-y-4">
                <CopyText text="Stop wasting money on resort pools." />
                <CopyText text="This is not a tourist boat." />
                <CopyText text="Everything else felt basic after this." />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-6 flex items-center gap-2">
                <ChevronRight className="text-brand-accent" /> Curiosity / Discovery
              </h3>
              <div className="space-y-4">
                <CopyText text="Wait — this exists in Mallorca??" />
                <CopyText text="This is what freedom actually feels like." />
                <CopyText text="I found a hidden cove off Mallorca and..." />
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* 7. Example Scripts */}
        <CollapsibleSection number="7" title="Example Scripts (Scene-by-Scene)">
          <div className="space-y-8">
            {SCRIPTS.map((script, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-brand-navy p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h3 className="text-white font-bold text-lg">{script.title}</h3>
                  <span className="bg-white/20 text-white text-sm px-3 py-1 rounded-full font-medium backdrop-blur-sm w-fit">
                    Angle: {script.angle}
                  </span>
                </div>
                <div className="divide-y divide-gray-100">
                  {script.scenes.map((scene, sIdx) => (
                    <div key={sIdx} className="p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-8 hover:bg-gray-50 transition-colors">
                      <div className="md:w-32 shrink-0">
                        <div className="font-mono font-bold text-brand-blue mb-1">{scene.time}</div>
                        <div className="text-xs font-bold tracking-wider text-gray-400 uppercase">{scene.label}</div>
                      </div>
                      <div className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: scene.content.replace(/\|/g, '<span class="mx-2 text-gray-300">|</span>').replace(/(VO:|Screen:|Text overlay:|Text:)/g, '<strong class="text-brand-navy">$1</strong>') }} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* 8. Editing Rules */}
        <CollapsibleSection number="8" title="Editing Rules — DO & DON'T">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50/50 border border-green-200 rounded-2xl p-8">
              <h3 className="flex items-center gap-2 text-green-800 font-bold text-xl mb-6">
                <CheckCircle2 className="w-6 h-6" /> DO THIS
              </h3>
              <ul className="space-y-4">
                {[
                  "Fast cuts every 1–2 seconds — no dead screen",
                  "Big, punchy, readable subtitles always on screen",
                  "Show the yacht or ocean in the first 2 seconds",
                  "Use reactions, voice, and text that feel human and unscripted",
                  "Match the platform's native style (TikTok / Reels feel)",
                  "Focus on emotion, movement (wind, water), and human moments",
                  "Optional: add silent aesthetic version OR voiceover version"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-green-900/80">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50/50 border border-red-200 rounded-2xl p-8">
              <h3 className="flex items-center gap-2 text-red-800 font-bold text-xl mb-6">
                <X className="w-6 h-6" /> NEVER DO THIS
              </h3>
              <ul className="space-y-4">
                {[
                  "Start with a talking head or blank screen",
                  "Long static frames or slow sections anywhere in the clip",
                  "Robotic AI voiceover that sounds unnatural",
                  "Over-polished, corporate, scripted ad style",
                  "Mention specs, pricing, or technical details",
                  "Any misleading or unapproved claims",
                  "No CTA at the end — every clip MUST have one"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-red-900/80">
                    <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CollapsibleSection>

        {/* 9. Captions & Pinned Comments */}
        <CollapsibleSection number="9" title="Captions & Pinned Comments">
          
          <div className="space-y-6 mb-12">
            {CAPTIONS.map((caption, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 font-bold text-brand-navy text-sm tracking-wider">
                  {caption.title}
                </div>
                <div className="p-4">
                  <CopyText text={caption.text} />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="flex items-center gap-2 text-xl font-bold text-brand-navy mb-6">
              <MessageCircle className="w-6 h-6 text-brand-accent" /> Pinned Comment Ideas
            </h3>
            <ul className="space-y-4">
              {PINNED_COMMENTS.map((comment, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />
                  <span className="leading-relaxed">{comment.replace(/"/g, '')}</span>
                </li>
              ))}
            </ul>
          </div>
        </CollapsibleSection>

        {/* 10. Unique Output Rule */}
        <CollapsibleSection number="10" title="Unique Output Rule">
          <div className="bg-brand-navy text-white rounded-2xl p-8 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
              <AlertTriangle className="text-brand-accent w-6 h-6" />
              Unique Output Rule
            </h3>
            <p className="text-gray-300 mb-6 font-medium">
              All creators receive the same raw footage. If your clip looks like someone else's — redo it. The algorithm detects near-duplicate content and suppresses it. You must change at least 3 of these every time:
            </p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-gray-300 text-sm">
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Hook line (different opening VO or text)</div>
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> First text on screen</div>
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Pacing (faster or slower cuts)</div>
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Sequence order of shots used</div>
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Subtitle style (font, color, size, animation)</div>
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Sounds and music choice</div>
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> CTA wording</div>
              <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Chosen angle (proof vs. ego vs. escape)</div>
            </div>
          </div>
        </CollapsibleSection>

        {/* 11. Pre-Submit Checklist */}
        <CollapsibleSection number="11" title="Pre-Submit Checklist">
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 border-b border-gray-100 p-6 flex items-center justify-between sticky top-0 z-20">
              <div>
                <h3 className="font-bold text-brand-navy">Final Review</h3>
                <p className="text-sm text-gray-500">Check off items before submitting your clip.</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-500">{checkedItems.size} of {CHECKLIST.length}</span>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-brand-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {CHECKLIST.map((item, idx) => {
                const isChecked = checkedItems.has(idx);
                return (
                  <label 
                    key={idx} 
                    className={`flex items-start gap-4 p-5 cursor-pointer transition-colors hover:bg-gray-50 ${isChecked ? 'bg-gray-50/50' : ''}`}
                  >
                    <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                      <input 
                        type="checkbox" 
                        className="peer sr-only"
                        checked={isChecked}
                        onChange={() => toggleCheck(idx)}
                      />
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${isChecked ? 'bg-brand-blue border-brand-blue' : 'border-gray-300 bg-white peer-hover:border-brand-blue'}`}>
                        <Check className={`w-4 h-4 text-white transition-transform ${isChecked ? 'scale-100' : 'scale-0'}`} strokeWidth={3} />
                      </div>
                    </div>
                    <span className={`text-gray-700 transition-all ${isChecked ? 'line-through text-gray-400' : ''}`}>
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </CollapsibleSection>
          </>
        )}

        {activeTab === 'clipping' && (
          <>
            {/* 1. Role & Inputs */}
            <CollapsibleSection number="1" title="Role & Inputs" defaultOpen={true}>
              <div className="bg-brand-navy text-white rounded-2xl p-8 mb-8 shadow-lg">
                <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
                  <Scissors className="w-6 h-6 text-brand-accent" />
                  Your Mission
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  You will receive a <strong>Google Drive folder</strong> with raw UGC footage: talking clips, lifestyle moments on the yacht, water shots, reaction videos, and B-roll from @officialsailpalma.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  <strong>Your Job:</strong> Turn this into 25–35s vertical UGC clips for TikTok, Reels, and Shorts by editing, adding hooks, subtitles, and CTAs. <em>No new shooting.</em> Use the same timing map (0–2s hook, 2–6s problem, 6–20s proof, 20–28s value, 28–35s CTA).
                </p>
              </div>
            </CollapsibleSection>

            {/* 2. Hard Constraints & Workflow */}
            <CollapsibleSection number="2" title="Hard Constraints & Workflow">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Hard Constraints */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="flex items-center gap-3 text-xl font-bold text-brand-navy mb-6">
                    <Smartphone className="w-6 h-6 text-brand-blue" /> Hard Constraints
                  </h3>
                  <ul className="space-y-4 text-gray-600">
                    <li className="flex items-start gap-3"><Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" /> <strong>Platforms:</strong> TikTok, Instagram Reels, YouTube Shorts.</li>
                    <li className="flex items-start gap-3"><Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" /> <strong>Format:</strong> 9:16 vertical, 1080×1920.</li>
                    <li className="flex items-start gap-3"><Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" /> <strong>Length:</strong> 25–35 seconds.</li>
                    <li className="flex items-start gap-3"><Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" /> SailPalma’s yacht/ocean must be visible within the first 2 seconds.</li>
                    <li className="flex items-start gap-3"><Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" /> Big, punchy subtitles on screen at all times.</li>
                    <li className="flex items-start gap-3"><Check className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" /> No logos of other brands, no mention of prices, specs, or technical details. Focus purely on emotion.</li>
                  </ul>
                </div>

                {/* Workflow */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="flex items-center gap-3 text-xl font-bold text-brand-navy mb-6">
                    <ListChecks className="w-6 h-6 text-brand-blue" /> What You Actually Do
                  </h3>
                  <ul className="space-y-4 text-gray-600">
                    <li className="flex items-start gap-3"><div className="w-6 h-6 rounded-full bg-brand-light text-brand-navy flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">1</div> Pick the strongest 3–5 shots from the UGC folder for each clip.</li>
                    <li className="flex items-start gap-3"><div className="w-6 h-6 rounded-full bg-brand-light text-brand-navy flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">2</div> Choose ONE angle (Proof / Ego / Escape / FOMO / Anti-Category / Curiosity) and stick to it.</li>
                    <li className="flex items-start gap-3"><div className="w-6 h-6 rounded-full bg-brand-light text-brand-navy flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">3</div> Write / record a hook VO or text that fits that angle.</li>
                    <li className="flex items-start gap-3"><div className="w-6 h-6 rounded-full bg-brand-light text-brand-navy flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">4</div> Layer in fast cuts every 1–2 seconds, add music, ambient sound, and subtitles.</li>
                    <li className="flex items-start gap-3"><div className="w-6 h-6 rounded-full bg-brand-light text-brand-navy flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">5</div> Add a clear booking CTA at the end (book link, DM @officialsailpalma, "link in bio").</li>
                  </ul>
                </div>
              </div>
            </CollapsibleSection>

            {/* 3. DO / DON'T for Clippers */}
            <CollapsibleSection number="3" title="Editing Rules — DO & DON'T">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-green-50/50 border border-green-200 rounded-2xl p-8">
                  <h3 className="flex items-center gap-2 text-green-800 font-bold text-xl mb-6">
                    <CheckCircle2 className="w-6 h-6" /> CLIPPER DOs
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-green-900/80"><Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> Use only approved SailPalma UGC assets</li>
                    <li className="flex items-start gap-3 text-green-900/80"><Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> Match platform-native pacing</li>
                    <li className="flex items-start gap-3 text-green-900/80"><Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> Use tasteful transitions</li>
                    <li className="flex items-start gap-3 text-green-900/80"><Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> Keep colour grading consistent and luxury</li>
                  </ul>
                </div>
                <div className="bg-red-50/50 border border-red-200 rounded-2xl p-8">
                  <h3 className="flex items-center gap-2 text-red-800 font-bold text-xl mb-6">
                    <X className="w-6 h-6" /> CLIPPER DON'Ts
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-red-900/80"><X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" /> Add stock footage that breaks the SailPalma look</li>
                    <li className="flex items-start gap-3 text-red-900/80"><X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" /> Over-use heavy filters</li>
                    <li className="flex items-start gap-3 text-red-900/80"><X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" /> Use robotic AI voice</li>
                    <li className="flex items-start gap-3 text-red-900/80"><X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" /> Show crowded party-boat vibes</li>
                    <li className="flex items-start gap-3 text-red-900/80"><X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" /> Mention prices / discounts / guarantees</li>
                  </ul>
                </div>
              </div>
            </CollapsibleSection>

            {/* 4. Mini-Bank */}
            <CollapsibleSection number="4" title="Hook & Caption Mini-Bank">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-serif font-bold text-brand-navy mb-4 flex items-center gap-2">
                      <ChevronRight className="text-brand-accent" /> Clipper Hooks
                    </h4>
                    <div className="space-y-3">
                      <CopyText text="I didn't know life could feel like this." />
                      <CopyText text="This is what you're working for." />
                      <CopyText text="POV: you finally made it." />
                      <CopyText text="You don't need therapy, you need this." />
                      <CopyText text="Stop wasting money on resort pools." />
                      <CopyText text="This is how summer should feel." />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-brand-navy mb-4 flex items-center gap-2">
                      <ChevronRight className="text-brand-accent" /> Clipper Captions
                    </h4>
                    <div className="space-y-3">
                      <CopyText text="i didn't know i needed this until i was already out there. no stress, just clear water and a private deck. sailpalma is genuinely something else. link in bio to book yours." />
                      <CopyText text="this is what you're actually working for. a private yacht, mallorca's coastline, and literally nothing on the agenda. @officialsailpalma handled everything. dm them or hit the link in bio." />
                      <CopyText text="your friend group needs to stop planning boring trips. this summer we did mallorca on a private yacht and i'm still not over it. book before it fills up — link in bio 🌊" />
                    </div>
                  </div>
                </div>
              </div>
            </CollapsibleSection>

            {/* 5. Unique Output Rule for Clippers */}
            <CollapsibleSection number="5" title="Unique Output Rule">
              <div className="bg-brand-navy text-white rounded-2xl p-8 shadow-lg relative overflow-hidden mb-24">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <AlertTriangle className="text-brand-accent w-6 h-6" />
                  Unique Output Rule (Clippers)
                </h3>
                <p className="text-gray-300 mb-6 font-medium">
                  All clippers get the same UGC folder, so each final clip must feel unique. Every editor must change at least 3 of the following:
                </p>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-gray-300 text-sm">
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Hook line</div>
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> First text on screen</div>
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Shot order</div>
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Pacing</div>
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Subtitle style</div>
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Music choice</div>
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> CTA wording</div>
                  <div className="flex items-center gap-2"><Circle className="w-2 h-2 fill-brand-accent text-brand-accent" /> Chosen angle</div>
                </div>
              </div>
            </CollapsibleSection>
          </>
        )}

      </main>

      <footer className="bg-brand-navy py-8 text-center text-gray-400 text-sm border-t border-white/10">
        <p>SailPalma UGC Campaign Brief • Managed by Clipur Media • @officialsailpalma</p>
      </footer>
    </div>
  );
}
