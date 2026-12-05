import { Injectable, NotFoundException } from '@nestjs/common';
import { Session } from '../types/session.type';
import { CreateEventDto } from './dto/create-event.dto';
import { Event } from '../types/event.type';
import { supabase } from '../supabase';


@Injectable()
export class EventsService {
  private readonly events: Event[] = [
    {
      id: '1',
      title: 'Cloud Computing',
      description: 'Introduction to cloud computing',
      eventDate: '2027-01-15',
      location: 'Main Campus',
      isPublished: true,
      category: 'Technology',
    },
    {
      id: '2',
      title: 'React Workshop',
      description: 'Learn React development',
      eventDate: '2027-02-10',
      location: 'Computer Lab',
      isPublished: true,
      category: 'Technology',
    },
    {
      id: '3',
      title: 'cyber',
      description: 'cyber development',
      eventDate: '2027-02-10',
      location: 'Computer Lab',
      isPublished: true,
      category: 'Technology',
    },
    {
      id: '4',
      title: 'Great-run',
      description: 'olympic great run',
      eventDate: '2027-02-10',
      location: 'Computer Lab',
      isPublished: true,
      category: 'sport',
    },
    {
      id: '5',
      title: 'Data analysis specialist',
      description: 'Introduction to Data analysis',
      eventDate: '2027-02-10',
      location: 'main cumpus',
      isPublished: false,
      category: 'Technology',
    },
  ];

  private readonly sessions: Session[] = [
    {
      id: '1',
      eventId: '1',
      title: 'Introduction to Cloud',
      startsAt: '2027-05-15T09:00:00',
      endsAt: '2027-05-15T06:00:00',
      room: 'Room 101',
    },
    {
      id: '2',
      eventId: '1',
      title: 'Cloud Security',
      startsAt: '2027-04-18T16:00:00',
      endsAt: '2027-04-18T05:00:00',
      room: 'Room 102',
    },
    {
      id: '3',
      eventId: '1',
      title: 'Cloud Security',
      startsAt: '2027-03-15T14:00:00',
      endsAt: '2027-03-15T06:00:00',
      room: 'Room 103',
    },
    {
      id: '4',
      eventId: '1',
      title: 'Cloud Security',
      startsAt: '2027-01-16T04:00:00',
      endsAt: '2027-01-16T07:00:00',
      room: 'Room 104',
    },
    {
      id: '5',
      eventId: '1',
      title: 'Cloud Security',
      startsAt: '2027-02-15T09:00:00',
      endsAt: '2027-02-15T06:00:00',
      room: 'Room 104',
    },
  ];
  private readonly eventCategories = ['Technology', 'Sport'];

  async findAll() {
    const { data, error } = await supabase.from('events').select('*');
    if (error) throw new Error(error.message);
    return data;

  }
  findUpcoming() {
    return this.events.filter(
      (event) => new Date(event.eventDate).getTime() > Date.now(),
    );
  }
  async findOne(id: string) {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', id)
      .single();
    if (error || !data) {
      throw new NotFoundException('Event not found');
    }
    return data;
  }

  findSessions(eventId: string) {
    return this.sessions.filter((session) => session.eventId === eventId);
  }
  findOneSession(eventId: string, sessionId: string) {
    const session = this.sessions.find(
      (session) => session.eventId === eventId && session.id === sessionId,
    );

    if (!session) {
      throw new NotFoundException('session not found');
    }
    return session;
  }

  async create(createEventDto: CreateEventDto) {
    const { data, error } = await supabase
      .from('events')
      .insert(createEventDto)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async update(id: string, data: Partial<CreateEventDto>) {
    const { data: result, error } = await supabase
      .from('events')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error || !result) {
      throw new NotFoundException('Event not found');
    }

    return result;
  }

  async remove(id: string) {
    const { data, error } = await supabase
      .from('events')
      .delete()
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundException('Event not found');
    }

    return { message: 'Event deleted' };
  }


  findCategories() {
    return this.eventCategories;
  }
  findByCategory(category: string) {
    return this.events.filter(
      (event) => event.category.toLowerCase() === category.toLowerCase(),
    );
  }
  search(keyword: string) {
    return this.events.filter((event) =>
      event.title.toLowerCase().includes(keyword.toLowerCase()),
    );
  }
  sortByDate() {
    return [...this.events].sort(
      (a, b) =>
        new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime(),
    );
  }
  sortByDateDescending() {
    return [...this.events].sort(
      (a, b) =>
        new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime(),
    );
  }

  findPublished() {
    return this.events.filter((event) => event.isPublished === true);
  }
  findUnpublished() {
    return this.events.filter((event) => event.isPublished === false);
  }

  findPaginated(page: number, limit: number) {
    const startIndex = (page - 1) * limit;

    const data = this.events.slice(startIndex, startIndex + limit);

    return {
      data,
      total: this.events.length,
      page,
      limit,
      totalPages: Math.ceil(this.events.length / limit),
    };






  }
}
