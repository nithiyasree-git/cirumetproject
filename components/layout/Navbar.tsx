'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf } from 'lucide-react';
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Dashboard', href: '/dashboard' },
        { name: 'Passport', href: '/passport' },
        { name: 'Compliance', href: '/compliance' },
        { name: 'Simulator', href: '/simulator' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 pointer-events-auto ${scrolled ? 'bg-bg-primary/95 backdrop-blur-sm border-b border-border shadow-sm' : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-green-forest text-text-inverse flex items-center justify-center group-hover:bg-green-deep transition-colors">
                        <Leaf size={20} />
                    </div>
                    <span className="font-serif text-3xl font-medium tracking-wide">
                        CircuMet
                    </span>
                </Link>
                <div className="hidden md:flex items-center gap-6 font-medium">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-4 py-2 rounded-full transition-all duration-300 cursor-pointer ${isActive
                                    ? 'bg-green-forest text-white'
                                    : 'text-text-secondary hover:text-green-forest'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>
                <div className="flex items-center gap-4">
                    <SignedOut>
                        <div className="flex items-center gap-4">
                            <SignInButton mode="modal">
                                <button className="text-text-secondary hover:text-green-forest font-medium transition-colors cursor-pointer">
                                    Sign In
                                </button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <button className="bg-bg-secondary text-text-primary px-5 py-2 rounded-full font-medium hover:bg-bg-tertiary transition-all border border-border cursor-pointer">
                                    Sign Up
                                </button>
                            </SignUpButton>
                        </div>
                    </SignedOut>
                    <SignedIn>
                        <UserButton
                            appearance={{
                                elements: {
                                    userButtonAvatarBox: "w-9 h-9 border border-green-forest/20"
                                }
                            }}
                        />
                    </SignedIn>
                    <Link
                        href="/calculator"
                        className="bg-green-forest text-text-inverse px-6 py-2.5 rounded-full font-medium hover:bg-green-deep hover:-translate-y-0.5 transition-all shadow-sm hidden md:inline-flex"
                    >
                        Run Assessment →
                    </Link>
                </div>
            </div>
        </nav>
    );
}
