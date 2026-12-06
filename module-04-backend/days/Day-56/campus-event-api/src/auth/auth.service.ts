
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { OAuth2Client } from 'google-auth-library';
import { supabase } from '../supabase';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async generateToken(userId: number, role: string) {
    return this.jwtService.signAsync({
      sub: userId,
      role: role,
    });
  }

  async register(name: string, email: string, password: string) {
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
      .insert({ name, email, password: hashedPassword })
      .select('id, name, email')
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

    const token = await this.generateToken(user.id, user.role);
    return { access_token: token, name: user.name, role: user.role };
  }

  async googleLogin(credential: string) {
    const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    let payload;

    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch (error) {
      throw new UnauthorizedException('Invalid Google token');
    }

    if (!payload || !payload.email || !payload.email_verified) {
      throw new UnauthorizedException('Google email is not verified');
    }

    const email = payload.email;
    const name = payload.name || email;

    let { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (!user) {
      const randomPassword = await bcrypt.hash(randomUUID(), 10);

      const { data, error } = await supabase
        .from('users')
        .insert({ name, email, password: randomPassword })
        .select('*')
        .single();

      if (error) throw new Error(error.message);
      user = data;
    }

    const token = await this.generateToken(user.id, user.role);
    return { access_token: token, name: user.name, role: user.role };
  }
}