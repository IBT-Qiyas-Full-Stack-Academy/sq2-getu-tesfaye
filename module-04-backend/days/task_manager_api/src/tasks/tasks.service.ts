
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

export interface Task {
  id: number;
  title: string;
  description: string;
  ownerId: number;
  createdAt: Date;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  create(dto: CreateTaskDto, userId: number) {
    const task: Task = {
      id: this.nextId++,
      title: dto.title,
      description: dto.description ?? '',
      ownerId: userId,
      createdAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }

  findForUser(userId: number) {
    return this.tasks.filter((task) => task.ownerId === userId);
  }

  findAll() {
    return this.tasks;
  }

  findOne(id: number, user: { userId: number; role: string }) {
    const task = this.tasks.find((item) => item.id === id);
    if (!task) throw new NotFoundException('Task not found');
    if (task.ownerId !== user.userId && user.role !== 'staff') {
      throw new ForbiddenException('This is not your task');
    }
    return task;
  }

  update(id: number, dto: UpdateTaskDto, user: { userId: number; role: string }) {
    const task = this.findOne(id, user);
    Object.assign(task, dto);
    return task;
  }

  remove(id: number, user: { userId: number; role: string }) {
    const task = this.findOne(id, user);
    this.tasks = this.tasks.filter((item) => item.id !== task.id);
    return { message: 'Task deleted' };
  }
}