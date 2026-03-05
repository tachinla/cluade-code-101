# Tasks Module

CRUD module for task management — used as the main demo in the workshop.

## Module Overview
- In-memory storage (no database) for simplicity
- Full CRUD: create, read (list + single), update, delete
- Filter by status (OPEN / DONE)
- UUID-based IDs generated server-side

## Key Design Decisions
- `TasksService` owns the data store (private array)
- DTOs validate incoming requests
- Entity defines the shape of a Task
- Controller is thin — delegates all logic to service
- Throw `NotFoundException` when task ID not found
