---
title: "The Lucky (minor) Number -- Releasing Quassel IRC v0.7.1"
date: 2010-09-23
author: "Sputnick"
tags:
  - packagers
  - release
---

It's that time of the year when we're releasing a new Quassel, and this time **we strongly recommend updating your core or monolithic client** at least, as in older versions there was an issue with CTCP handling that might allow bad and ugly people to make your core unresponsive. This issue is also the reason for the 0.7.0 release being officially skipped. People still on 0.6.x and not wanting to update to a new feature release should upgrade to [version 0.6.3](https://github.com/quassel/quassel/archive/0.6.3.tar.gz) in which this issue is fixed as well.

Now read on for a short list of the major new features [the 0.7 flavour](https://github.com/quassel/quassel/archive/0.7.1.tar.gz) gives you, besides a ton of bugfixes and translation improvements!

- Improved Desktop Environment integration: We now properly support DBusMenu (which gives you a proper tray menu in both GNOME and KDE), improved Ayatana support, and fixed some issues with StatusNotifier
- Editable shortcuts for all platforms, not only KDE
- Shortcuts for navigation between chats (Alt+Left/Right/Up/Down) -- though there are still some known bugs there
- Emacs-style keybindings for the input line
- Marker line can now be set manually (Ctrl+R), and one can jump directly to the marker line (Ctrl+K)
- Blowfish encryption (via /setkey and /delkey), also known as mircryption, FiSH or RFC 2045
- Fullscreen mode
- New languages: Greek, Galician, Japanese

You can grab [the tarball](https://github.com/quassel/quassel/archive/0.7.1.tar.gz) and the usual binary packages on our [download page](/downloads).

Now on to rewriting most of the core on the road to scripting support!\
~ Sputnick
