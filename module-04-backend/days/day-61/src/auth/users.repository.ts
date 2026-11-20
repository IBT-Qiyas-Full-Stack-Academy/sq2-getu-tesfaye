
import {User} from "./user";

export interface UserRepository {
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    Create(user: User): Promise<User>;

    updateRefreshHash(
        id: number,
        refreshHash: string | null, ): Promise<void>;
}