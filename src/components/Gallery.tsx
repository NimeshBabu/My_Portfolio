"use client"

import React, { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react"
import Link from "next/link"
import { galleryItems, featuredGalleryItems } from "@/data/galleryData"

export default function Gallery() {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

    // Landing page displays 2 items from other designs with 1 recent item in the middle
    const featuredItems = featuredGalleryItems

    // Handle Lightbox navigation
    const handlePrev = useCallback(() => {
        if (selectedIndex === null) return
        const newIndex = selectedIndex === 0 ? featuredItems.length - 1 : selectedIndex - 1
        setSelectedIndex(newIndex)
    }, [selectedIndex, featuredItems])

    const handleNext = useCallback(() => {
        if (selectedIndex === null) return
        const newIndex = selectedIndex === featuredItems.length - 1 ? 0 : selectedIndex + 1
        setSelectedIndex(newIndex)
    }, [selectedIndex, featuredItems])

    const handleClose = () => {
        setSelectedIndex(null)
    }

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (selectedIndex === null) return
            if (e.key === "ArrowLeft") handlePrev()
            if (e.key === "ArrowRight") handleNext()
            if (e.key === "Escape") handleClose()
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [selectedIndex, handlePrev, handleNext])

    // Prevent body scroll when lightbox is open
    useEffect(() => {
        if (selectedIndex !== null) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }
        return () => {
            document.body.style.overflow = "unset"
        }
    }, [selectedIndex])

    return (
        <section id="gallery" className="py-16 md:py-24 px-6 md:px-10 w-full text-white">
            <div className="max-w-7xl mx-auto">
                
                {/* HEADER ROW */}
                <div className="flex flex-col text-center md:text-left md:flex-row md:items-end md:justify-between mb-16 gap-8">
                    <div>
                        <h2
                            className="font-tanker text-4xl text-center md:text-left md:text-6xl tracking-wide bg-clip-text text-transparent leading-tight"
                            style={{
                                backgroundImage:
                                    "linear-gradient(0deg, rgba(99, 111, 164, 0.5) 0%, rgb(232, 203, 192) 80.7661%)",
                            }}
                        >
                            Graphic Showcase
                        </h2>
                        <p className="text-gray-400 mt-4 text-center md:text-left font-space max-w-md text-base md:text-lg tracking-wide">
                            A curated selection of poster designs, social media branding, and creative artwork.
                        </p>
                    </div>

                    {/* View All Button */}
                    <div className="flex items-end justify-center md:justify-end">
                        <Link href="/graphic-design">
                            <div className="relative inline-block group">
                                {/* SVG Decorative Accent */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="29"
                                    height="27"
                                    fill="none"
                                    className="absolute -top-5 -right-6 pointer-events-none group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300"
                                >
                                    <path
                                        stroke="#F9D34C"
                                        strokeLinecap="round"
                                        strokeWidth="3"
                                        d="M9.06 17.3c.084-1.992 3.262-3.654 4.461-4.963a145.227 145.227 0 0 1 5.708-5.896c1.038-1.012 2.874-2.345 3.018-3.823m-8.392 22.144c4.297-.43 8.438-1.897 12.804-1.897M2 2v9.958"
                                    />
                                </svg>

                                {/* Button */}
                                <button className="px-7 py-3 rounded-2xl bg-yellow-400 text-black font-space font-medium tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_40px_rgba(250,204,21,0.35)] active:scale-95">
                                    View All Designs
                                </button>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* FEATURED MASONRY GRID */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
                    {featuredItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-[2rem] border border-white/10 bg-[#24232A]/40 backdrop-blur-sm p-4 hover:border-yellow-400/40 hover:-translate-y-1.5 transition-all duration-500 shadow-xl"
                            onClick={() => setSelectedIndex(index)}
                        >
                            {/* Image Container */}
                            <div className="relative overflow-hidden rounded-[1.5rem] bg-black/20">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    loading="lazy"
                                />
                                
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                                    <h3 className="font-tanker text-2xl tracking-wide text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        {item.title}
                                    </h3>
                                    <div className="w-9 h-9 rounded-full bg-yellow-400 text-black flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shrink-0 ml-3">
                                        <Maximize2 className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* LIGHTBOX MODAL */}
            <AnimatePresence>
                {selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
                    >
                        {/* Close button top right */}
                        <button
                            onClick={handleClose}
                            className="absolute top-6 right-6 z-55 w-12 h-12 rounded-full bg-white/10 border border-white/20 hover:border-yellow-400/50 flex items-center justify-center hover:scale-105 transition-all text-white hover:text-yellow-400 shadow-lg"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Lightbox Container */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 350, damping: 28 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-5xl w-full bg-[#16161A]/95 border border-white/15 rounded-[2.5rem] overflow-hidden flex flex-col items-center justify-center p-6 md:p-8 max-h-[90vh]"
                        >
                            <div className="relative w-full flex items-center justify-center overflow-hidden max-h-[72vh]">
                                <img
                                    src={featuredItems[selectedIndex].image}
                                    alt={featuredItems[selectedIndex].title}
                                    className="max-w-full max-h-[72vh] object-contain rounded-xl shadow-2xl"
                                />

                                {/* Side Navigation Buttons */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handlePrev()
                                    }}
                                    className="absolute left-3 md:left-6 w-12 h-12 rounded-full bg-black/70 border border-white/20 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black flex items-center justify-center transition-all text-white shadow-xl"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleNext()
                                    }}
                                    className="absolute right-3 md:right-6 w-12 h-12 rounded-full bg-black/70 border border-white/20 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black flex items-center justify-center transition-all text-white shadow-xl"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Footer Bar */}
                            <div className="w-full flex items-center justify-between pt-6 border-t border-white/10 mt-6 font-space text-sm text-gray-400">
                                <h3 className="font-tanker text-2xl text-white tracking-wide">
                                    {featuredItems[selectedIndex].title}
                                </h3>
                                <div className="flex items-center gap-4 text-xs">
                                    <span className="hidden sm:inline">Use ← → Arrow keys to navigate</span>
                                    <span className="px-3 py-1 rounded-full bg-white/10 text-yellow-400 font-medium">
                                        {selectedIndex + 1} / {featuredItems.length}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}


