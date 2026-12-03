
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: config.get('SMTP_HOST'),
      port: Number(config.get('SMTP_PORT') ?? 587),
      secure: false,
      auth: {
        user: config.get('SMTP_USER'),
        pass: config.get('SMTP_PASS'),
      },
    });
  }

  async sendWelcomeEmail(to: string, name: string) {
    try {
      await this.transporter.sendMail({
        from: 'Task Manager <staff@gmail.com>',
        to,
        subject: 'Welcome to Task Manager',
        text: `Hello ${name}, your account is ready.`,
        html: `<h2>Welcome, ${name}!</h2><p>Your account is ready.</p>`,
      });
    } catch {
      console.log('Email could not be sent');
    }
  }
}