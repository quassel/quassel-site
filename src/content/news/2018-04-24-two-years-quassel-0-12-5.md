---
title: "Two Years!? - Quassel 0.12.5"
date: 2018-04-24
author: "Sputnick"
tags:
  - security
  - release
---

Hi all,

yes, it's been exactly two years today since 0.12.4 was tagged… Even though development speed has picked up again recently (mostly thanks to some very active new and old contributors, and only to a small degree thanks to myself), and several hundred commits have gone into the main development branch since 0.12 was forked away, we're still some weeks away from a new feature release.

However, [chaign_c](https://twitter.com/chaign_c/) has recently discovered two vulnerabilites in the 0.12.4 core, so [a new maintenance release](https://quassel-irc.org/pub/quassel-0.12.5.tar.bz2) is warranted (and an immediate upgrade of 0.12.4 cores is highly recommended!). Since it has been so long since the last release, we've decided to backport over a hundred commits worth of bugfixes and quality-of-life improvements to make upgrading worth your while. Go grab Quassel 0.12.5 from the [downloads page](/downloads)!

Following our usual policy, we did not change the config file format nor the database schema compared to previous 0.12.x releases, and we avoided string and UI changes. Thus, upgrading should be safe, and going back to a previous 0.12.x release is possible in case anything goes wrong anyway. Please have a look at the [ChangeLog](https://github.com/quassel/quassel/blob/0.12.5/ChangeLog#L16) for a list of major things that went into this release, or check out the [full list of commits](https://github.com/quassel/quassel/compare/0.12.4...0.12.5) since the last release.

I'd like to use this opportunity to thank all contributors who keep Quassel alive and kicking despite my own lack of time, be it by providing pull requests, community support, translations, testing, or just being active in our IRC channels. For this release, I want to particularly express my thanks to [Janne "justJanne" Koschinski](https://github.com/justjanne), [Michael "mamarley" Marley](https://github.com/mamarley) and [Shane "digitalcircuit" Synan](https://github.com/digitalcircuit) for their timely support in handling the afforementioned vulnerabilities so professionally, both providing fixes and very thorough testing! You rock!

Next stop (hopefully): Quassel 0.13. As announced, well, two years ago, this will be our last release still supporting Qt 4 and KDE 4. Afterwards, we'll also bump our build requirements significantly.

Until then, all the best,\
~ Sput
