
import {User} from "./users.service";

export interface UsersRepository {
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    create(user: User): Promise<User>;

    updateRefreshHash(id: number, refreshHash: string | null, ): Promise<void>;
}