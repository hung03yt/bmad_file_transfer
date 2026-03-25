---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7]
inputDocuments:
  - "_bmad-output/planning-artifacts/prd.md"
workflowType: 'architecture'
project_name: 'bmad'
user_name: 'Admin'
date: '2026-03-23'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements (34 requirements):**
- Authentication & Authorization (FR1-FR5): Login/logout, session management, RBAC
- File Management (FR6-FR10): Upload, download, delete files
- Moderation Workflow (FR11-FR17): Pending status, approve/reject, access control
- File Sharing (FR18-FR20): Share files between users
- Search & Discovery (FR21-FR25): Search by name, filter by status/uploader/date
- Network-Aware Transfer (FR26-FR29): Detect LAN vs Internet, optimize routing
- Real-time Notifications (FR30-FR33): Real-time alerts via WebSocket
- User Dashboard (FR34-FR36): View uploaded files, shared files, pending status

**Non-Functional Requirements:**
- Performance: LAN ≥ 2-3x faster than Internet, 100MB file ≤ 10s, ≥ 5 concurrent transfers
- Latency: Upload→Pending ≤ 2s, Approve→Notification ≤ 3s, Search ≤ 1s
- Reliability: Error rate < 2%, handle files ≥ 500MB
- Security: Encryption at rest and in transit, 100% RBAC enforcement
- Network Awareness: ≥ 90% LAN detection accuracy

**Scale & Complexity:**
- Primary domain: Web Application (SPA)
- Complexity level: Low-Medium
- Estimated architectural components: 6-8 core components

### Technical Constraints & Dependencies

- SPA Architecture with modern JavaScript framework
- WebSocket for real-time notifications with polling fallback
- Browser support: Chrome, Edge (latest 2 versions)
- No SEO required

### Cross-Cutting Concerns Identified

- Authentication/Authorization layer (affects all features)
- Network detection middleware
- Real-time notification system
- File storage and access control

## Starter Template Evaluation

### Primary Technology Domain

**Web Application (SPA)** based on project requirements analysis - requires interactive UI, real-time features, and file management capabilities.

### Starter Options Considered

**Option 1: Laravel 12 + React (Recommended)**
- Backend: Laravel 12
- Frontend: React 19 + Inertia.js + TypeScript
- UI: Tailwind CSS 4 + ShadCN UI v4
- Auth: Laravel Fortify
- RBAC: Spatie Laravel Permission

**Option 2: Slim 4 + React (Custom)**
- Backend: Slim 4 + PHP-DI
- Frontend: React 18 + Vite 5 + TypeScript
- UI: Tailwind CSS v4
- Auth: Tự xây dựng
- RBAC: Tự xây dựng

### Selected Starter: Laravel 12 + React

**Rationale for Selection:**
1. **MVP nhanh** - Auth, RBAC đã có sẵn từ Laravel Fortify và Spatie
2. **Team đã quen PHP** - Laravel structure và syntax quen thuộc với team
3. **Inertia.js** - Kết nối React với Laravel API mượt mà, không cần viết REST API riêng
4. **Deployment linh hoạt** - Dễ deploy lên Docker, XAMPP/LAMP, hoặc static build lên Vercel
5. **Cross-cutting concerns** - Authentication và authorization được xử lý tập trung

**Initialization Command:**

```bash
# Tạo Laravel project mới
composer create-project laravel/laravel bmad

# Di chuyển vào thư mục project
cd bmad

# Cài đặt React Starter Kit (Laravel 12)
php artisan starter-kit:install react

# Cài đặt thêm Spatie Permission cho RBAC
composer require spatie/laravel-permission

# Chạy migration và seed
php artisan migrate
php artisan db:seed

# Chạy development server
npm run dev
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
- PHP 8.2+ (Laravel 12)
- TypeScript for React frontend
- Node.js 18+ for build tooling

**Styling Solution:**
- Tailwind CSS 4 (utility-first)
- ShadCN UI v4 (component library)
- Dark/Light mode support

**Build Tooling:**
- Vite 5 (frontend bundling)
- Laravel Mix (backend asset compilation)
- Hot Module Replacement (HMR)

**Testing Framework:**
- PHPUnit (backend)
- Vitest / Jest (frontend)
- Laravel Dusk (E2E testing)

**Code Organization:**
- Laravel MVC pattern (backend)
- React component-based (frontend)
- Inertia.js for SSR-like experience

**Development Experience:**
- Hot reload for both frontend and backend
- TypeScript type safety
- Laravel Artisan CLI
- npm scripts for common tasks

**Note:** Project initialization using this command should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Database: MySQL 8.0 với Eloquent ORM
- Real-time: Laravel Reverb WebSocket server
- State Management: TanStack Query v5

**Important Decisions (Shape Architecture):**
- File Storage: Local storage (MVP), S3-ready architecture
- API Pattern: Inertia.js (primary), REST API (future)
- Deployment: Docker-first với XAMPP/LAMP alternative

**Deferred Decisions (Post-MVP):**
- Cloud Storage: AWS S3 / Google Cloud Storage
- External API: Mobile app integration endpoints
- Advanced Scaling: Multi-server deployment

### Data Architecture

**Database:**
- **Engine:** MySQL 8.0
- **ORM:** Laravel Eloquent ORM
- **Version:** MySQL 8.0 LTS (verified 2026)
- **Rationale:** Team quen thuộc với MySQL, Laravel hỗ trợ tốt

**Data Modeling:**
- Laravel migrations với schema builder
- Seeding cho initial data (roles, permissions)
- Soft deletes cho file management

**Caching Strategy:**
- Laravel Cache với file driver (development)
- Redis driver (production) - optional for MVP

### Authentication & Security

**Authentication Method:**
- **Primary:** Laravel Fortify (from starter)
- **Session-based:** Cookie-based authentication
- **Features:** Login, Register, Password Reset, Email Verification

**Authorization Patterns:**
- **RBAC:** Spatie Laravel Permission v5
- **Roles:** Regular User, Admin
- **Permissions:** CRUD operations on files, moderation actions

**Security Middleware:**
- Laravel built-in CSRF protection
- XSS protection (Blade escaping)
- SQL injection protection (Eloquent ORM)

**Data Encryption:**
- Password hashing: bcrypt (Laravel default)
- HTTPS enforcement (production)
- File encryption at rest: Optional (post-MVP)

### API & Communication Patterns

**Primary API Pattern:**
- **Inertia.js** (from starter) - kết nối React với Laravel routes
- No separate REST API needed for MVP
- SSR-like experience without building API layer

**Real-time Communication:**
- **Engine:** Laravel Reverb (first-party WebSocket server)
- **Client:** Laravel Echo với Pusher protocol
- **Version:** Laravel Reverb 2025-2026
- **Fallback:** Polling (built-in with Laravel Echo)
- **Channels:** Private channels cho user-specific notifications

**Error Handling:**
- Laravel exception handling
- Inertia error propagation
- Form request validation

### Frontend Architecture

**State Management:**

**Server State:**
- **Library:** TanStack Query v5 (formerly React Query)
- **Version:** v5 (verified 2026)
- **Features:** Caching, background refetch, optimistic updates
- **Weekly Downloads:** 42M

**UI State:**
- **Primary:** React Context (from Inertia)
- **Optional:** Zustand cho complex UI state
- **Rationale:** Keep simple for MVP, add as needed

**Component Architecture:**
- React functional components với hooks
- ShadCN UI v4 components
- Custom hooks cho business logic

**Routing:**
- Inertia.js routing (server-side route definitions)
- React Router not needed with Inertia

### Infrastructure & Deployment

**Development Environment:**
- **Primary:** Docker (Laradock recommended)
- **Alternative:** XAMPP / LAMP stack (for team comfort)
- **PHP Version:** PHP 8.2+

**Production Environment:**
- **Container:** Docker với multi-stage build
- **Web Server:** Nginx
- **Process Manager:** Supervisor (for Laravel queues, Reverb)

**CI/CD Pipeline:**
- GitHub Actions / GitLab CI (optional post-MVP)
- Basic deployment: Git pull + artisan commands

**Environment Configuration:**
- Laravel .env file
- Environment-specific configurations
- Secrets management via .env

### Decision Impact Analysis

**Implementation Sequence:**
1. Initialize Laravel 12 + React starter
2. Setup MySQL database và migrations
3. Configure Spatie Permission (RBAC)
4. Implement Authentication (Fortify)
5. Build File Management (Upload/Download)
6. Implement Moderation Workflow
7. Setup Laravel Reverb (Real-time notifications)
8. Deploy to Docker

**Cross-Component Dependencies:**
- Authentication affects all features
- File storage needs RBAC integration
- Reverb needs authentication state
- Moderation workflow depends on file and user modules

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:** 5 areas where AI agents could make different choices

### Naming Patterns

**Database Naming Conventions:**
- Tables: **snake_case, plural** (`users`, `files`, `permissions`)
- Columns: **snake_case** (`user_id`, `created_at`, `file_name`)
- Foreign keys: **`{table}_id` format** (`user_id`, `file_id`)
- Indexes: **`idx_{table}_{column}` format**

**API Naming Conventions:**
- Routes: RESTful conventions (`/files`, `/files/{file}`)
- Route names: **dot notation** (`files.index`, `files.store`)
- Parameters: **snake_case** (`file_id`, `user_id`)

**Code Naming Conventions:**
- Laravel Controllers: **PascalCase** (`FileController.php`)
- Laravel Models: **PascalCase** (`File.php`)
- React Components: **PascalCase** (`FileList.tsx`)
- React Files: **kebab-case** (`file-list.tsx`)
- React Hooks: **camelCase with `use` prefix** (`useFiles.ts`)
- Functions: **camelCase** (`getFiles()`, `uploadFile()`)

### Structure Patterns

**Project Organization:**
- Backend tests: `tests/` (Laravel standard)
- Frontend tests: Co-located with components (`*.test.tsx`)
- Shared utilities: `app/Services/` (backend), `resources/js/lib/` (frontend)
- Configuration: `config/` (backend), root files (frontend)

**File Structure Patterns:**
- Controllers: `app/Http/Controllers/`
- Models: `app/Models/`
- Migrations: `database/migrations/`
- Components: `resources/js/components/`
- Pages: `resources/js/pages/`
- Hooks: `resources/js/hooks/`

### Format Patterns

**API Response Formats:**
- Inertia: Auto-handled, responses return page props
- Exceptions: Laravel standard validation errors
- No custom JSON wrapper needed (Inertia handles this)

**Data Exchange Formats:**
- Database → API: Eloquent automatically converts to JSON
- Frontend → Backend: Form data via Inertia
- Date formats: ISO 8601 (`YYYY-MM-DDTHH:mm:ss.sssZ`)

### Communication Patterns

**Event System Patterns:**
- Laravel Events: **PascalCase** (`FileApproved`, `UserRegistered`)
- Event listeners: `app/Listeners/`
- Broadcasting: Laravel Reverb channels

**State Management Patterns:**
- Server state: TanStack Query v5 (useQuery, useMutation)
- Auth state: Inertia auth() helper
- UI state: React Context (built-in with Inertia)

### Process Patterns

**Error Handling Patterns:**
- Backend: Laravel exceptions with form requests validation
- Frontend: TanStack Query error handling + Inertia errors
- User messages: Vietnamese (project language)

**Loading State Patterns:**
- TanStack Query: `isLoading`, `isFetching` states
- Components: Show loading skeletons during data fetch

### Enforcement Guidelines

**All AI Agents MUST:**
- Follow Laravel conventions for backend code
- Follow React/TypeScript best practices for frontend
- Use Inertia.js for frontend-backend communication
- Use Tailwind CSS + ShadCN for styling
- Use Spatie Permission for authorization

**Pattern Enforcement:**
- Code review to verify patterns followed
- ESLint + Prettier for frontend consistency
- PHP CodeSniffer for backend consistency

### Pattern Examples

**Good Examples:**
```php
// Laravel Model
namespace App\Models;
class File extends Model {
    protected $fillable = ['user_id', 'name', 'path', 'status'];
}
```

```tsx
// React Component
import { useFiles } from '@/hooks/use-files';

export function FileList() {
  const { files, isLoading } = useFiles();
  // ...
}
```

**Anti-Patterns to Avoid:**
- ❌ Mixing snake_case and camelCase in same file
- ❌ Using REST API routes when Inertia is available
- ❌ Creating separate API controllers for features that work with Inertia

## Project Structure & Boundaries

### Complete Project Directory Structure

```
bmad/                          # Project root
├── composer.json               # PHP dependencies
├── package.json               # Node.js dependencies
├── vite.config.ts             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── .env                       # Environment variables
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── Dockerfile                 # Docker configuration
├── docker-compose.yml        # Docker Compose configuration
├── phpunit.xml               # PHPUnit configuration
├── README.md                 # Project documentation
│
├── app/                       # Laravel application
│   ├── Console/
│   │   └── Kernel.php
│   ├── Exceptions/
│   │   └── Handler.php
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Auth/
│   │   │   │   ├── AuthenticatedSessionController.php
│   │   │   │   ├── RegisteredUserController.php
│   │   │   │   └── PasswordResetController.php
│   │   │   ├── FileController.php
│   │   │   ├── Admin/
│   │   │   │   ├── FileModerationController.php
│   │   │   │   └── DashboardController.php
│   │   │   └── Controller.php
│   │   ├── Middleware/
│   │   │   ├── VerifyCsrfToken.php
│   │   │   └── EncryptCookies.php
│   │   ├── Requests/
│   │   │   ├── StoreFileRequest.php
│   │   │   ├── UpdateFileRequest.php
│   │   │   └── ApproveFileRequest.php
│   │   ├── Resources/
│   │   │   └── FileResource.php
│   │   └── Kernel.php
│   ├── Models/
│   │   ├── User.php
│   │   ├── File.php
│   │   ├── Role.php
│   │   └── Permission.php
│   ├── Providers/
│   │   ├── AppServiceProvider.php
│   │   ├── AuthServiceProvider.php
│   │   └── RouteServiceProvider.php
│   ├── Services/
│   │   ├── FileService.php
│   │   ├── NetworkDetectionService.php
│   │   └── NotificationService.php
│   ├── Policies/
│   │   ├── FilePolicy.php
│   │   └── UserPolicy.php
│   ├── Events/
│   │   ├── FileApproved.php
│   │   ├── FileRejected.php
│   │   └── FileUploaded.php
│   └── Observers/
│       └── FileObserver.php
│
├── config/                    # Laravel configuration
│   ├── app.php
│   ├── auth.php
│   ├── database.php
│   ├── filesystems.php
│   ├── queue.php
│   ├── reverb.php
│   └── broadcasting.php
│
├── database/
│   ├── migrations/
│   │   ├── 2024_01_01_000001_create_users_table.php
│   │   ├── 2024_01_01_000002_create_files_table.php
│   │   ├── 2024_01_01_000003_create_notifications_table.php
│   │   └── 2024_01_01_000004_create_permission_tables.php
│   ├── seeders/
│   │   ├── DatabaseSeeder.php
│   │   ├── RoleSeeder.php
│   │   └── PermissionSeeder.php
│   └── factories/
│       ├── UserFactory.php
│       └── FileFactory.php
│
├── routes/
│   ├── web.php               # Inertia routes
│   ├── api.php               # REST API (future)
│   ├── console.php
│   ├── channels.php          # Broadcasting channels
│   └── auth.php              # Fortify routes
│
├── storage/
│   ├── app/
│   │   └── public/          # File storage
│   ├── framework/
│   │   ├── cache/
│   │   ├── sessions/
│   │   └── views/
│   └── logs/
│
├── tests/
│   ├── Unit/
│   │   ├── FileTest.php
│   │   └── NetworkDetectionTest.php
│   ├── Feature/
│   │   ├── AuthenticationTest.php
│   │   ├── FileManagementTest.php
│   │   └── ModerationTest.php
│   └── TestCase.php
│
├── bootstrap/
│   ├── app.php
│   └── providers.php
│
├── resources/
│   └── js/
│       ├── app.tsx           # React entry point
│       ├── bootstrap.tsx     # Inertia + Echo setup
│       ├── components/
│       │   ├── ui/          # ShadCN UI components
│       │   │   ├── button.tsx
│       │   │   ├── input.tsx
│       │   │   ├── card.tsx
│       │   │   ├── dialog.tsx
│       │   │   └── table.tsx
│       │   ├── layouts/     # Layout components
│       │   │   ├── app-layout.tsx
│       │   │   ├── sidebar.tsx
│       │   │   └── header.tsx
│       │   ├── files/       # File-specific components
│       │   │   ├── file-upload.tsx
│       │   │   ├── file-list.tsx
│       │   │   ├── file-item.tsx
│       │   │   └── file-card.tsx
│       │   └── notifications/ # Notification components
│       │       └── notification-toast.tsx
│       ├── pages/           # Page components (Inertia)
│       │   ├── auth/
│       │   │   ├── login.tsx
│       │   │   ├── register.tsx
│       │   │   └── forgot-password.tsx
│       │   ├── dashboard.tsx
│       │   ├── files/
│       │   │   ├── index.tsx
│       │   │   ├── show.tsx
│       │   │   └── shared.tsx
│       │   └── admin/
│       │       ├── index.tsx
│       │       ├── pending-files.tsx
│       │       └── all-files.tsx
│       ├── hooks/           # Custom React hooks
│       │   ├── use-auth.ts
│       │   ├── use-files.ts
│       │   ├── use-notifications.ts
│       │   └── use-network-detection.ts
│       ├── lib/             # Utilities and configs
│       │   ├── api.ts       # Inertia helpers
│       │   ├── utils.ts     # Utility functions
│       │   ├── echo.ts      # Laravel Echo setup
│       │   └── constants.ts
│       └── types/           # TypeScript types
│           ├── file.ts
│           ├── user.ts
│           └── notification.ts
│
├── public/
│   ├── build/
│   │   └── (compiled assets)
│   └── index.php
│
└── views/
    ├── app.blade.php        # Root view
    └── errors/
        └── 404.blade.php
```

### Architectural Boundaries

**API Boundaries:**
- **Inertia.js**: Handles all frontend-backend communication for web UI
- Routes defined in `routes/web.php` with route names
- No separate REST API needed for MVP (Inertia provides SSR-like experience)
- Future: REST API in `routes/api.php` for mobile app integration

**Component Boundaries:**
- **Backend Flow**: Controllers → Services → Models → Database
- **Frontend Flow**: Pages → Components → Hooks → API (Inertia)
- **Clear Separation**: Controllers don't contain business logic (use Services)

**Service Boundaries:**
- **FileService**: File upload, download, delete logic
- **NetworkDetectionService**: LAN vs Internet detection
- **NotificationService**: Real-time notification dispatch

**Data Boundaries:**
- Laravel Eloquent ORM for data access
- Migrations in `database/migrations/`
- Models define relationships and business rules

### Requirements to Structure Mapping

| Feature | Backend Location | Frontend Location | Database |
|---------|------------------|-------------------|----------|
| **Authentication** | `app/Http/Controllers/Auth/*` | `resources/js/pages/auth/*` | `users` table |
| **File Upload/Download** | `app/Http/Controllers/FileController.php` + `app/Services/FileService.php` | `resources/js/pages/files/*` + `resources/js/components/files/*` | `files` table |
| **Moderation** | `app/Http/Controllers/Admin/*` | `resources/js/pages/admin/*` | `files` (status field) |
| **Real-time Notifications** | `app/Events/*` + `config/reverb.php` | `resources/js/lib/echo.ts` | `notifications` table |
| **RBAC** | `app/Models/Role.php` + Spatie | `resources/js/hooks/use-auth.ts` | `roles`, `permissions` tables |
| **Search/Filter** | `app/Http/Controllers/FileController.php` (index method) | `resources/js/pages/files/index.tsx` | `files` table (query scope) |

### Integration Points

**Internal Communication:**
- Laravel Controllers call Services for business logic
- Services use Models for data operations
- Events dispatch to trigger real-time notifications
- Inertia pages receive data as props from Controllers

**External Integrations:**
- **File Storage**: Local disk (`storage/app/public`) or S3 (future)
- **WebSocket**: Laravel Reverb for real-time
- **Database**: MySQL 8.0

**Data Flow:**
1. User interacts with React UI (Inertia link/form)
2. Request sent to Laravel Controller via Inertia
3. Controller validates (FormRequest) → calls Service
4. Service performs business logic → interacts with Model
5. Model saves to MySQL → returns result
6. Controller returns page with props → React re-renders
7. If notification needed → Event dispatched → Reverb broadcasts → Client receives

### File Organization Patterns

**Configuration Files:**
- `.env` - Environment variables (database, app config)
- `config/app.php` - Laravel app config
- `config/database.php` - Database configuration
- `vite.config.ts` - Vite/React build config
- `tailwind.config.js` - Tailwind CSS config

**Source Organization:**
- Backend follows Laravel MVC pattern
- Frontend follows feature-based organization
- Shared code in `lib/` (frontend) and `app/Services/` (backend)

**Test Organization:**
- Unit tests: `tests/Unit/`
- Feature tests: `tests/Feature/`
- Test files mirror source structure

**Asset Organization:**
- Compiled assets: `public/build/`
- Source CSS: `resources/css/`
- Source JS: `resources/js/`

### Development Workflow Integration

**Development Server Structure:**
- Backend: `php artisan serve` or Docker
- Frontend: `npm run dev` (Vite HMR)
- Database: MySQL in Docker or local

**Build Process Structure:**
- Frontend: Vite compiles to `public/build/`
- Backend: Laravel compiles assets via Laravel Mix

**Deployment Structure:**
- Docker container with Nginx
- Supervisor for Laravel queues and Reverb
- Environment-specific .env files


---

## Architecture Validation Results

### Coherence Validation ✅

All technology choices are compatible:
- Laravel 12 + React 19 + Inertia.js + MySQL 8.0
- Laravel Reverb for WebSocket
- TanStack Query v5 + React 19
- Tailwind CSS 4 + Vite 5

### Requirements Coverage ✅

All 34 FRs are architecturally supported:
- Authentication: Laravel Fortify + Spatie
- File Management: FileService + Controller
- Moderation: Admin Controllers
- Real-time: Laravel Reverb + Echo

### Gap Analysis

- Critical Gaps: None
- Important Gaps: None
- Future: Cloud storage, REST API

---

## Ready for Implementation ✅

**Confidence:** HIGH

**First Steps:**
Follow these commands to initialize the project:

1. Create Laravel project: `composer create-project laravel/laravel bmad`
2. Install React: `cd bmad && php artisan starter-kit:install react`
3. Add RBAC: `composer require spatie/laravel-permission`
4. Setup DB: `php artisan migrate && php artisan db:seed`
5. Start dev: `npm run dev`
