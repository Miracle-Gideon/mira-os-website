# Frequently Asked Questions

### Who is the developer of Mira-OS?
Mira-OS is created and developed by **Miracle Gideon**, an independent student developer focused on cybersecurity, systems engineering, Linux and operating systems, low-level computing, programming, and Android system capabilities. See the official [Developer Profile](https://miracle-gideon.github.io/mira-os-website/developer/) or [GitHub (`Miracle-Gideon`)](https://github.com/Miracle-Gideon).

### Is Mira-OS a standalone operating system or Android kernel replacement?
No. `Mira-OS` is the project name for a Linux-inspired computing environment being developed *for* Android. It keeps Android as the underlying host platform and does not replace the Android kernel.

### Is Mira-OS just an Android launcher or terminal app?
No. While it includes desktop-oriented navigation and an integrated terminal, its scope is broader — combining floating window concepts, multiple workspaces, user profiles, Linux userspace integration, permission-aware Android interaction, and a planned tool repository concept.

### Does Mira-OS require root, or does PRoot give root access?
PRoot runs Linux distributions in **userspace** and does **not** automatically grant Android root privileges or native kernel access. Any future capability that depends on elevated Android permissions, specific APIs, or root access will be documented explicitly rather than implied.

### Will Kali Linux or Arch Linux be included?
Debian is the primary target for PRoot Linux userspace integration. Additional downloadable distributions such as Arch Linux and Kali Linux are planned/exploratory options — not shipped or finalized features.

### Is Mira-OS available to download right now?
No. Mira-OS is under development, and no public download or installation guide has been published yet.

### Where is the Mira-OS source code?
The core Mira-OS source repository is **private**. This public repository (`Miracle-Gideon/mira-os-website`) is dedicated solely to the official website, public documentation, conceptual visuals, and approved project updates.

### Are the images in this repository real screenshots?
No. Current visuals under `assets/concepts/` and `assets/diagrams/` are explicitly labeled **conceptual visualizations and architectural diagrams**. Real screenshots will be clearly labeled as such once testable builds are ready to share.
