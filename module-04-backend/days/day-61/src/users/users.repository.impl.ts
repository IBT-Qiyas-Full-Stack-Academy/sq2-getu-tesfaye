import { User } from "./users.service";
import { UsersRepository } from "./users.repository";

export class UsersRepositoryImpl implements UsersRepository {
    private users: User[] = [];

    async findByEmail(email: string): Promise<User | null> {
    const user = this.users.find((user) => user.email === email);
    
return user ?? null;
}

async findById(id: number): Promise<User | null> {
    const user = this.users.find((user) => user.id === id,);
return user ?? null;
}

async create(user: User): Promise<User> {
    this.users.push(user);
    return user;
}

async updateRefreshHash(id: number, refreshHash: string | null): Promise<void> {
    const user = this.users.find((user) => user.id === id,);
    
    if (!user) {
        return;
    }
    user.refreshTokenHash = refreshHash;
}
}
