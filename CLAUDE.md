# Project: Claude Code Workshop Demo

NestJS REST API demo project for Claude Code workshop.

## Tech Stack
- NestJS 11, TypeScript 5.7, Node.js
- Jest 30 for testing
- ESLint 9 (flat config) + Prettier

## Commands
- `npm run build` — compile project
- `npm run start:dev` — run dev server (port 3000)
- `npm test` — run unit tests
- `npm run test:e2e` — run e2e tests
- `npm run lint` — lint and auto-fix

## Project Structure
```
src/
  main.ts                    # App entry point (port from ENV or 3000)
  app.module.ts              # Root module
  app.controller.ts          # Root controller
  app.service.ts             # Root service
  <module-name>/             # Feature modules
    <module-name>.module.ts
    <module-name>.controller.ts
    <module-name>.service.ts
    dto/
      create-<name>.dto.ts
      update-<name>.dto.ts
    entities/
      <name>.entity.ts
    <module-name>.controller.spec.ts
    <module-name>.service.spec.ts
```

## Code Conventions

### General
- Use single quotes, trailing commas (enforced by Prettier)
- Strict TypeScript — avoid `any`
- Use English for code, comments, and commit messages

### NestJS Patterns
- One module per feature, registered in AppModule
- Controllers handle HTTP only — business logic goes in services
- Use DTOs for request validation, entities for data shape
- Use constructor injection (never property injection)
- Prefix all routes: controller-level `@Controller('resource')`, method-level `@Get()`, `@Post()`, etc.
- Return objects/arrays directly — NestJS serializes to JSON automatically
- Use `@HttpCode()` and `@HttpException` for non-default status codes

### Naming
- Files: kebab-case (`task-status.enum.ts`)
- Classes: PascalCase (`TasksService`)
- Methods/variables: camelCase
- DTOs: `Create<Name>Dto`, `Update<Name>Dto`
- Entities: singular PascalCase (`Task`)

### Testing
- Every service and controller must have a `.spec.ts` file
- Use `@nestjs/testing` Test module builder
- Mock dependencies with jest mocks
- Test file lives next to the source file

### Git
- Commit messages in English, concise, imperative mood
- Format: `<type>: <description>` (e.g., `feat: add tasks CRUD module`)
