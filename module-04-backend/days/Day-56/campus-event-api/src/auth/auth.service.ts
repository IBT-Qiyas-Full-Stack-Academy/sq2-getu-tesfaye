
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { supabase } from '../supabase';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async generateToken(userId: number) {
    return this.jwtService.signAsync({
      sub: userId,
    });
  }

  async register(email: string, password: string) {
    const { data: oldUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (oldUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
      .from('users')
      .insert({ email, password: hashedPassword })
      .select('id, email')
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  async login(email: string, password: string) {
    const { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (!user) {
      throw new UnauthorizedException('Wrong email or password');
    }

    const isCorrect = await bcrypt.compare(password, user.password);

    if (!isCorrect) {
      throw new UnauthorizedException('Wrong email or password');
    }

    const token = await this.generateToken(user.id);
    return { access_token: token };
  }
}