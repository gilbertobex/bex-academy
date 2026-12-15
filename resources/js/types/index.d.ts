export interface User {
    id: number;
    name: string;
    last_name?: string;
    email: string;
    email_verified_at: string;
    type: 'ADMIN' | 'INTERNAL' | 'EXTERNAL' | 'B2C' | 'B2B';
    company_id: number | null;
    status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
    profile_photo_path?: string;
    isAdmin: boolean;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};
