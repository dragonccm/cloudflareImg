'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CloudflareImage } from '@/lib/api/cloudflare';
import { Button } from '@/components/ui/button';
import { vi } from '@/lib/i18n/vi';
import { Copy, Download, ExternalLink } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

interface ImageDetailsProps {
    image: CloudflareImage | null;
    open: boolean;
    onClose: () => void;
}

export function ImageDetails({ image, open, onClose }: ImageDetailsProps) {
    if (!image) return null;

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success(vi.notifications.linkCopied);
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-dark border-white/10">
                <DialogHeader>
                    <DialogTitle>{vi.images.details}</DialogTitle>
                    <DialogDescription>{image.filename}</DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                    {/* Preview Area */}
                    <div className="flex items-center justify-center bg-black/50 rounded-xl overflow-hidden border border-white/10 min-h-[300px]">
                        <img
                            src={image.variants[0]} // Usually the public variant
                            alt={image.filename}
                            className="max-w-full max-h-[500px] object-contain"
                        />
                    </div>

                    {/* Metadata & Actions */}
                    <div className="space-y-6">
                        <div className="space-y-4 text-sm">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 rounded-lg bg-white/5 space-y-1">
                                    <span className="text-muted-foreground block">{vi.images.format}</span>
                                    <span className="font-mono font-medium">
                                        {image.filename.split('.').pop()?.toUpperCase() || 'UNKNOWN'}
                                    </span>
                                </div>
                                <div className="p-3 rounded-lg bg-white/5 space-y-1">
                                    <span className="text-muted-foreground block">Uploaded</span>
                                    <span className="font-medium">
                                        {format(new Date(image.uploaded), 'PPP')}
                                    </span>
                                </div>
                            </div>

                            <div className="p-3 rounded-lg bg-white/5 space-y-1">
                                <span className="text-muted-foreground block">ID</span>
                                <span className="font-mono text-xs break-all text-muted-foreground/80">
                                    {image.id}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm">Variants / URLs</h4>
                            <div className="space-y-2">
                                {image.variants.map((variant, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <div className="flex-1 p-2 rounded bg-black/30 text-xs font-mono truncate border border-white/5">
                                            {variant}
                                        </div>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            onClick={() => copyToClipboard(variant)}
                                            className="h-8 w-8"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-2 pt-4">
                            <Button className="flex-1" variant="gradient" onClick={() => window.open(image.variants[0], '_blank')}>
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Open
                            </Button>
                            <Button variant="outline" onClick={() => copyToClipboard(image.variants[0])}>
                                {vi.common.copy} Link
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
