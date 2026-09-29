"use client"

import React, { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Folder } from "lucide-react"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import ContactSection from "@/components/ContactSection"
import { galleryItems, recentGalleryItems, otherGalleryItems } from "@/data/galleryData"

export default function GraphicDesignPage() {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

    // Handle Lightbox navigation
    const handlePrev = useCallback(() => {
        if (selectedIndex === null) return
        const newIndex = selectedIndex === 0 ? galleryItems.length - 1 : selectedIndex - 1
        setSelectedIndex(newIndex)
    }, [selectedIndex])

    const handleNext = useCallback(() => {
        if (selectedIndex === null) return
        const newIndex = selectedIndex === galleryItems.length - 1 ? 0 : selectedIndex + 1
        setSelectedIndex(newIndex)
    }, [selectedIndex])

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
        <div className="min-h-screen text-white">
            <Navbar />
            <main className="pt-32 pb-24 px-6 md:px-10 w-full">
                <div className="max-w-7xl mx-auto">

                    {/* HEADER */}
                    <div className="mb-16">
                        <div>
                            <h1
                                className="font-tanker text-4xl md:text-6xl tracking-wide bg-clip-text text-transparent leading-tight"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(0deg, rgba(99, 111, 164, 0.5) 0%, rgb(232, 203, 192) 80.7661%)",
                                }}
                            >
                                Graphic Showcase
                            </h1>
                            <p className="text-gray-400 mt-4 font-space max-w-xl text-base md:text-lg tracking-wide">
                                Explore my creative works categorized into recent project releases and my core graphic portfolio.
                            </p>
                        </div>
                    </div>

                    {/* SECTION 1: RECENT WORKS */}
                    <section className="mb-20">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <Sparkles className="w-6 h-6 text-yellow-400" />
                                <h2 className="font-tanker text-3xl md:text-4xl text-yellow-400 tracking-wide">
                                    Recent Works
                                </h2>
                            </div>
                            <span className="px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-space font-medium">
                                {recentGalleryItems.length} Designs
                            </span>
                        </div>

                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
                            {recentGalleryItems.map((item) => {
                                const globalIndex = galleryItems.findIndex((g) => g.id === item.id)
                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5 }}
                                        className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-[2rem] border border-yellow-400/20 bg-[#24232A]/40 backdrop-blur-sm p-4 hover:border-yellow-400 hover:-translate-y-1.5 transition-all duration-500 shadow-xl"
                                        onClick={() => setSelectedIndex(globalIndex)}
                                    >
                                        <div className="relative overflow-hidden rounded-[1.5rem] bg-black/20">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                loading="lazy"
                                            />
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
                                )
                            })}
                        </div>
                    </section>

                    {/* SECTION 2: OTHER WORKS */}
                    <section className="mb-20">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <Folder className="w-6 h-6 text-gray-400" />
                                <h2 className="font-tanker text-3xl md:text-4xl text-white tracking-wide">
                                    Other Designs
                                </h2>
                            </div>
                            <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-gray-300 text-xs font-space font-medium">
                                {otherGalleryItems.length} Designs
                            </span>
                        </div>

                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
                            {otherGalleryItems.map((item) => {
                                const globalIndex = galleryItems.findIndex((g) => g.id === item.id)
                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5 }}
                                        className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-[2rem] border border-white/10 bg-[#24232A]/40 backdrop-blur-sm p-4 hover:border-yellow-400/40 hover:-translate-y-1.5 transition-all duration-500 shadow-xl"
                                        onClick={() => setSelectedIndex(globalIndex)}
                                    >
                                        <div className="relative overflow-hidden rounded-[1.5rem] bg-black/20">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                loading="lazy"
                                            />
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
                                )
                            })}
                        </div>
                    </section>

                </div>
            </main>

            {/* LIGHTBOX MODAL */}
            <AnimatePresence>
                {selectedIndex !== null && galleryItems[selectedIndex] && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
                    >
                        {/* Close button */}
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
                                    src={galleryItems[selectedIndex].image}
                                    alt={galleryItems[selectedIndex].title}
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
                                    {galleryItems[selectedIndex].title}
                                </h3>
                                <div className="flex items-center gap-4 text-xs">
                                    <span className="hidden sm:inline">Use ← → Arrow keys to navigate</span>
                                    <span className="px-3 py-1 rounded-full bg-white/10 text-yellow-400 font-medium">
                                        {selectedIndex + 1} / {galleryItems.length}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <ContactSection />
        </div>
    )
}


