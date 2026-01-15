'use client';

import { motion } from 'framer-motion';
import { vi } from '@/lib/i18n/vi';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    // Stagger animation container
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    if (!mounted) return null;

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
        >
            <motion.div variants={item} className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {vi.dashboard.title}
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        {vi.dashboard.welcome}, <span className="text-foreground font-semibold">User</span>
                    </p>
                </div>
                <Button variant="gradient" size="lg" className="shadow-lg shadow-primary/25">
                    {vi.common.upload}
                </Button>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: vi.dashboard.totalImages, value: '1,234', color: 'from-blue-500 to-cyan-500' },
                    { label: vi.dashboard.totalVideos, value: '56', color: 'from-purple-500 to-pink-500' },
                    { label: vi.dashboard.storageUsed, value: '45.2 GB', color: 'from-amber-500 to-orange-500' },
                    { label: vi.dashboard.bandwidth, value: '120 GB', color: 'from-emerald-500 to-teal-500' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={item}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="glass dark:glass card-hover relative overflow-hidden rounded-2xl p-6 border border-white/10"
                    >
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} blur-[60px] opacity-20`} />
                        <h3 className="text-sm font-medium text-muted-foreground mb-2">{stat.label}</h3>
                        <p className="text-3xl font-bold font-heading">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Empty State / Content Area */}
            <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                <div className="lg:col-span-2 glass dark:glass-dark rounded-3xl p-8 border border-white/5 min-h-[400px] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50 z-0" />
                    <div className="z-10 text-center space-y-4 max-w-md">
                        <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full flex items-center justify-center animate-pulse">
                            <div className="w-16 h-16 bg-gradient-to-tr from-primary to-secondary rounded-full blur-md opacity-50" />
                        </div>
                        <h3 className="text-2xl font-bold">{vi.images.noImages}</h3>
                        <p className="text-muted-foreground">
                            Hãy bắt đầu bằng cách tải lên những hình ảnh đầu tiên của bạn.
                        </p>
                    </div>
                </div>

                <div className="glass dark:glass-dark rounded-3xl p-6 border border-white/5">
                    <h3 className="font-bold text-xl mb-4">{vi.dashboard.recentActivity}</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                                <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
                                <div>
                                    <p className="font-medium text-sm">image_00{i}.jpg</p>
                                    <p className="text-xs text-muted-foreground">2 phút trước</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
