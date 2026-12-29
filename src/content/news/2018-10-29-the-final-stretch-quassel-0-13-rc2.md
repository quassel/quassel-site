---
title: "The Final Stretch - Quassel 0.13-rc2"
date: 2018-10-29
author: "Sputnick"
tags:
  - prerelease
---

Hi all,

the first release candidate for the impending 0.13 release uncovered some issues, the fixing of which required some more complex changes than we would have liked. Thus, we decided to roll a second release candidate.

Most significant changes compared to rc1:

- Rework the init and shutdown sequence as well as signal handling to properly clean up everything on shutdown
- Rework the handling of regular expressions e.g. for ignore and highlight rules for more flexibility and better performance. This may break legacy ignore rules; see the [migration guide](https://bugs.quassel-irc.org/projects/quassel-irc/wiki/Pattern_matching#Migrating-to-Quassel-013) for more information

Please see the [updated ChangeLog](https://github.com/quassel/quassel/blob/0.13-rc2/ChangeLog) for more. Of course, the information and caveats mentioned in the [release announcement for 0.13-rc1](/2018/07/a-candidate-long-in-the-making-quassel-0-13-rc1/) still apply.

Please head on over to the [downloads page](/downloads) to grab the packages, or just click here:
- [Source tarball](https://pub.quassel-irc.org/quassel-0.13-rc2.tar.bz2)
- OSX [core](https://pub.quassel-irc.org/QuasselCore_MacOSX-x86_64_0.13-rc2.dmg), [standalone client](https://pub.quassel-irc.org/QuasselClient_MacOSX-x86_64_0.13-rc2.dmg), [monolithic client](https://pub.quassel-irc.org/QuasselCore_MacOSX-x86_64_0.13-rc2.dmg)
- Windows installer ([32 bit](https://pub.quassel-irc.org/quassel-x86-setup-0.13-rc2.exe), [64 bit](https://pub.quassel-irc.org/quassel-x64-setup-0.13-rc2.exe)) containing core, client and the standalone client

We expect to do a final 0.13.0 release in just a few days, pending discovery of serious issues that would warrant another delay.

Cheers,\
~ Sput
