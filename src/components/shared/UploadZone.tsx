'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, File, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { vi } from '@/lib/i18n/vi';
import { cn } from '@/lib/utils';
import { cloudflareApi } from '@/lib/api/cloudflare';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';

export function UploadZone({ onUploadComplete }: { onUploadComplete?: () => void }) {
    const [files, setFiles] = useState<File[]>([]);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const queryClient = useQueryClient();

    // Upload Mutation
    const uploadMutation = useMutation({
        mutationFn: cloudflareApi.uploadImage,
        onSuccess: () => {
            // Success per file is tricky with single mutation, logic handled below in batch
        }
    });

    const onDrop = useCallback((acceptedFiles: File[]) => {
        setFiles((prev) => [...prev, ...acceptedFiles]);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
        },
        maxSize: 10 * 1024 * 1024, // 10MB
    });

    const removeFile = (name: string) => {
        setFiles((files) => files.filter((f) => f.name !== name));
    };

    const handleUpload = async () => {
        if (files.length === 0) return;
        setUploading(true);
        setProgress(0);

        let completed = 0;
        const errors: string[] = [];

        // Serial upload (could be parallel)
        for (const file of files) {
            try {
                await cloudflareApi.uploadImage(file);
                completed++;
                setProgress((completed / files.length) * 100);
            } catch (err) {
                errors.push(file.name);
            }
        }

        setUploading(false);
        setFiles([]); // Clear

        if (errors.length === 0) {
            toast.success(vi.notifications.uploadSuccess.replace('{n}', completed.toString()));
            queryClient.invalidateQueries({ queryKey: ['images'] });
            if (onUploadComplete) onUploadComplete();
        } else {
            toast.error(`${vi.images.uploadFail}: ${errors.length} files`);
            // If some succeeded, still refresh
            if (completed > 0) {
                queryClient.invalidateQueries({ queryKey: ['images'] });
            }
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            {/* Drop Area */}
            <div
                {...getRootProps()}
                className={cn(
                    "relative group cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed border-muted-foreground/25 bg-muted/5 transition-all duration-300 hover:border-primary/50 hover:bg-primary/5",
                    isDragActive && "border-primary bg-primary/10 scale-[1.02]",
                    "h-64 flex flex-col items-center justify-center text-center p-8"
                )}
            >
                <input {...getInputProps()} />

                {/* Animated Icon */}
                <div className="mb-4 relative">
                    <div className={cn(
                        "w-20 h-20 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 flex items-center justify-center transition-all duration-300",
                        isDragActive && "animate-bounce"
                    )}>
                        <UploadCloud className="w-10 h-10 text-primary" />
                    </div>
                    {isDragActive && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1.5, opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="absolute inset-0 rounded-full bg-primary/30 z-[-1]"
                        />
                    )}
                </div>

                <h3 className="text-xl font-bold font-heading mb-2">
                    {isDragActive ? "Thả tệp vào đây!" : vi.images.dragDrop}
                </h3>
                <p className="text-muted-foreground text-sm">
                    {vi.images.orClick}
                </p>
                <p className="text-xs text-muted-foreground/60 mt-4">
                    Hỗ trợ: JPG, PNG, GIF, WEBP (Max 10MB)
                </p>
            </div>

            {/* File List & Progress */}
            <AnimatePresence>
                {files.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-sm">{files.length} tệp đã chọn</h4>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setFiles([])}
                                disabled={uploading}
                                className="text-destructive hover:text-destructive"
                            >
                                {vi.common.cancel}
                            </Button>
                        </div>

                        <div className="grid gap-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                            {files.map((file, idx) => (
                                <motion.div
                                    key={`${file.name}-${idx}`}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: 20, opacity: 0 }}
                                    className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border/50"
                                >
                                    <div className="w-10 h-10 rounded bg-muted flex items-center justify-center shrink-0">
                                        <File className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {(file.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                    {!uploading && (
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            onClick={(e: any) => {
                                                e.stopPropagation();
                                                removeFile(file.name);
                                            }}
                                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                        >
                                            <X className="w-4 h-4" />
                                        </Button>
                                    )}
                                    {uploading && (
                                        <div className="animate-spin w-4 h-4 rounded-full border-2 border-primary border-t-transparent" />
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-2">
                            {uploading && (
                                <div className="w-full bg-muted rounded-full h-2 mb-4 overflow-hidden">
                                    <motion.div
                                        className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                    />
                                </div>
                            )}

                            <Button
                                onClick={handleUpload}
                                variant="gradient"
                                className="w-full shadow-lg shadow-primary/20"
                                disabled={uploading}
                            >
                                {uploading ? vi.images.uploading : `${vi.common.upload} ${files.length} tệp`}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
