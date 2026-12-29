# Conceptual Architecture

> **Status:** Conceptual overview — subject to revision during active development. Does not disclose private source code or confidential implementation details.

![Mira-OS conceptual architecture diagram](../assets/diagrams/conceptual-architecture.svg)

## Layer Breakdown

### 01 — Underlying Android Platform (Unchanged Foundation)
Mira-OS does not replace the Android kernel or firmware. All execution still sits atop standard Android sandboxing, hardware interfaces, available Android APIs, and user-granted permissions.

### 02 — Linux Userspace (PRoot · Non-Root)
Linux distributions such as the planned Debian base (and potential optional environments like Arch Linux or Kali Linux) are intended to operate in userspace via **PRoot**.

**Important distinction:** PRoot provides userspace filesystem/system-call translation. It does **not** grant native Linux kernel access or root privileges on an unrooted Android device.

### 03 — Mira-OS Environment & Tooling Layer
This conceptual layer ties together:

- An **integrated terminal** bridging supported native commands and Linux userspace
- **Core environment logic** coordinating workspaces, sessions, and configuration
- A planned **application and tool repository** concept for Mira-specific software
- An **authentication gate** requiring device-lock or biometric confirmation before sensitive Mira-OS operations

Requiring biometric or device-lock authentication protects sensitive operations inside Mira-OS; it does **not** elevate Android OS privileges beyond what the platform permits.

### 04 — Interface & Workspace Layer
The user-facing layer envisions floating windows, multiple workspaces, account profiles (with an initial administrator role concept), customizable themes, and desktop-oriented navigation.

## Security Philosophy

- Respect Android's underlying permission and security architecture
- Clearly separate standard operations from sensitive administrative operations
- Clearly distinguish PRoot userspace behavior from root-only capabilities
- Keep internal implementation details inside the private development repository
