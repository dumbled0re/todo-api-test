# Current Task: TODO API Backend

## Overview
Simple TODO API with Node.js, Express, and MySQL (Prisma ORM)

## Requirements
- Basic CRUD operations for TODO items
- RESTful API design
- MySQL database with Prisma ORM

## Tasks
| # | Task | Status | Agent | Worktree |
|---|------|--------|-------|----------|
| 1 | GitHubリポジトリ作成 | ✅ | Claude | - |
| 2 | プロジェクト基盤構築 | 🔨 | Claude | main |
| 3 | GET /todos | ⏳ | Claude | worktree/get-all |
| 4 | GET /todos/:id | ⏳ | Claude | worktree/get-one |
| 5 | POST /todos | ⏳ | Codex | worktree/post |
| 6 | PUT /todos/:id | ⏳ | Claude | worktree/put |
| 7 | DELETE /todos/:id | ⏳ | Claude | worktree/delete |
| 8 | 統合・レビュー | ⏳ | Claude + Codex | main |
| 9 | PR作成 | ⏳ | Claude | - |

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /todos | Get all todos |
| GET | /todos/:id | Get single todo |
| POST | /todos | Create todo |
| PUT | /todos/:id | Update todo |
| DELETE | /todos/:id | Delete todo |

## Tech Stack
- Runtime: Node.js
- Framework: Express
- Database: MySQL
- ORM: Prisma

## Constraints
- Keep it simple (basic CRUD only)
- Follow RESTful conventions
- Use Prisma for type-safe database access
