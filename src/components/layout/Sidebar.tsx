'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Image as ImageIcon,
    Video,
    Settings,
    UploadCloud,
    Menu,
    X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { vi } from '@/lib/i18n/vi';
import { Button } from '@/components/ui/button';

const navItems = [
    { href: '/dashboard', label: vi.dashboard.title, icon: LayoutDashboard },
    { href: '/images', label: vi.images.title, icon: ImageIcon },
    { href: '/videos', label: vi.videos.title, icon: Video },
    { href: '/settings', label: vi.settings.title, icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const { sidebarOpen, setSidebarOpen } = useAppStore();

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={cn(
                    "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden",
                    sidebarOpen ? "block" : "hidden"
                )}
                onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar Container */}
            <motion.aside
                initial={false}
                animate={{ width: sidebarOpen ? 280 : 0, opacity: sidebarOpen ? 1 : 0 }}
                className={cn(
                    "fixed top-0 left-0 z-50 h-screen border-r border-border/50 bg-background/80 backdrop-blur-xl lg:sticky lg:opacity-100",
                    !sidebarOpen && "lg:w-20 lg:block hidden overflow-hidden"
                )}
            >
                <div className="flex h-full flex-col p-4">
                    {/* Logo Area */}
                    <div className="flex items-center gap-3 px-2 py-4 mb-8">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20">
                            <UploadCloud className="h-6 w-6 text-white" />
                        </div>
                        {sidebarOpen && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-sans"
                            >
                                MediaVault
                            </motion.span>
                        )}
                    </div>

                    {/* Nav Items */}
                    <nav className="flex-1 space-y-2">
                        {navItems.map((item) => {
                            const isActive = pathname.startsWith(item.href);
                            return (
                                <Link key={item.href} href={item.href}>
                                    <div
                                        className={cn(
                                            "group flex items-center gap-3 rounded-lg px-3 py-3 transition-all duration-200",
                                            isActive
                                                ? "bg-primary/10 text-primary font-medium"
                                                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                                        )}
                                    >
                                        <item.icon className={cn("h-5 w-5", isActive && "text-primary")} />
                                        {sidebarOpen && (
                                            <span className="truncate">{item.label}</span>
                                        )}

                                        {/* Active Indicator */}
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeNav"
                                                className="absolute left-0 w-1 h-8 rounded-r-full bg-primary"
                                            />
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Quick Action Upload (Mini) */}
                    {sidebarOpen ? (
                        <div className="mt-auto p-4 bg-muted/30 rounded-2xl glass border border-white/5">
                            <h4 className="text-sm font-semibold mb-2">{vi.common.upload}</h4>
                            <p className="text-xs text-muted-foreground mb-4">
                                {vi.images.dragDrop}
                            </p>
                            <Button variant="gradient" className="w-full">
                                {vi.common.upload}
                            </Button>
                        </div>
                    ) : (
                        <div className="mt-auto flex justify-center pb-4">
                            <Button size="icon" variant="gradient" className="rounded-xl">
                                <UploadCloud className="h-5 w-5" />
                            </Button>
                        </div>
                    )}
                </div>
            </motion.aside>
        </>
    );
}
