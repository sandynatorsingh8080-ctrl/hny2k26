import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, X, Wand2, Ghost, Heart, Tv, Sparkles, FolderOpen, ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const images = [
    import.meta.env.BASE_URL + 'images/p1.png',
    import.meta.env.BASE_URL + 'images/p2.png',
    import.meta.env.BASE_URL + 'images/p3.png',
    import.meta.env.BASE_URL + 'images/p4.png',
];

const kDramaEpisodes = [
    { title: "The Beginning", image: images[0] },
    { title: "Plot Twist", image: images[1] },
    { title: "Main Character", image: images[2] },
    { title: "Happy Ending", image: images[3] },
];

export default function MainInterface() {
    const [showCollage, setShowCollage] = useState(false);
    const [wishSequenceState, setWishSequenceState] = useState<'idle' | 'intro' | 'magic' | 'final'>('idle');
    const [isMuted, setIsMuted] = useState(false);
    const [showSplash, setShowSplash] = useState(true); // New Splash State
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Reveal State
    const [activeReveal, setActiveReveal] = useState<{
        img?: string,
        msg: string,
        theme: string,
        mysteryTitle?: string,
        type: 'horror' | 'magic' | 'stranger' | 'kdrama',
        mode: 'box' | 'instant'
    } | null>(null);
    const [isBoxOpen, setIsBoxOpen] = useState(false);

    const handleStart2026 = () => {
        setWishSequenceState('intro');
        // Ensure music plays if it wasn't already
        // This logic is now handled by the splash screen click
    };

    // Splash Screen Click Handler (The Magic Key)
    const handleSplashClick = () => {
        setShowSplash(false);
        if (audioRef.current) {
            audioRef.current.play()
                .then(() => setIsMuted(false))
                .catch(e => console.error("Play failed", e));
        }
    };

    // Audio Setup
    useEffect(() => {
        // User manually added this file. Ensure it exists in /public/hp_theme.mp3
        const audioPath = import.meta.env.BASE_URL + 'hp_theme.mp3';
        const audio = new Audio(audioPath);
        audio.loop = true;
        audio.volume = 0.6;
        audioRef.current = audio;

        // The autoplay logic is now handled by the splash screen click
        // We initialize the audio here, but don't attempt to play it until user interaction.

        return () => {
            audio.pause();
            audioRef.current = null;
        }
    }, []);

    const toggleMute = () => {
        if (audioRef.current) {
            if (isMuted) {
                audioRef.current.play();
                setIsMuted(false);
            } else {
                audioRef.current.pause();
                setIsMuted(true);
            }
        }
    }

    // Sequence Controller
    useEffect(() => {
        if (wishSequenceState === 'intro') {
            const timer = setTimeout(() => setWishSequenceState('magic'), 2500);
            return () => clearTimeout(timer);
        }
        if (wishSequenceState === 'magic') {
            const timer = setTimeout(() => setWishSequenceState('final'), 2500);
            return () => clearTimeout(timer);
        }
    }, [wishSequenceState]);


    const openReveal = (reveal: any) => {
        setActiveReveal(reveal);
        setIsBoxOpen(reveal.mode === 'instant');
    }

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white overflow-x-hidden pb-safe">

            {/* SPLASH SCREEN OVERLAY */}
            <AnimatePresence>
                {showSplash && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center cursor-pointer"
                        onClick={handleSplashClick}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="text-center space-y-6"
                        >
                            <h1 className="text-[#E50914] text-5xl md:text-7xl font-black tracking-tighter drop-shadow-2xl">
                                PRABHFLIX
                            </h1>
                            <p className="text-gray-400 text-sm uppercase tracking-[0.3em] font-medium animate-pulse">
                                Tap to Enter 2026
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-40 bg-gradient-to-b from-black/90 to-transparent p-4 flex items-center justify-between backdrop-blur-sm">
                <h1 className="text-[#E50914] text-xl font-bold tracking-tighter cursor-pointer">PRABHFLIX</h1>
                <div className="flex items-center gap-4 text-white">
                    <button onClick={toggleMute} className="p-2 hover:bg-white/10 rounded-full transition">
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center font-bold text-sm shadow-lg">P</div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative h-[100dvh] w-full flex flex-col justify-end pb-20 md:pb-32">
                <div className="absolute inset-0">
                    <img
                        src={images[0]}
                        alt="Hero"
                        className="w-full h-full object-cover object-top opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#141414]" />
                </div>

                <div className="relative z-10 px-6 md:px-12 max-w-3xl space-y-4">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="flex items-center gap-2 mb-2"
                    >
                        <span className="text-[#E50914] font-bold text-4xl tracking-tighter drop-shadow-lg">N</span>
                        <span className="text-gray-200 tracking-[0.2em] text-xs font-bold uppercase">Original Series</span>
                    </motion.div>

                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-black leading-none drop-shadow-2xl text-white tracking-tight"
                    >
                        HAPPY<br />NEW YEAR<br />PRABHLEEN<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E50914] to-red-600">2026</span>
                    </motion.h1>

                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-200 text-lg md:text-xl font-medium drop-shadow-md max-w-xl leading-relaxed"
                    >
                        Starring <strong>Prabhleen Kaur</strong>.
                        <br />
                        Fan of <strong>Horror & Crime</strong>. Likes the <strong>Conjuring Universe</strong>, <strong>Stranger Things</strong>, <strong>K-Dramas</strong>, <strong>Harry Potter</strong>, and more.
                        <br />
                        <span className="text-sm text-gray-400 mt-2 block">98% Match • 2026 • Limited Series</span>
                    </motion.p>

                    <div className="flex gap-2 flex-wrap text-xs md:text-sm font-bold uppercase tracking-widest text-[#E50914]/80 mt-2">
                        <span className="border border-[#E50914]/30 px-2 py-1 rounded">Horror</span>
                        <span className="border border-[#E50914]/30 px-2 py-1 rounded">K-Drama</span>
                        <span className="border border-[#E50914]/30 px-2 py-1 rounded">Crime</span>
                        <span className="border border-[#E50914]/30 px-2 py-1 rounded">Magic</span>
                    </div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-center gap-3 pt-6"
                    >
                        <button
                            onClick={handleStart2026}
                            className="bg-white text-black px-8 py-3 rounded-lg flex items-center gap-2 font-bold hover:bg-gray-200 transition active:scale-95 shadow-xl w-full md:w-auto justify-center"
                        >
                            <Play className="fill-black w-5 h-5" /> Play 2026
                        </button>
                        <button
                            onClick={() => setShowCollage(true)}
                            className="bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-lg flex items-center gap-2 font-bold hover:bg-white/30 transition active:scale-95 w-full md:w-auto justify-center"
                        >
                            <Info className="w-5 h-5" /> Gallery
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Immersive Fandom Sections - SIMPLIFIED LAYOUT */}
            <div className="relative z-10 bg-[#141414] border-t border-white/10 overflow-hidden">

                {/* 1. HORROR SECTION */}
                <FandomSection
                    icon={<Ghost className="w-6 h-6" />}
                    title="The Conjuring Universe"
                    subtitle="Click to unseal the Case Files..."
                    quote='"Miss me?" - Valak'
                    bg="bg-gradient-to-br from-black via-red-950/20 to-black"
                    image="https://placehold.co/600x800/000/660000?text=Valak"
                >
                    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-8 px-4 w-full justify-start md:justify-center">
                        <StoryCard
                            title="The Nun"
                            image="https://placehold.co/300x400/220000/red?text=The+Nun"
                            onClick={() => openReveal({
                                img: images[2],
                                msg: "We checked the prophecy... The bad vibes? You're having 'Nun' of them. ✝️",
                                theme: "red",
                                mysteryTitle: "HOLY PROOF",
                                type: 'horror',
                                mode: 'box'
                            })}
                        />
                        <StoryCard
                            title="Hide & Clap"
                            image="https://placehold.co/300x400/220000/red?text=Hide+%26+Clap"
                            onClick={() => openReveal({
                                img: images[0],
                                msg: "👏 Clap! You caught the good vibes! No ghosts here, just a year full of wins. 🏆",
                                theme: "red",
                                mysteryTitle: "FOUND IT!",
                                type: 'horror',
                                mode: 'box'
                            })}
                        />
                        <StoryCard
                            title="Sealed Prophecy"
                            image="https://placehold.co/300x400/220000/red?text=Prophecy"
                            onClick={() => openReveal({
                                img: images[1],
                                msg: "The spirits have spoken... Clear skies, great shows, and endless wins ahead! ✨",
                                theme: "red",
                                mysteryTitle: "PROPHECY 2026",
                                type: 'horror',
                                mode: 'box'
                            })}
                        />
                    </div>
                </FandomSection>

                {/* 2. HARRY POTTER SECTION */}
                <FandomSection
                    icon={<Wand2 className="w-6 h-6" />}
                    title="Hogwarts"
                    subtitle="Tap the floating spells to cast!"
                    quote='"Happiness can be found..."'
                    bg="bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-black"
                    image="https://placehold.co/600x800/1a1a2e/f5cb5c?text=Hogwarts"
                >
                    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-8 px-4 w-full justify-start md:justify-center h-[350px] items-center">
                        <FloatingCard
                            delay={0}
                            title="Lumos!"
                            image="https://placehold.co/300x400/1a1a2e/f5cb5c?text=Lumos"
                            onClick={() => openReveal({
                                img: images[3],
                                msg: "You lit up the room! ✨ (A true wizard move).",
                                theme: "blue",
                                type: 'magic',
                                mode: 'instant'
                            })}
                        />
                        <FloatingCard
                            delay={1}
                            title="Alohomora!"
                            image="https://placehold.co/300x400/1a1a2e/f5cb5c?text=Alohomora"
                            onClick={() => openReveal({
                                img: images[0],
                                msg: "Unlocked: Unlimited Success for 2026! 🗝️",
                                theme: "blue",
                                type: 'magic',
                                mode: 'instant'
                            })}
                        />
                        <FloatingCard
                            delay={2}
                            title="Accio!"
                            image="https://placehold.co/300x400/1a1a2e/f5cb5c?text=Accio"
                            onClick={() => openReveal({
                                img: images[1],
                                msg: "Summoned: Good Vibes Only! 🧹",
                                theme: "blue",
                                type: 'magic',
                                mode: 'instant'
                            })}
                        />
                    </div>
                </FandomSection>

                {/* 3. STRANGER THINGS SECTION */}
                <FandomSection
                    icon={<Tv className="w-6 h-6" />}
                    title="Stranger Things"
                    subtitle="A Note from the Director"
                    quote='"Friends Don&apos;t Lie"'
                    bg="bg-gradient-to-br from-black via-purple-900/20 to-black"
                    image="https://placehold.co/600x800/111/E50914?text=Stranger+Things"
                >
                    <div className="w-full flex justify-center px-4">
                        <div className="bg-[#e4e4e7] text-black w-full max-w-lg p-6 md:p-8 rounded-sm shadow-xl border-l-8 border-red-600 relative overflow-hidden font-serif">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Tv className="w-32 h-32" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-black uppercase mb-4 text-[#E50914] tracking-widest border-b-2 border-black/10 pb-2">
                                Confession
                            </h3>
                            <p className="text-base md:text-lg leading-relaxed font-bold text-gray-800">
                                "Okay, I confess... I still haven't watched it. 🙈
                                <br /><br />
                                But I trust your taste implicitly. If you say it's legendary, then it is 11/10.
                                <br /><br />
                                (I promise I'll catch up in 2026! Don't feed me to the Demogorgon please!)"
                            </p>
                            <div className="mt-8 flex justify-between items-end">
                                <div className="text-sm font-mono text-gray-500">DATE: 01-01-2026</div>
                                <div className="text-xl font-script text-red-600 -rotate-6">Happy New Year!</div>
                            </div>
                        </div>
                    </div>
                </FandomSection>

                {/* 4. K-DRAMA SECTION */}
                <FandomSection
                    icon={<Heart className="w-6 h-6" />}
                    title="K-Drama Universe"
                    subtitle="Main Character Energy."
                    quote='"Saranghae"'
                    bg="bg-gradient-to-br from-black via-pink-900/20 to-black"
                    image="https://placehold.co/600x800/FFB7B2/000?text=K-Drama"
                >
                    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-8 px-4 w-full justify-start md:justify-center">
                        {kDramaEpisodes.map((episode, i) => (
                            <PhotoCard
                                key={i}
                                title={`Episode ${i + 1}`}
                                subtitle={episode.title}
                                image={episode.image}
                            />
                        ))}
                    </div>
                </FandomSection>

                {/* FOOTER */}
                <div className="py-12 bg-black flex items-center justify-center text-gray-500 font-bold text-sm p-4 text-center tracking-wide border-t border-white/10">
                    Made with just the little things I got to know about you till now. :)
                </div>

            </div>

            {/* REVEAL MODAL */}
            {activeReveal && (
                <div
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300"
                    onClick={() => setActiveReveal(null)}
                >
                    <div
                        className="relative w-full max-w-sm animate-in zoom-in-95 duration-300"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="absolute -top-12 right-0 text-white/50 hover:text-white" onClick={() => setActiveReveal(null)}>
                            <X className="w-8 h-8" />
                        </button>

                        {/* The Box / Closed State (Only for Horror/Box Mode) */}
                        {!isBoxOpen && activeReveal.mode === 'box' ? (
                            <motion.div
                                className={`bg-[#1a1a1a] rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-6 aspect-[3/4] cursor-pointer hover:bg-[#222] transition-colors border-2 border-red-900 border-dashed relative overflow-hidden`}
                                onClick={() => setIsBoxOpen(true)}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
                                <FolderOpen className="w-20 h-20 text-red-600 mb-2 animate-pulse" />
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold text-white uppercase tracking-widest">{activeReveal.mysteryTitle}</h3>
                                    <p className="text-red-400/80 text-sm mt-2 font-mono">CONFIDENTIAL // TOP SECRET</p>
                                    <p className="text-gray-500 text-xs mt-4">Tap to Unseal Evidence</p>
                                </div>
                            </motion.div>
                        ) : (
                            /* The Reveal / Open State */
                            <ShowReveal activeReveal={activeReveal} />
                        )}
                    </div>
                </div>
            )}

            {/* Collage Modal */}
            {showCollage && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300"
                    onClick={() => setShowCollage(false)}
                >
                    <div className="relative max-w-2xl w-full h-full md:h-auto overflow-y-auto grid grid-cols-2 gap-4 p-4 content-center">
                        <button className="fixed top-4 right-4 text-white bg-white/10 rounded-full p-2 z-50 backdrop-blur-md">
                            <X className="w-6 h-6" />
                        </button>
                        {images.map((src, i) => (
                            <div key={i} className="rounded-xl overflow-hidden shadow-2xl border border-white/10 group">
                                <img src={src} className="w-full h-full object-cover bg-zinc-900 aspect-[3/4]" loading="lazy" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* PLAY 2026 SEQUENTIAL ANIMATION */}
            <AnimatePresence>
                {wishSequenceState !== 'idle' && (
                    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden">

                        {/* 1. CINEMATIC INTRO */}
                        {wishSequenceState === 'intro' && (
                            <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="text-center relative z-10 flex flex-col items-center"
                            >
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 1 }}
                                    className="text-[#E50914] font-black text-5xl tracking-tighter mb-4"
                                >
                                    PRABHFLIX
                                </motion.div>
                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-white font-medium tracking-[0.3em] text-sm uppercase"
                                >
                                    Presents a New Season
                                </motion.p>
                            </motion.div>
                        )}

                        {/* 2. MAGIC TRANSITION */}
                        {wishSequenceState === 'magic' && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.2, 1], opacity: 1 }} exit={{ scale: 1.5, opacity: 0 }}
                                className="text-center relative"
                            >
                                <div className="absolute inset-0 bg-blue-500/20 blur-[100px] animate-pulse pointer-events-none" />
                                <Sparkles className="w-32 h-32 text-yellow-300 mx-auto drop-shadow-[0_0_50px_rgba(252,211,77,0.8)] animate-spin-slow" />
                                <h2 className="text-white font-serif text-4xl mt-8 font-bold tracking-tight drop-shadow-lg">
                                    Wishes Loading...
                                </h2>
                            </motion.div>
                        )}

                        {/* 3. FINAL WISH SCREEN */}
                        {wishSequenceState === 'final' && (
                            <motion.div
                                initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                                className="w-full h-full flex flex-col items-center justify-center p-6 relative"
                            >
                                {/* Background Elements */}
                                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                                    <div className="absolute top-10 left-10 w-2 h-2 bg-yellow-400 rounded-full animate-ping" />
                                    <div className="absolute top-20 right-20 w-3 h-3 bg-blue-400 rounded-full animate-ping delay-75" />
                                    <div className="absolute bottom-10 left-1/3 w-2 h-2 bg-red-400 rounded-full animate-ping delay-150" />
                                </div>

                                {/* Main Card */}
                                <div className="bg-[#1a1a1a] border border-white/10 p-8 md:p-12 rounded-3xl max-w-lg w-full text-center shadow-2xl relative overflow-hidden ring-1 ring-white/10">
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10" />

                                    <motion.div
                                        initial={{ scale: 0.8, rotate: -10 }} animate={{ scale: 1, rotate: 0 }}
                                        className="w-24 h-24 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.4)]"
                                    >
                                        <Sparkles className="w-12 h-12 text-white" />
                                    </motion.div>

                                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
                                        HAPPY NEW YEAR<br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200">2026</span>
                                    </h2>

                                    <div className="space-y-4 text-gray-200 text-lg leading-relaxed mb-8 font-medium">
                                        <p>
                                            Dear <strong>Prabhleen</strong>,
                                        </p>
                                        <p>
                                            Wishing you and your family a beautiful year ahead filled with happiness, health, and prosperity.
                                        </p>
                                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                            May 2026 be your best season yet. <br />
                                            Full of endless joy, cherished memories, and magical success!
                                        </p>

                                        <button
                                            onClick={() => setWishSequenceState('idle')}
                                            className="relative z-50 bg-white text-black font-bold py-3 px-8 rounded-full flex items-center gap-2 mx-auto hover:bg-gray-200 transition active:scale-95 shadow-lg group cursor-pointer"
                                        >
                                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back to Home
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                    </div>
                )}
            </AnimatePresence>

        </div>
    );
}

// Subcomponents

function ShowReveal({ activeReveal }: any) {
    const isMagic = activeReveal.type === 'magic';
    const isStranger = activeReveal.type === 'stranger';

    return (
        <motion.div
            initial={isMagic ? { scale: 0.8, rotate: 10 } : { opacity: 0, y: 20 }}
            animate={isMagic ? { scale: 1, rotate: 0 } : { opacity: 1, y: 0 }}
            className={`bg-[#1a1a1a] rounded-3xl overflow-hidden shadow-2xl border aspect-[3/4] relative group
                 ${isMagic ? 'border-yellow-500/30 shadow-yellow-500/20' : 'border-white/10'}
            `}
        >
            <img src={activeReveal.img} className={`w-full h-full object-cover ${isStranger ? 'animate-pulse' : ''}`} />

            {isMagic && (
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent mix-blend-overlay pointer-events-none">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50" />
                </div>
            )}

            <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8`}>
                <p className="text-white font-bold text-center text-xl leading-snug drop-shadow-lg">
                    {activeReveal.msg}
                </p>
            </div>
        </motion.div>
    )
}

function FandomSection({ icon, title, subtitle, quote, bg, image, children }: any) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
            className={`min-h-[80vh] flex flex-col items-center justify-center py-16 md:py-24 text-center relative ${bg} border-b border-white/5 space-y-8`}
        >
            {/* Background Image Accent - No filters for mobile performance */}
            <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
                <img src={image} className="w-full h-full object-cover" loading="lazy" />
            </div>

            <div className="relative z-10 max-w-2xl px-6 space-y-4">
                <div className={`w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
                    {icon}
                </div>

                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-serif">{title}</h2>
                <p className="text-gray-300 text-xs md:text-sm uppercase tracking-widest font-bold">{subtitle}</p>
                <p className="text-xl md:text-2xl text-gray-400 italic font-light pt-2 pb-6">
                    {quote}
                </p>
            </div>

            {/* Interactive Cards Container */}
            <div className="relative z-10 w-full">
                {children}
            </div>
        </motion.div>
    );
}

function StoryCard({ title, image, onClick }: any) {
    return (
        <motion.div
            className="flex-none w-[160px] md:w-[200px] aspect-[2/3] bg-zinc-800 rounded-xl relative overflow-hidden cursor-pointer shadow-lg group border border-white/5 will-change-transform"
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
        >
            <img src={image} alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-300 pointer-events-none" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4">
                <p className="text-white font-bold text-sm text-center">{title}</p>
                <p className="text-[10px] text-gray-400 text-center uppercase mt-1">Tap/Click</p>
            </div>
        </motion.div>
    )
}

function FloatingCard({ title, image, onClick, delay }: any) {
    return (
        <motion.div
            className="flex-none w-[160px] md:w-[200px] aspect-[2/3] bg-zinc-800 rounded-xl relative overflow-hidden cursor-pointer shadow-lg group border border-blue-500/20 will-change-transform"
            animate={{
                y: [0, -8, 0],
            }}
            transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay
            }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
        >
            <img src={image} alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-300 pointer-events-none" loading="lazy" />
            <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-blue-500/0 transition" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4">
                <p className="text-white font-bold text-sm text-center font-serif text-blue-200">{title}</p>
            </div>
        </motion.div>
    )
}

function PhotoCard({ title, subtitle, image }: any) {
    return (
        <motion.div
            className="flex-none w-[200px] md:w-[240px] aspect-[3/4] bg-zinc-900 rounded-lg relative overflow-hidden shadow-2xl group border border-white/5"
            whileTap={{ scale: 0.98 }}
        >
            <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 backdrop-blur-md p-3 border-t border-white/10">
                <p className="text-gray-400 font-bold text-xs uppercase tracking-wider mb-1">{title}</p>
                <p className="text-white font-medium text-sm leading-tight">{subtitle}</p>
            </div>
        </motion.div>
    )
}
