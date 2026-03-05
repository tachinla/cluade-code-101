import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TaskStatus } from './task-status.enum';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
    let service: TasksService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [TasksService],
        }).compile();

        service = module.get<TasksService>(TasksService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a task with OPEN status', () => {
            const task = service.create({
                title: 'Test Task',
                description: 'Test Description',
            });

            expect(task.id).toBeDefined();
            expect(task.title).toBe('Test Task');
            expect(task.description).toBe('Test Description');
            expect(task.status).toBe(TaskStatus.OPEN);
        });
    });

    describe('findAll', () => {
        it('should return all tasks', () => {
            service.create({ title: 'Task 1', description: 'Desc 1' });
            service.create({ title: 'Task 2', description: 'Desc 2' });

            const tasks = service.findAll();
            expect(tasks).toHaveLength(2);
        });

        it('should filter tasks by status', () => {
            const task = service.create({
                title: 'Task 1',
                description: 'Desc 1',
            });
            service.create({ title: 'Task 2', description: 'Desc 2' });

            service.updateStatus(task.id, { status: TaskStatus.DONE });

            expect(service.findAll(TaskStatus.DONE)).toHaveLength(1);
            expect(service.findAll(TaskStatus.OPEN)).toHaveLength(1);
        });
    });

    describe('findOne', () => {
        it('should return a task by id', () => {
            const created = service.create({
                title: 'Test',
                description: 'Desc',
            });

            const found = service.findOne(created.id);
            expect(found).toEqual(created);
        });

        it('should throw NotFoundException for invalid id', () => {
            expect(() => service.findOne('invalid-id')).toThrow(
                NotFoundException,
            );
        });
    });

    describe('updateStatus', () => {
        it('should update task status', () => {
            const task = service.create({ title: 'Test', description: 'Desc' });

            const updated = service.updateStatus(task.id, {
                status: TaskStatus.DONE,
            });

            expect(updated.status).toBe(TaskStatus.DONE);
        });
    });

    describe('remove', () => {
        it('should remove a task', () => {
            const task = service.create({ title: 'Test', description: 'Desc' });

            service.remove(task.id);

            expect(service.findAll()).toHaveLength(0);
        });

        it('should throw NotFoundException for invalid id', () => {
            expect(() => service.remove('invalid-id')).toThrow(
                NotFoundException,
            );
        });
    });
});
