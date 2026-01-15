'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cloudflareApi, CloudflareVideo } from '@/lib/api/cloudflare';
import { useAuthStore } from '@/lib/store';
import { vi } from '@/lib/i18n/vi';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Trash2, Video, Copy, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

export default function VideosPage() {
    const { isConfigured } = useAuthStore();
    const queryClient = useQueryClient();

    const { data: videoData, isLoading, error } = useQuery({
        queryKey: ['videos'],
        queryFn: () => cloudflareApi.listVideos(),
        enabled: isConfigured(),
    });

    const deleteMutation = useMutation({
        mutationFn: cloudflareApi.deleteVideo,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['videos'] });
            toast.success(vi.notifications.deleteSuccess.replace('{n}', '1'));
        },
    });

    if (!isConfigured()) return null; // Redirect logic is in layout or middleware ideally, or shared component

    if (isLoading) return <Loader2 className="w-8 h-8 animate-spin mx-auto mt-20 text-primary" />;

    const videos = videoData?.result || [];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {vi.videos.title} <span className="text-lg text-muted-foreground ml-2">({videos.length})</span>
                </h1>
                <Button variant="gradient">
                    {vi.common.upload}
                </Button>
            </div>

            {videos.length === 0 ? (
                <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-muted-foreground/25">
                    <Video className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
                    <h3 className="text-xl font-bold">{vi.videos.noVideos}</h3>
                    <p className="text-muted-foreground mt-2">Video uploads require TUS protocol (Coming Soon)</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {videos.map((vid: CloudflareVideo) => (
                            <motion.div
                                key={vid.uid}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="group break-inside-avoid"
                            >
                                <Card className="overflow-hidden border-none shadow-md hover:shadow-xl dark:bg-zinc-900/50">
                                    <div className="aspect-video relative bg-black">
                                        <img
                                            src={vid.thumbnail}
                                            alt={vid.name || 'Untitled Video'}
                                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-50 group-hover:scale-100">
                                                <Play className="w-6 h-6 text-white ml-1" />
                                            </div>
                                        </div>
                                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded text-xs text-white font-mono">
                                            {Math.floor(vid.duration / 60)}:{String(Math.floor(vid.duration % 60)).padStart(2, '0')}
                                        </div>
                                    </div>

                                    <div className="p-4">
                                        <h4 className="font-semibold truncate" title={vid.name || vid.uid}>
                                            {vid.name || 'Untitled Video'}
                                        </h4>
                                        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                                            <span
                                                className={
                                                    vid.status.state === 'ready' ? 'text-green-500' : 'text-amber-500'
                                                }
                                            >
                                                {vid.status.state}
                                            </span>
                                            <span>{format(new Date(vid.created), 'dd/MM/yyyy')}</span>
                                        </div>

                                        <div className="flex gap-2 mt-4 pt-4 border-t border-border/50">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="flex-1"
                                                onClick={() => {
                                                    navigator.clipboard.writeText(vid.preview);
                                                    toast.success(vi.notifications.linkCopied);
                                                }}
                                            >
                                                <Copy className="w-3 h-3 mr-2" /> Link
                                            </Button>
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                className="text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    if (confirm(vi.notifications.deleteConfirm)) {
                                                        deleteMutation.mutate(vid.uid);
                                                    }
                                                }}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
