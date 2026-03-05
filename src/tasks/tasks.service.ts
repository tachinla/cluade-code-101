import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { Task } from './entities/task.entity';
import { TaskStatus } from './task-status.enum';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];

    findAll(status?: TaskStatus): Task[] {
        if (status) {
            return this.tasks.filter((task) => task.status === status);
        }
        return this.tasks;
    }

    findOne(id: string): Task {
        const task = this.tasks.find((task) => task.id === id);
        if (!task) {
            throw new NotFoundException(`Task with ID "${id}" not found`);
        }
        return task;
    }

    create(createTaskDto: CreateTaskDto): Task {
        const task: Task = {
            id: randomUUID(),
            title: createTaskDto.title,
            description: createTaskDto.description,
            status: TaskStatus.OPEN,
        };
        this.tasks.push(task);
        return task;
    }

    updateStatus(id: string, updateTaskStatusDto: UpdateTaskStatusDto): Task {
        const task = this.findOne(id);
        task.status = updateTaskStatusDto.status;
        return task;
    }

    remove(id: string): void {
        const task = this.findOne(id);
        this.tasks = this.tasks.filter((t) => t.id !== task.id);
    }
}
