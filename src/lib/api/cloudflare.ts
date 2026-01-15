import { useAuthStore } from '@/lib/store';
import queryString from 'query-string';

const BASE_URL = 'https://api.cloudflare.com/client/v4';

export interface CloudflareImage {
    id: string;
    filename: string;
    meta: Record<string, any>;
    uploaded: string;
    requireSignedURLs: boolean;
    variants: string[];
}

export interface CloudflareResponse<T> {
    result: T;
    success: boolean;
    errors: any[];
    messages: any[];
}

export const cloudflareApi = {
    getHeaders: () => {
        const { apiToken } = useAuthStore.getState();
        return {
            'Authorization': `Bearer ${apiToken}`,
        };
    },

    async listImages(page = 1, perPage = 20) {
        const { accountId } = useAuthStore.getState();
        if (!accountId) throw new Error('Account ID not found');

        const url = `${BASE_URL}/accounts/${accountId}/images/v1?page=${page}&per_page=${perPage}`;
        const res = await fetch(url, { headers: this.getHeaders() });

        if (!res.ok) throw new Error('Failed to fetch images');
        return res.json() as Promise<CloudflareResponse<{ images: CloudflareImage[] }>>;
    },

    async uploadImage(file: File) {
        const { accountId } = useAuthStore.getState();
        if (!accountId) throw new Error('Account ID not found');

        const formData = new FormData();
        formData.append('file', file);

        const url = `${BASE_URL}/accounts/${accountId}/images/v1`;
        const res = await fetch(url, {
            method: 'POST',
            headers: this.getHeaders(),
            body: formData,
        });

        if (!res.ok) throw new Error('Upload failed');
        return res.json();
    },

    async deleteImage(imageId: string) {
        const { accountId } = useAuthStore.getState();
        const url = `${BASE_URL}/accounts/${accountId}/images/v1/${imageId}`;

        const res = await fetch(url, {
            method: 'DELETE',
            headers: this.getHeaders()
        });

        if (!res.ok) throw new Error('Delete failed');
        return res.json();
    },

    async getImageDetails(imageId: string) {
        const { accountId } = useAuthStore.getState();
        const url = `${BASE_URL}/accounts/${accountId}/images/v1/${imageId}`;
        const res = await fetch(url, { headers: this.getHeaders() });
        return res.json();
    },

    // Stream API Mock/Stub for now
    async listVideos() {
        // Placeholder for Stream implementation
        return { result: [], success: true };
    }
};
