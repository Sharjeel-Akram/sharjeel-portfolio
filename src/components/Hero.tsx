'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Suspense } from 'react'
import Image from 'next/image'
import { Github, Linkedin, Mail } from 'lucide-react'

function Scene() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[3, 2, 1]} />
            <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
            {/* Subtle floating spheres for depth */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                <Sphere args={[0.5, 50, 100]} position={[3, 1, 0]}>
                    <MeshDistortMaterial
                        color="#16213e"
                        attach="material"
                        distort={0.1}
                        speed={1.5}
                        roughness={0.3}
                    />
                </Sphere>
            </Float>
            <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.5}>
                <Sphere args={[0.3, 30, 60]} position={[-3, -1, 0]}>
                    <MeshDistortMaterial
                        color="#0f3460"
                        attach="material"
                        distort={0.2}
                        speed={1}
                        roughness={0.2}
                    />
                </Sphere>
            </Float>
        </>
    )
}

export default function Hero() {
    const socialLinks = [
        { icon: Github, href: 'https://github.com/Sharjeel-Akram', label: 'GitHub' },
        { icon: Linkedin, href: 'https://linkedin.com/in/sharjeel-akram', label: 'LinkedIn' },
        { icon: Mail, href: '#contact', label: 'Email' }
    ]

    const skills = ["React", "Next.js", "Node.js", "TypeScript", "TailwindCSS", "Three.js"]

    return (
        <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden hero-bg px-4 pt-16 md:pt-0">
            {/* 3D Canvas Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <Suspense fallback={null}>
                        <Scene />
                    </Suspense>
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
                </Canvas>
            </div>

            {/* Hero Content */}
            <div className="z-10 text-center max-w-3xl">
                {/* Profile Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mt-4 md:mt-20 mb-4 md:mb-6"
                >
                    <Image
                        src="/Profile.jpeg"
                        alt="Sharjeel Profile"
                        width={200}
                        height={200}
                        className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto border-4 border-white/20 shadow-2xl object-cover"
                    />
                </motion.div>

                {/* Name */}
                <motion.h1
                    className="text-4xl md:text-6xl font-bold gradient-text mb-4 animate-float"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    Hi, I&apos;m Software Engineer
                </motion.h1>

                {/* Short Bio */}
                <motion.p
                    className="text-base md:text-xl text-gray-300 mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    I&apos;m Sharjeel Akram, a passionate full-Stack Developer with 2.5 years of experience based in Pakistan.📍
                </motion.p>

                {/* Social Links */}
                <motion.div
                    className="flex justify-center gap-6 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    {socialLinks.map((social) => (
                        <motion.a
                            key={social.label}
                            href={social.href}
                            {...(social.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="p-3 glass gradient-border rounded-2xl hover:bg-white/10 transition-all duration-300"
                            whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0 0 20px rgba(228, 69, 96, 0.3)" }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <social.icon size={24} />
                        </motion.a>
                    ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    className="flex justify-center gap-2 md:gap-4 mb-4 md:mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                >
                    <motion.a
                        href="#work"
                        className="glass px-3 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-lg font-medium hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-md"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Explore My Work
                    </motion.a>
                    <motion.a
                        href="/Sharjeel_Resume.pdf"
                        target="_blank"
                        className="glass px-3 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-lg font-medium hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-md"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Download Resume
                    </motion.a>
                </motion.div>

                {/* Achievements / Social Proof */}
                <motion.div
                    className="flex justify-center gap-4 md:gap-8 mb-6 md:mb-8 text-gray-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                >
                    <div className="text-center">
                        <p className="font-bold text-base md:text-2xl">2.5+</p>
                        <p className="text-xs md:text-base">Years Experience</p>
                    </div>
                    <div className="text-center">
                        <p className="font-bold text-base md:text-2xl">10+</p>
                        <p className="text-xs md:text-base">Projects Delivered</p>
                    </div>
                    <div className="text-center">
                        <p className="font-bold text-base md:text-2xl">100k+</p>
                        <p className="text-xs md:text-base">Lines of Code</p>
                    </div>
                    {/* <div className="text-center">
            <p className="font-bold text-lg md:text-2xl">20+</p>
            <p className="text-sm md:text-base">Happy Clients</p>
          </div> */}
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-white/50"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.div>
            </div>
        </section>
    )
}
