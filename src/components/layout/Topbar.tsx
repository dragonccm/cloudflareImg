'use client';

import { useTheme } from 'next-themes';
import { Menu, Moon, Sun, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function Topbar() {
    const { theme, setTheme } = useTheme();
    const { toggleSidebar } = useAppStore();

    return (
        <header className="sticky top-0 z-40 flex h-16 w-full items-center gap-4 bg-background/50 px-6 backdrop-blur-lg border-b border-border/40">
            <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden">
                <Menu className="h-5 w-5" />
            </Button>

            <div className="flex-1" />

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <Bell className="h-5 w-5" />
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="rounded-full"
                >
                    <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
                    <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-purple-400" />
                    <span className="sr-only">Toggle theme</span>
                </Button>

                <div className="ml-2 h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500" />
            </div>
        </header>
    );
}
