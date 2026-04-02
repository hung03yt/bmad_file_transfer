# Epic 6: Network-Aware Transfer

## Story 6.1: LAN Detection
- **Description:** System can detect if client is on LAN or Internet
- **Priority:** Must Have
- **Dependencies:** 1.1, 1.2

## Story 6.2: LAN Routing
- **Description:** System routes file transfer through LAN when client is on same network
- **Priority:** Must Have
- **Dependencies:** 2.1, 2.2, 6.1

## Story 6.3: Internet Routing
- **Description:** System routes file transfer through internet when client is external
- **Priority:** Must Have
- **Dependencies:** 2.1, 2.2, 6.1

## Story 6.4: Performance Optimization
- **Description:** Transfer optimization provides measurable performance improvement (LAN ≥ 2-3x faster)
- **Priority:** Must Have
- **Dependencies:** 6.2, 6.3
