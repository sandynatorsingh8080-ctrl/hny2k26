import { motion, type Variants } from 'framer-motion';
import { useEffect, useState } from 'react';

interface IntroProps {
    onComplete: () => void;
}

export default function Intro({ onComplete }: IntroProps) {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShow(false);
            setTimeout(onComplete, 1000); // Wait for exit animation
        }, 4500); // Duration of intro
        return () => clearTimeout(timer);
    }, [onComplete]);

    // ST style letters zooming in
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.5,
            }
        },
        exit: {
            opacity: 0,
            scale: 2,
            transition: { duration: 1 }
        }
    };

    const letter: Variants = {
        hidden: { opacity: 0, scale: 5, y: -50 },
        show: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    if (!show) return <div className="fixed inset-0 bg-black z-50 transition-opacity duration-1000 opacity-0 pointer-events-none" />;

    return (
        <motion.div
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={container}
        >
            <div className="relative">
                {/* Top Glow/Grain if simple, or just text for now */}

                <motion.div className="flex flex-col items-center gap-4">
                    <div className="flex gap-2 sm:gap-4">
                        {"HAPPY NEW YEAR".split("").map((char, i) => (
                            <motion.span
                                key={i}
                                variants={letter}
                                className="stranger-text text-4xl sm:text-7xl font-bold tracking-widest"
                            >
                                {char}
                            </motion.span>
                        ))}
                    </div>

                    <div className="flex gap-2 sm:gap-4 mt-4">
                        {"PRABHLEEN".split("").map((char, i) => (
                            <motion.span
                                key={i}
                                variants={letter}
                                className="stranger-text text-4xl sm:text-7xl font-bold tracking-widest text-[#E43F3F]"
                                style={{
                                    animationDelay: `${i * 0.1}s`,
                                }}
                            >
                                {char}
                            </motion.span>
                        ))}
                    </div>
                    <div className="flex gap-2 sm:gap-4 mt-6">
                        {"2026".split("").map((char, i) => (
                            <motion.span
                                key={i}
                                variants={letter}
                                className="stranger-text text-5xl sm:text-8xl font-bold tracking-widest"
                            >
                                {char}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* The red bars */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1.5 }}
                    className="absolute top-[-20px] left-0 right-0 h-[2px] bg-[#E43F3F] stranger-bar"
                />
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1.5 }}
                    className="absolute bottom-[-20px] left-0 right-0 h-[2px] bg-[#E43F3F] stranger-bar"
                />
            </div>

            {/* Sound reminder or just visual */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 3 }}
                className="absolute bottom-10 text-white text-xs tracking-[0.5em] font-sans"
            >
                A NETFLIX ORIGINAL WISH
            </motion.p>
        </motion.div>
    );
}
