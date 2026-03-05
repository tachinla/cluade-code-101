import { Test, TestingModule } from '@nestjs/testing';
import { TaskStatus } from './task-status.enum';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';

describe('TasksController', () => {
    let controller: TasksController;
    let service: TasksService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [TasksController],
            providers: [TasksService],
        }).compile();

        controller = module.get<TasksController>(TasksController);
        service = module.get<TasksService>(TasksService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('should create a task', () => {
            const dto = { title: 'Test', description: 'Desc' };
            const result = controller.create(dto);

            expect(result.title).toBe('Test');
            expect(result.status).toBe(TaskStatus.OPEN);
        });
    });

    describe('findAll', () => {
        it('should return all tasks', () => {
            controller.create({ title: 'Task 1', description: 'Desc' });
            controller.create({ title: 'Task 2', description: 'Desc' });

            expect(controller.findAll()).toHaveLength(2);
        });

        it('should filter by status', () => {
            const task = controller.create({
                title: 'Task 1',
                description: 'Desc',
            });
            controller.create({ title: 'Task 2', description: 'Desc' });

            controller.updateStatus(task.id, { status: TaskStatus.DONE });

            expect(controller.findAll(TaskStatus.OPEN)).toHaveLength(1);
            expect(controller.findAll(TaskStatus.DONE)).toHaveLength(1);
        });
    });

    describe('findOne', () => {
        it('should return a single task', () => {
            const task = controller.create({
                title: 'Test',
                description: 'Desc',
            });
            expect(controller.findOne(task.id)).toEqual(task);
        });
    });

    describe('remove', () => {
        it('should remove a task', () => {
            const task = controller.create({
                title: 'Test',
                description: 'Desc',
            });
            controller.remove(task.id);
            expect(controller.findAll()).toHaveLength(0);
        });
    });
});
