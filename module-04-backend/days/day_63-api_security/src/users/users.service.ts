import { CreateUserDto } from "./create-user.dto";
import { Repository } from "typeorm";
import { User } from "./user.type";


export class UsersService {
  constructor(private readonly usersRepository: Repository<User>) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.usersRepository.create({
      name: createUserDto.name,
      email: createUserDto.email,
      password: createUserDto.password,
    });

    return this.usersRepository.save(user);
  }
}