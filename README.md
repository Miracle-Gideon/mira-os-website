<div align="center">
  <img src="assets/brand/mira-mark.svg" alt="Mira-OS brand mark" width="84" height="84" />
  <h1>Mira-OS</h1>
  <p><strong>THINK BEYOND ANDROID.</strong></p>
  <p>
    An independent, Linux-inspired computing environment being developed for Android by <a href="https://miracle-gideon.github.io/mira-os-website/developer/">Miracle Gideon</a>.
  </p>
  <p>
    <a href="https://miracle-gideon.github.io/mira-os-website/"><strong>Official Website</strong></a>
    &middot;
    <a href="https://miracle-gideon.github.io/mira-os-website/docs/"><strong>Documentation</strong></a>
    &middot;
    <a href="https://miracle-gideon.github.io/mira-os-website/developer/"><strong>Developer Profile</strong></a>
    &middot;
    <a href="https://miracle-gideon.github.io/mira-os-website/roadmap/"><strong>Roadmap</strong></a>
  </p>
  <p>
    <sub>Public website &amp; documentation repository &middot; Project status: Under Development &middot; Core source remains private</sub>
  </p>
</div>

---

![Mira-OS conceptual product render on a dark Android device](assets/concepts/hero-device-concept.jpg)
<sub>*Conceptual product visualization illustrating the intended design direction. Not a live device screenshot.*</sub>

---

## About This Repository

This is the **public-facing website and documentation repository** for **Mira-OS**, maintained separately from the private Mira-OS core source repository.

- **Official Website:** https://miracle-gideon.github.io/mira-os-website/
- **Main Mira-OS source code:** Private (not hosted here).
- **This repository:** Zero-build static website, public documentation, conceptual visual assets, roadmap, changelog, and verified developer identity materials.

Mira-OS is **not yet publicly released**. No downloads, installation packages, or fabricated release dates are published here until a public build is ready and verified.

---

## What Mira-OS Is

Mira-OS explores how Android devices can offer a more flexible, desktop-oriented computing experience while keeping Android as the underlying host platform.

### What Mira-OS Is Not

- A standalone Linux distribution or replacement for the Android kernel
- A rooting tool or mechanism for bypassing Android security boundaries
- Merely a home-screen launcher, wallpaper pack, or theme application
- A finished operating system ready for general public use

---

## Interface & Visual Concept

![Mira-OS conceptual desktop interface preview](assets/concepts/desktop-interface-concept.svg)
<sub>*Conceptual interface mockup illustrating floating panels, workspaces, and non-root PRoot terminal direction. Not a live screenshot. Try the interactive concept workspace preview on the <a href="https://miracle-gideon.github.io/mira-os-website/#preview">official website</a>.*</sub>

---

## Planned & In-Progress Capabilities

> **Accuracy note:** Individual implementation statuses are updated strictly as milestones are verified by the developer.

| Area | Scope | Public Status |
| :--- | :--- | :--- |
| Desktop environment | Floating windows, desktop-oriented navigation, customizable themes | Under Development / Planned |
| Workspaces & profiles | Multiple workspaces and account profiles (with an administrative role concept) | Planned |
| Integrated terminal | Built-in terminal for native Android-accessible commands and Linux userspace | Under Development |
| Linux userspace (PRoot) | Debian integration as the primary target environment | Planned |
| Additional distributions | Potential user-initiated environments such as Arch Linux or Kali Linux | Exploring |
| Android Interaction API | Permission-aware bridge for supported Android device capabilities | Under Development / Planned |
| Access controls | Authentication gate (biometric / device lock) for sensitive Mira-OS actions | Planned |
| App & tool repository | Dedicated repository concept for Mira-specific tools and applications | Planned |

---

## Conceptual Architecture & Security Boundaries

![Mira-OS conceptual architecture diagram](assets/diagrams/conceptual-architecture.svg)

1. **Android stays the foundation.** Mira-OS runs on Android without replacing the Android kernel.
2. **PRoot is not root.** Userspace Linux environments do not grant Android root privileges or direct native kernel access.
3. **Authentication respects Android permissions.** Device-lock/biometric gates protect sensitive Mira-OS actions without bypassing OS-level restrictions.
4. **Public vs. private boundary.** Diagrams depict conceptual layers only and omit confidential implementation details.

See [`docs/architecture.md`](docs/architecture.md) or the web version at [docs/architecture/](https://miracle-gideon.github.io/mira-os-website/docs/architecture/).

---

## Repository Structure

```text
.
├── .github/ISSUE_TEMPLATE/   # Issue templates for website and docs feedback
├── assets/
│   ├── brand/                # Brand mark (SVG), PNG icons, Open Graph card
│   ├── concepts/             # Conceptual renders & vector UI mockup
│   ├── css/                  # Pure Vanilla CSS design system
│   ├── developer/            # Metadata-stripped real portrait of Miracle Gideon
│   ├── diagrams/             # Conceptual architecture diagram (SVG)
│   └── js/                   # Lightweight interactive preview & search JS
├── connect/                  # Connect & official social links page
├── developer/                # Miracle Gideon developer profile page
├── docs/                     # Web docs hub + Markdown copies
├── roadmap/                  # Public roadmap & changelog page
├── 404.html                  # Custom 404 recovery page
├── index.html                # Official Mira-OS homepage
├── llms.txt                  # Concise factual summary for crawlers
├── robots.txt                # Search engine crawl directives
├── sitemap.xml               # XML sitemap for Google Search Console
├── site.webmanifest          # Web app manifest
└── *.md                      # Governance, roadmap, security, notices
```

---

## Developer

<table>
  <tr>
    <td width="110"><img src="assets/developer/miracle-gideon-avatar.jpg" alt="Miracle Gideon" width="96" height="96" /></td>
    <td>
      <strong>Miracle Gideon</strong> — Independent student developer creating Mira-OS.<br />
      Interests: cybersecurity, systems engineering, Linux and operating systems, low-level computing, programming, Android system capabilities, and technical experimentation.<br />
      <a href="https://miracle-gideon.github.io/mira-os-website/developer/">Full Developer Profile</a>
    </td>
  </tr>
</table>

---

## Connect

| Platform | Handle / Contact |
| :--- | :--- |
| GitHub | [`Miracle-Gideon`](https://github.com/Miracle-Gideon) |
| TikTok | [`@miracle.exe2`](https://www.tiktok.com/@miracle.exe2) |
| Instagram | [`miracle.exe2`](https://www.instagram.com/miracle.exe2/) |
| Reddit | [`miracle_exe2`](https://www.reddit.com/user/miracle_exe2/) |
| Discord | `miracle.exe2` *(username)* |
| Email | [`miracle.exe2@gmail.com`](mailto:miracle.exe2@gmail.com) |

*No official YouTube channel exists yet.*

---

<div align="center">
  <sub>Mira-OS — Think Beyond Android. &middot; See <a href="NOTICE.md">NOTICE.md</a> for asset and licensing information.</sub>
</div>
