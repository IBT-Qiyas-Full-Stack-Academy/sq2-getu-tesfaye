
import { Injectable, NotFoundException } from '@nestjs/common';
import { unlink } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { EventPolicy } from './event.policy';
import { MailService } from '../mail/mail.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  private users = [
    { id: 'user-1', role: 'ADMIN', email: 'admin@campus.com' },
    { id: 'user-10', role: 'ORGANIZER', email: 'organizer10@campus.com' },
    { id: 'user-20', role: 'ORGANIZER', email: 'organizer20@campus.com' },
    { id: 'user-30', role: 'STUDENT', email: 'student30@campus.com' },
  ];

  private events: any[] = [
    {
      id: 'evt-101',
      title: 'Robotics Showcase',
      description: 'Student robots on display',
      location: 'Main Hall',
      eventDate: '2026-12-20',
      category: 'Tech',
      isPublished: true,
      organizerId: 'user-10',
      posterFile: null,
    },
    {
      id: 'evt-102',
      title: 'Student Art Exhibition',
      description: 'Paintings and drawings',
      location: 'Art Room',
      eventDate: '2026-12-22',
      category: 'Art',
      isPublished: false,
      organizerId: 'user-20',
      posterFile: null,
    },
  ];

  constructor(
    private policy: EventPolicy,
    private mailService: MailService,
  ) {}

  async findEventById(id: string) {
    return this.events.find((event) => event.id === id) || null;
  }

  async saveEvent(id: string, changes: Record<string, any>) {
    const event = this.events.find((item) => item.id === id);
    Object.assign(event, changes);
    return event;
  }

  async findUserEmail(userId: string) {
    const user = this.users.find((item) => item.id === userId);

    if (!user) {
      throw new Error('Organizer email not found');
    }
    return user.email;
  }

  async findAll(user: any) {
    return this.events.filter((event) => this.policy.canView(user, event));
  }

  async findOne(user: any, id: string) {
    const event = await this.findEventById(id);

    if (!event || !this.policy.canView(user, event)) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  async create(user: any, dto: CreateEventDto) {
    const newEvent = {
      id: `evt-${randomUUID().slice(0, 8)}`,
      title: dto.title,
      description: dto.description,
      location: dto.location,
      eventDate: dto.eventDate,
      category: dto.category,
      isPublished: dto.isPublished ?? false,
      organizerId: user.id,
      posterFile: null,
    };

    this.events.push(newEvent);
    return newEvent;
  }

  async update(user: any, id: string, dto: UpdateEventDto) {
    const event = await this.findEventById(id);

    if (!event || !this.policy.canManage(user, event)) {
      throw new NotFoundException('Event not found');
    }

    const changes: Record<string, any> = {};
    const allowedFields = [
      'title',
      'description',
      'location',
      'eventDate',
      'category',
      'isPublished',
    ];

    for (const field of allowedFields) {
      if (dto[field] !== undefined) {
        changes[field] = dto[field];
      }
    }

    const updatedEvent = await this.saveEvent(id, changes);

    await this.sendUpdateEmail(user, updatedEvent);

    return updatedEvent;
  }

  async remove(user: any, id: string) {
    const event = await this.findEventById(id);

    if (!event || !this.policy.canManage(user, event)) {
      throw new NotFoundException('Event not found');
    }

    this.events = this.events.filter((item) => item.id !== id);

    if (event.posterFile) {
      await unlink(join('./uploads', event.posterFile)).catch(() => {});
    }

    return { message: 'Event deleted' };
  }

  async savePoster(user, id: string, file: Express.Multer.File) {
    const newFilePath = join('./uploads', file.filename);
    const event = await this.findEventById(id);

    if (!event || !this.policy.canManage(user, event)) {
      await unlink(newFilePath).catch(() => {});
      throw new NotFoundException('Event not found');
    }

    if (event.posterFile) {
      await unlink(join('./uploads', event.posterFile)).catch(() => {});
    }

    await this.saveEvent(id, { posterFile: file.filename });

    return { eventId: id, posterFile: file.filename };
  }

  async getPosterPath(user: any, id: string) {
    const event = await this.findEventById(id);

    if (!event || !event.posterFile || !this.policy.canView(user, event)) {
      throw new NotFoundException('Poster not found');
    }

    return join(process.cwd(), 'uploads', event.posterFile);
  }

  async sendUpdateEmail(user, event) {
    if (user.id === event.organizerId) {
      return;
    }

    try {
      const organizerEmail = await this.findUserEmail(event.organizerId);
      await this.mailService.sendEventUpdated(organizerEmail, event.title);
    } catch (error) {
      console.log('Email failed:', error.message);
    }
  }
}