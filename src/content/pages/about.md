---
title: "About Quassel IRC"
subtitle: "What Quassel IRC is, how its distributed architecture works, and the people behind the project."
---

## What is Quassel?

Quassel IRC is a modern, cross-platform, distributed [IRC](https://en.wikipedia.org/wiki/IRC) client based on the [Qt framework](https://www.qt.io/).

**Distributed** means that one (or multiple) client(s) can attach to and detach from a central core that stays permanently online—much like the popular combination of [screen](https://en.wikipedia.org/wiki/GNU_Screen) and a text-based IRC client such as [WeeChat](https://weechat.org/), and similar to (but much more featureful than) so-called [BNCs](https://en.wikipedia.org/wiki/Bouncer_(networking)). Re-attaching your client shows your IRC session in the same state as you left it in (plus whatever happened while you were gone), even when you re-attach from a different location or device. In addition, Quassel IRC can be used like a traditional client by providing both client and core functionality in one binary. This so-called **Monolithic Client** completely hides the distributed nature, so for a purely local installation, Quassel IRC can be set up very easily.

**Cross-platform** means that Quassel IRC is developed for and tested on Linux, Windows, and macOS. It should also run on any other platform supported by the [Qt library](https://www.qt.io/). Third-party mobile clients for [Android](https://quasseldroid.info/) and [iOS](https://apps.apple.com/app/iquassel/id566844252) also exist.

By **modern** we mean that Quassel IRC provides all the features you expect from a contemporary IRC client, while innovating in many areas. For example, the GUI features a dockable nicklist and topic bar, and you can arrange your channel and query buffers in default or custom views, which are also dockable—so you can arrange your interface as you please. The core/client architecture also enables features like centralized backlog storage, synced highlight and ignore rules, and on-demand history fetching across devices.

Quassel IRC is free and open-source software licensed under the [GNU General Public License (GPL)](https://www.gnu.org/licenses/gpl.html). It collects zero telemetry or user analytics.

## The Quassel IRC Team

The core development team consists of:

- **Manuel "Sputnick" Nickschas**
- **Marcus "EgS" Eggenberger**

Many more people have contributed ideas, patches, translations, packaging, testing, and documentation; they are credited in the *About* dialog of the Quassel client and in the [Git revision history](https://github.com/quassel/quassel). Thanks to everybody helping to make Quassel IRC a great IRC client!
