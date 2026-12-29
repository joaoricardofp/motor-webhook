export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
<<<<<<< HEAD
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
=======
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
>>>>>>> origin/main
};

export type Auth = {
    user: User;
};
<<<<<<< HEAD

export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
=======
>>>>>>> origin/main
