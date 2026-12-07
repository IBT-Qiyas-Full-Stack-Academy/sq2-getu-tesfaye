
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { posterOptions } from './poster.config';

@Controller('events')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll(@Req() req) {
    return this.eventsService.findAll(req.user);
  }

  @Get(':id')
  findOne(@Req() req, @Param('id') id: string) {
    return this.eventsService.findOne(req.user, id);
  }

  @Post()
  @Roles('ADMIN', 'ORGANIZER')
  create(@Req() req, @Body() dto: CreateEventDto) {
    return this.eventsService.create(req.user, dto);
  }

  @Patch(':id')
  @Roles('ADMIN', 'ORGANIZER')
  update(@Req() req, @Param('id') id: string, @Body() dto: UpdateEventDto) {
    return this.eventsService.update(req.user, id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN', 'ORGANIZER')
  remove(@Req() req, @Param('id') id: string) {
    return this.eventsService.remove(req.user, id);
  }

  @Post(':id/poster')
  @Roles('ADMIN', 'ORGANIZER')
  @UseInterceptors(FileInterceptor('file', posterOptions))
  uploadPoster(
    @Req() req,
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('File is required');
    }
    return this.eventsService.savePoster(req.user, id, file);
  }

  @Get(':id/poster')
  async getPoster(@Req() req, @Param('id') id: string, @Res() res) {
    const posterPath = await this.eventsService.getPosterPath(req.user, id);
    return res.sendFile(posterPath);
  }
}