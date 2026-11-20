
export interface user {
    id: number;
    name: string;
    email: string;
    role: "customer" | "courier" | "staff" | "Admin";
    reasturantId?: number;
}