# Claude Code Workshop - Session Guide (30 min)

## Session: "Claude Code in Action — AI-Powered NestJS Development"

### Target Audience
Backend developers ที่สนใจใช้ AI ช่วยเขียน code ในงานจริง

### Session Flow

---

## Part 1: Introduction (5 min)

### Claude Code คืออะไร?
- CLI-based AI coding assistant จาก Anthropic
- ทำงานตรงใน terminal ไม่ต้องออกจาก workflow
- เข้าใจ codebase ทั้ง project ผ่าน context

### ทำไมต้อง Claude Code?
- อ่าน/เขียน/แก้ไขไฟล์ได้โดยตรง
- รัน command, test, build ได้
- เข้าใจ project structure และ conventions ผ่าน CLAUDE.md
- ทำงานแบบ agentic — คิด วางแผน ลงมือทำ

### CLAUDE.md คืออะไร?
- ไฟล์ที่บอก Claude ว่า project นี้มี conventions อะไร
- เปรียบเหมือน "onboarding doc" สำหรับ AI
- วางได้หลายระดับ: root, sub-folder, user-specific

**Demo:** เปิดให้ดู CLAUDE.md ที่เตรียมไว้

---

## Part 2: Live Demo - สร้าง Feature จริง (20 min)

### Demo 1: Explore & Understand (3 min)
สาธิตให้เห็นว่า Claude Code เข้าใจ project ได้

```
> อธิบายโครงสร้าง project นี้ให้หน่อย
> AppController ทำอะไรบ้าง?
```

### Demo 2: Generate CRUD Module (7 min)
สร้าง Tasks module แบบ live

```
> สร้าง tasks module ที่มี CRUD ครบ ใช้ in-memory storage
> ตาม NestJS best practices ที่กำหนดไว้ใน CLAUDE.md
```

**จุดที่น่าสนใจ:**
- Claude อ่าน CLAUDE.md แล้วทำตาม conventions
- สร้าง DTO, service, controller, module ครบ
- มี validation pipe ตาม best practice

### Demo 3: เพิ่ม Feature ต่อยอด (5 min)
ต่อยอดจาก module ที่สร้าง

```
> เพิ่ม filter tasks by status (OPEN/DONE)
> เพิ่ม unit test สำหรับ TasksService
```

**จุดที่น่าสนใจ:**
- Claude เข้าใจ code ที่เพิ่งสร้างไป
- เขียน test ตาม pattern ที่มีอยู่

### Demo 4: Debug & Fix (3 min)
สาธิตการแก้ bug

```
> รัน test ให้หน่อย ถ้ามี error ช่วยแก้ด้วย
```

### Demo 5: Git Workflow (2 min)
ใช้ Claude Code ช่วยจัดการ git

```
> /commit
```

**จุดที่น่าสนใจ:**
- สร้าง commit message ที่สื่อความหมาย
- review changes ก่อน commit

---

## Part 3: Tips & Q&A (5 min)

### Tips สำหรับการใช้งานจริง
1. **เขียน CLAUDE.md ให้ดี** — ยิ่งชัดเจน ยิ่งได้ผลลัพธ์ดี
2. **ใช้ plan mode** สำหรับงานซับซ้อน — `shift+tab` เพื่อให้ Claude วางแผนก่อนทำ
3. **แบ่ง task ให้เล็ก** — prompt ที่ชัดเจนได้ผลดีกว่า prompt ยาว
4. **Review เสมอ** — AI ช่วยเร็วขึ้น แต่ dev ยังต้อง review
5. **ใช้ /commit** — ให้ Claude สร้าง commit message

### Useful Commands
| Command | Description |
|---------|-------------|
| `claude` | เปิด interactive mode |
| `claude "prompt"` | one-shot mode |
| `shift+tab` | toggle plan mode |
| `/commit` | commit changes |
| `/clear` | clear context |
| `Esc` | interrupt |

### Q&A
เปิดให้ถามคำถาม

---

## Preparation Checklist
- [ ] `npm install` เรียบร้อย
- [ ] `npm run build` ผ่าน
- [ ] `npm test` ผ่าน
- [ ] Claude Code installed & authenticated
- [ ] Terminal font size ใหญ่พอสำหรับ projector
- [ ] CLAUDE.md files พร้อม
- [ ] Demo code structure พร้อม (src/tasks/)
