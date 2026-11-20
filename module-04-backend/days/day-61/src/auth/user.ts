
export interface User {
    id: number;
    email: string;
    passwordHash: string;
    role: UserRole;
    refreshHash: string | null;
}
export type UserRole = "customer" | "staff" | "admin";