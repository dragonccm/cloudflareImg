'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { sidebarOpen } = useAppStore();

    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div
                className={cn(
                    "flex-1 flex flex-col transition-all duration-300",
                    !sidebarOpen && "lg:ml-0"
                )}
            >
                <Topbar />
                <main className="flex-1 p-6 lg:p-10 relative">

                    {/* Ambient Background Glow */}
                    <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent pointer-events-none -z-10 blur-3xl opacity-50" />

                    {children}
                </main>
            </div>
        </div>
    );
}
