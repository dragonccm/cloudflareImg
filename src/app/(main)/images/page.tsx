'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cloudflareApi, CloudflareImage } from '@/lib/api/cloudflare';
import { useAuthStore } from '@/lib/store';
import { vi } from '@/lib/i18n/vi';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Trash2, Copy, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';
import { UploadZone } from '@/components/shared/UploadZone';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ImageDetails } from '@/components/modals/ImageDetails';
import { useState } from 'react';

export default function ImagesPage() {
    const { isConfigured } = useAuthStore();
    const queryClient = useQueryClient();
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState<CloudflareImage | null>(null);

    const { data, isLoading, error } = useQuery({
        queryKey: ['images'],
        queryFn: () => cloudflareApi.listImages(),
        enabled: isConfigured(),
    });

    const deleteMutation = useMutation({
        mutationFn: cloudflareApi.deleteImage,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['images'] });
            toast.success(vi.notifications.deleteSuccess.replace('{n}', '1'));
        },
        onError: () => toast.error(vi.notifications.genericError)
    });

    if (!isConfigured()) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <h2 className="text-xl font-bold">{vi.settings.apiConfig}</h2>
                <p className="text-muted-foreground">Vui lòng cấu hình API Key trong phần Cài đặt trước.</p>
                <Button variant="default" onClick={() => window.location.href = '/settings'}>
                    {vi.settings.title}
                </Button>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-red-500">
                <p>{vi.notifications.genericError}</p>
                <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                    {vi.notifications.tryAgain}
                </Button>
            </div>
        );
    }

    const images = data?.result?.images || [];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {vi.images.title} <span className="text-lg text-muted-foreground ml-2">({images.length})</span>
                </h1>
                <Button variant="gradient" onClick={() => setIsUploadOpen(true)}>
                    {vi.common.upload}
                </Button>
            </div>

            {images.length === 0 ? (
                <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-muted-foreground/25">
                    <ImageIcon className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
                    <h3 className="text-xl font-bold">{vi.images.noImages}</h3>
                    <p className="text-muted-foreground mt-2">{vi.images.dragDrop}</p>
                    <Button variant="outline" className="mt-6" onClick={() => setIsUploadOpen(true)}>
                        {vi.common.upload}
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence>
                        {images.map((img: CloudflareImage) => (
                            <motion.div
                                key={img.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                whileHover={{ y: -5 }}
                                className="group relative break-inside-avoid"
                            >
                                <Card
                                    className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 dark:bg-zinc-900/50 cursor-pointer"
                                    onClick={() => setSelectedImage(img)}
                                >
                                    <div className="aspect-square relative overflow-hidden bg-muted">
                                        <img
                                            src={img.variants[0]}
                                            alt={img.filename}
                                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                            loading="lazy"
                                        />

                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 backdrop-blur-[2px]">
                                            <Button
                                                size="icon"
                                                variant="secondary"
                                                className="rounded-full h-10 w-10 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigator.clipboard.writeText(img.variants[0]);
                                                    toast.success(vi.notifications.linkCopied);
                                                }}
                                            >
                                                <Copy className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                size="icon"
                                                variant="destructive"
                                                className="rounded-full h-10 w-10 hover:bg-red-600/80 backdrop-blur-md"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    if (confirm(vi.notifications.deleteConfirm)) {
                                                        deleteMutation.mutate(img.id);
                                                    }
                                                }}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        <p className="font-medium truncate text-sm" title={img.filename}>
                                            {img.filename}
                                        </p>
                                        <div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
                                            <span>{format(new Date(img.uploaded), 'dd/MM/yyyy')}</span>
                                            <span className="opacity-50">ID: {img.id.substring(0, 4)}...</span>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Modals */}
            <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{vi.common.upload}</DialogTitle>
                    </DialogHeader>
                    <UploadZone onUploadComplete={() => setIsUploadOpen(false)} />
                </DialogContent>
            </Dialog>

            <ImageDetails
                image={selectedImage}
                open={!!selectedImage}
                onClose={() => setSelectedImage(null)}
            />
        </div>
    );
}
