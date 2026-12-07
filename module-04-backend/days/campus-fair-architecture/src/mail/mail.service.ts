
import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private sender = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  async sendEventUpdated(toEmail: string, eventTitle: string) {
    const safeTitle = eventTitle
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    await this.sender.sendMail({
      from: 'no-reply@campusfair.com',
      to: toEmail,
      subject: 'Your event was updated',
      html: `<p>An admin updated your event: <b>${safeTitle}</b></p>`,
    });
  }
}