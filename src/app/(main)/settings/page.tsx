'use client';

import { motion } from 'framer-motion';
import { vi } from '@/lib/i18n/vi';
import { useAuthStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from '@/components/ui/card';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { CheckCircle2, AlertCircle, Save } from 'lucide-react';

export default function SettingsPage() {
    const { accountId, apiToken, setCredentials, isConfigured } = useAuthStore();

    // Local state for form
    const [localAccountId, setLocalAccountId] = useState(accountId);
    const [localApiToken, setLocalApiToken] = useState(apiToken);
    const [isTesting, setIsTesting] = useState(false);

    const handleSave = async () => {
        if (!localAccountId || !localApiToken) {
            toast.error('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        setIsTesting(true);

        // Simulating API check
        // Real implementation would fetch Cloudflare `verify` endpoint
        try {
            // Fake delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            setCredentials(localAccountId, localApiToken);
            toast.success(vi.settings.connected, {
                icon: '🎉',
                style: {
                    background: 'var(--card)',
                    color: 'var(--foreground)',
                }
            });
        } catch (error) {
            toast.error(vi.settings.connectionFailed);
        } finally {
            setIsTesting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-8"
        >
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {vi.settings.title}
                </h1>
            </div>

            <div className="grid gap-8">
                {/* API Configuration Card */}
                <Card className="border-primary/20 shadow-lg shadow-primary/5">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Save className="w-5 h-5 text-primary" />
                            </div>
                            {vi.settings.apiConfig}
                        </CardTitle>
                        <CardDescription>
                            Kết nối với Cloudflare Images & Stream để quản lý media của bạn.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="accountId">{vi.settings.accountId}</Label>
                            <Input
                                id="accountId"
                                placeholder="e.g. 7c33..."
                                value={localAccountId}
                                onChange={(e) => setLocalAccountId(e.target.value)}
                                className="font-mono"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="apiToken">{vi.settings.apiToken}</Label>
                            <Input
                                id="apiToken"
                                type="password"
                                placeholder="••••••••••••••••"
                                value={localApiToken}
                                onChange={(e) => setLocalApiToken(e.target.value)}
                                className="font-mono"
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between border-t border-border/50 pt-6 bg-muted/20">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            {isConfigured() ? (
                                <span className="flex items-center gap-1 text-green-500 font-medium">
                                    <CheckCircle2 className="w-4 h-4" /> Đã kết nối
                                </span>
                            ) : (
                                <span className="flex items-center gap-1 text-amber-500">
                                    <AlertCircle className="w-4 h-4" /> Chưa cấu hình
                                </span>
                            )}
                        </div>
                        <Button
                            onClick={handleSave}
                            disabled={isTesting}
                            variant="gradient"
                            className="min-w-[140px]"
                        >
                            {isTesting ? vi.common.processing : vi.common.save}
                        </Button>
                    </CardFooter>
                </Card>

                {/* Appearance Settings (Placeholder) */}
                <Card>
                    <CardHeader>
                        <CardTitle>{vi.settings.appearance}</CardTitle>
                        <CardDescription>Tùy chỉnh giao diện theo sở thích của bạn.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="p-4 rounded-xl bg-muted/50 border border-border/50 text-center text-muted-foreground">
                            Tính năng đang phát triển...
                        </div>
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    );
}
