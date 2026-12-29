# Security Policy

## Scope

This policy covers the public **Mira-OS** website repository and public security inquiries related to Mira-OS.

- This repository contains static documentation, conceptual visuals, and (once built) public website files.
- Core Mira-OS source code is maintained in a separate private repository.

## Reporting a Vulnerability or Sensitive Issue

If you discover a security concern, accidental exposure of private information, or broken link/impersonation risk affecting the Mira-OS website or identity, please report it privately rather than opening a public issue:

- **Email:** `miracle.exe2@gmail.com`

Include a clear description of the issue, the affected file or URL, and steps to reproduce if applicable.

## Security Expectations for Mira-OS

- Mira-OS is designed to respect Android's underlying security and permission model.
- PRoot-based Linux userspace environments run **without** automatically granting Android root access or direct native kernel privileges.
- Device-lock or biometric authentication gates inside Mira-OS control access to sensitive Mira-OS operations; they do not bypass Android security restrictions.
