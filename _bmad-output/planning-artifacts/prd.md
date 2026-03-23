---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-02b-vision
  - step-02c-executive-summary
  - step-03-success
  - step-04-journeys
  - step-05-domain
  - step-06-innovation
  - step-07-project-type
  - step-08-scoping
  - step-09-functional
  - step-10-nonfunctional
  - step-11-polish
inputDocuments: []
workflowType: 'prd'
classification:
  projectType: web_app
  domain: general
  complexity: low-medium
  projectContext: greenfield
---

# Product Requirements Document - bmad

**Author:** Admin
**Date:** 2026-03-17

## Executive Summary

Hệ thống lưu trữ và truyền file trên nền tảng web, được thiết kế cho môi trường tổ chức (enterprise/internal), với kiểm soát phân quyền chặt chẽ và tối ưu hiệu suất truyền file dựa trên điều kiện mạng (local vs internet).

**Vấn đề được giải quyết:**
Hiệu suất truyền file lớn bị hạn chế khi sử dụng các hệ thống cloud thông thường trong cùng mạng nội bộ. Hệ thống tự động nhận diện điều kiện mạng của client (local network vs internet) và tối ưu đường truyền tương ứng. Khi client và server cùng mạng nội bộ, việc truyền file được giữ trong LAN, giúp tăng tốc độ đáng kể và giảm phụ thuộc vào băng thông internet.

**Target Users:**
- Regular Users: Người dùng thông thường upload, lưu trữ và chia sẻ file
- Administrators: Quản trị viên quản lý và kiểm duyệt file

### What Makes This Special

1. **Network-Aware Transfer Optimization:** Hệ thống tự động nhận diện client đang kết nối từ local network hay internet. Khi client cùng mạng nội bộ với server, file transfer được giữ trong LAN - tăng tốc độ đáng kể và giảm phụ thuộc băng thông internet.

2. **Moderation Workflow:** Tất cả file upload đều bắt đầu ở trạng thái "pending" và cần được admin approve trước khi chia sẻ. Đảm bảo nội dung được kiểm tra trước khi phân phối.

3. **Role-Based Access Control (RBAC):** Phân quyền rõ ràng giữa Regular Users và Administrators. Users chỉ quản lý file của mình, Admins có quyền quản lý toàn bộ hệ thống.

## Project Classification

| Thuộc tính | Giá trị |
|------------|---------|
| **Project Type** | Web Application |
| **Domain** | General (Enterprise Tool) |
| **Complexity** | Low-Medium |
| **Project Context** | Greenfield (New Product) |

## Success Criteria

### 1. Hiệu suất truyền file (Performance)

- **LAN vs Internet Speed:** Trong cùng điều kiện test, tốc độ truyền file trong môi trường LAN phải cao hơn tối thiểu 2-3 lần so với khi truyền qua internet.
- **File 100MB:** Thời gian upload/download file kích thước 100MB trong LAN không vượt quá 10 giây.
- **Concurrent Transfers:** Hệ thống có thể xử lý đồng thời tối thiểu 5 upload/download mà không bị giảm hiệu suất đáng kể.

### 2. Độ trễ xử lý (Latency)

- **Upload → Pending:** Thời gian từ khi user upload file đến khi admin nhìn thấy trong danh sách pending ≤ 2 giây.
- **Approve → Notification:** Thời gian từ khi admin approve file đến khi user nhận được thông báo ≤ 3 giây (near real-time).

### 3. Độ chính xác phân quyền (Authorization Accuracy)

- 100% các hành động truy cập file phải tuân thủ đúng role và quyền hạn:
  - User không thể truy cập file không được share
  - User không thể xóa file không phải của mình
  - Admin có thể truy cập và quản lý toàn bộ file

### 4. Trải nghiệm tìm kiếm (Search Experience)

- **Search Response:** Kết quả tìm kiếm file trả về trong ≤ 1 giây với dataset nhỏ (≤ 10,000 file).
- **Filter Accuracy:** Các chức năng filter (theo trạng thái, ngườiền truy upload, quy cập) hoạt động chính xác và nhất quán.

### 5. Workflow kiểm duyệt (Moderation Workflow)

- **Pending Status:** 100% file upload mới phải ở trạng thái "pending" (trừ khi bật auto-approve).
- **Approve/Reject:** Admin có thể approve/reject file thành công trong 1 thao tác.
- **Restricted Access:** File chưa được approve không thể được download hoặc share.

### 6. Độ tin cậy hệ thống (Reliability)

- **Error Rate:** Tỷ lệ lỗi upload/download < 2% trong điều kiện sử dụng bình thường.
- **Large File Handling:** Hệ thống không bị crash khi xử lý file kích thước lớn (≥ 500MB).

### 7. Nhận diện điều kiện mạng (Network Awareness)

- **Detection Accuracy:** Hệ thống xác định đúng trạng thái mạng (LAN vs internet) trong ≥ 90% trường hợp trong môi trường test.
- **LAN Routing:** Khi ở LAN, hệ thống thực sự sử dụng đường truyền nội bộ (không đi qua internet).

### 8. Thông báo real-time (Real-time Notification)

- **Instant Notification:** Người dùng nhận được thông báo ngay khi file được approve mà không cần refresh trang.
- **Connection Stability:** WebSocket hoặc cơ chế tương đương duy trì kết nối ổn định trong suốt phiên làm việc.

### 9. Khả năng sử dụng cơ bản (Usability)

- **User Tasks:** User có thể hoàn thành các tác vụ chính (upload, share, download) mà không cần hướng dẫn chi tiết.
- **Admin Tasks:** Admin có thể dễ dàng truy cập và xử lý danh sách file pending.

## Product Scope

### MVP - Minimum Viable Product

- Authentication & Authorization
- Role-Based Access Control (Regular User, Admin)
- File Upload
- Admin Moderation (approve/reject)
- File Download
- Search
- Filter (status, uploader, access rights)

### Growth Features (Post-MVP)

- Group sharing
- Audit log
- Notification system

### Vision (Future)

- AI auto-categorize
- Advanced analytics
- Multi-server support

## User Journeys

### 1. Regular User – Happy Path

| Step | Action |
|------|--------|
| 1 | User đăng nhập hệ thống |
| 2 | Upload file |
| 3 | File ở trạng thái "pending" |
| 4 | Admin approve file |
| 5 | User nhận notification khi file được approve |
| 6 | User có thể download file |
| 7 | User có thể search và filter file của mình |

### 2. Regular User – Edge Cases

| # | Scenario |
|---|----------|
| 1 | Upload file lớn (≥ 500MB) |
| 2 | Upload bị gián đoạn → retry upload |
| 3 | Upload file trùng tên |
| 4 | Không có quyền truy cập file của user khác |
| 5 | File bị reject bởi admin |
| 6 | Tìm kiếm file theo tên hoặc filter theo trạng thái |

### 3. Admin User – Core Journey

| Step | Action |
|------|--------|
| 1 | Admin đăng nhập hệ thống |
| 2 | Xem danh sách file pending |
| 3 | Approve hoặc reject file |
| 4 | Xem danh sách tất cả file |
| 5 | Search và filter theo user, trạng thái, thời gian |

### 4. Network-Aware Behavior

| Step | Behavior |
|------|----------|
| 1 | Hệ thống tự động xác định client đang ở LAN hay internet |
| 2 | Nếu cùng LAN với server → sử dụng đường truyền nội bộ (tối ưu tốc độ) |
| 3 | Nếu qua internet → sử dụng đường truyền internet bình thường |

## Web Application Specific Requirements

### Technical Architecture

- **SPA Architecture:** Single Page Application sử dụng modern JavaScript framework
- **Browser Support:** Chrome (latest 2 versions), Edge (latest 2 versions)
- **No SEO Required:** Không cần index hay search engine optimization

### Real-time Requirements

- **WebSocket:** Duy trì kết nối persistent cho real-time notifications
- **Fallback:** Polling mechanism nếu WebSocket không khả dụng

### Performance Targets

- **Initial Load:** ≤ 3 giây cho first contentful paint
- **Time to Interactive:** ≤ 5 giây
- **Bundle Size:** Tối ưu để giảm initial load time

### Accessibility

- **WCAG Basic:** Đáp ứng mức basic accessibility
  - Keyboard navigation
  - Sufficient color contrast
  - Screen reader compatible (basic)

## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** Problem-Solving MVP - tập trung giải quyết vấn đề cụ thể (file transfer với moderation + LAN optimization)

**Resource Requirements:** 
- Minimum team: 1 Backend Developer + 1 Frontend Developer
- Tech stack: Modern JavaScript framework (SPA) + REST API backend

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
1. Regular User - Happy Path (login, upload, wait for approval, download)
2. Regular User - Edge Cases (large file, retry, search/filter)
3. Admin User - Core Journey (login, view pending, approve/reject, search/filter)
4. Network-Aware Behavior (auto-detect LAN vs Internet)

**Must-Have Capabilities:**
- Authentication & Authorization (login/logout, session management)
- Role-Based Access Control (Regular User, Admin)
- File Upload (single file, chunked for large files ≥500MB)
- Admin Moderation (view pending, approve, reject)
- File Download (authenticated access)
- Search & Filter (by name, status, uploader, date)
- Network-Aware Transfer (detect LAN vs Internet, optimize routing)
- Real-time Notification (WebSocket, fallback to polling)

### Post-MVP Features

**Phase 2 (Growth):**
- Group Sharing (share file with multiple users/groups)
- Audit Log (track user actions for compliance)
- Enhanced Notification System (email notifications, preferences)

**Phase 3 (Vision):**
- AI Auto-categorize (automatic file categorization)
- Advanced Analytics (usage statistics, trends)
- Multi-server Support (horizontal scaling)

### Risk Mitigation Strategy

**Technical Risks:**
- Network Detection Complexity: Implement with fallback to internet routing; comprehensive testing in various network environments
- Large File Handling: Use chunked upload with resume capability

**Market Risks:**
- Validate LAN optimization value through user testing
- Gather feedback on moderation workflow efficiency

**Resource Risks:**
- Start with minimum viable team
- Focus on core features first, defer non-essential features

## Functional Requirements

### 1. Authentication & Authorization

| ID | Requirement |
|----|-------------|
| FR1 | Users can register and login to the system |
| FR2 | Users can logout of the system |
| FR3 | System can authenticate users via session management |
| FR4 | Users can only access files they own or are shared with |
| FR5 | Admins can access and manage all files in the system |

### 2. File Management

| ID | Requirement |
|----|-------------|
| FR6 | Users can upload files to the system |
| FR7 | Users can download files they have access to |
| FR8 | Users can delete their own uploaded files |
| FR9 | Admins can delete any file in the system |
| FR10 | Uploaded files are stored securely with proper access control |

### 3. Moderation Workflow

| ID | Requirement |
|----|-------------|
| FR11 | All newly uploaded files start in "pending" status |
| FR12 | Admins can view list of pending files |
| FR13 | Admins can approve pending files |
| FR14 | Admins can reject pending files |
| FR15 | File status changes are tracked |
| FR16 | Unapproved files cannot be downloaded |
| FR17 | Unapproved files cannot be shared |

### 4. File Sharing

| ID | Requirement |
|----|-------------|
| FR18 | Users can share files they own with other users |
| FR19 | Users can view files shared with them |
| FR20 | Shared files reflect in the recipient's file list |

### 5. Search & Discovery

| ID | Requirement |
|----|-------------|
| FR21 | Users can search files by name |
| FR22 | Users can filter files by status (pending/approved/rejected) |
| FR23 | Admins can filter files by uploader |
| FR24 | Admins can filter files by upload date |
| FR25 | Search results return within acceptable time |

### 6. Network-Aware Transfer

| ID | Requirement |
|----|-------------|
| FR26 | System can detect if client is on LAN or Internet |
| FR27 | System routes file transfer through LAN when client is on same network |
| FR28 | System routes file transfer through internet when client is external |
| FR29 | Transfer optimization provides measurable performance improvement |

### 7. Real-time Notifications

| ID | Requirement |
|----|-------------|
| FR30 | Users receive notification when their file is approved |
| FR31 | Users receive notification when their file is rejected |
| FR32 | Notifications are delivered in real-time without page refresh |
| FR33 | System maintains stable connection for notification delivery |

### 8. User Dashboard

| ID | Requirement |
|----|-------------|
| FR34 | Users can view list of their uploaded files |
| FR35 | Users can view list of files shared with them |
| FR36 | Users can view status of their pending files |

## Non-Functional Requirements

### Performance

| NFR ID | Requirement | Target |
|--------|-------------|--------|
| NFR1 | LAN vs Internet Speed | LAN ≥ 2-3x faster than internet (same test conditions) |
| NFR2 | File 100MB in LAN | ≤ 10 seconds |
| NFR3 | Concurrent Transfers | ≥ 5 simultaneous upload/download |

### Latency

| NFR ID | Requirement | Target |
|--------|-------------|--------|
| NFR4 | Upload → Pending visible | ≤ 2 seconds |
| NFR5 | Approve → Notification | ≤ 3 seconds (near real-time) |
| NFR6 | Search response | ≤ 1 second (≤10,000 files) |

### Reliability

| NFR ID | Requirement | Target |
|--------|-------------|--------|
| NFR7 | Upload/Download error rate | < 2% |
| NFR8 | Large file handling (≥500MB) | No crash |

### Security

| NFR ID | Requirement |
|--------|-------------|
| NFR9 | All data encrypted at rest and in transit |
| NFR10 | Role-based access enforced 100% |
| NFR11 | Users cannot access files not shared with them |

### Network Awareness

| NFR ID | Requirement | Target |
|--------|-------------|--------|
| NFR12 | LAN detection accuracy | ≥ 90% |
| NFR13 | LAN routing | Actually uses local network (not internet) |

### Usability

| NFR ID | Requirement |
|--------|-------------|
| NFR14 | User can complete core tasks (upload, share, download) without detailed instructions |
| NFR15 | Admin can easily access and process pending files |
