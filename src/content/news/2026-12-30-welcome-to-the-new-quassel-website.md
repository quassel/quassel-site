---
title: 'A Fresh Coat of Paint - Welcome to the New Quassel Website!'
date: 2026-12-30
author: 'Sputnick'
tags:
  - announcement
---

Hi all,

it's been quite a while since the last news post here (very much sorry for that, life got in the
(good) way...), and before you get your hopes up for a brand-new Quassel release today: not quite
yet (but we just, finally, merged the Qt 6 port into master!). But there is something else that has
been long overdue for a replacement. If you're reading this on the new site, you've probably already
noticed that `quassel-irc.org` has finally received a fresh coat of paint!

For almost two decades, our website ran on an ancient installation of Drupal. While it served us
faithfully back in the day, keeping an old CMS alive (and watching it crawl along whenever bots
decided to hammer it) stopped making sense a long time ago. After all, we don't need user accounts,
comments, or a database-backed CMS just to publish release announcements and download links.

So we finally pulled the trigger and replaced it with a static website generated from Markdown
sources using [Astro](https://astro.build/), hosted on GitHub Pages. Everything lives in the
[quassel-site repository](https://github.com/quassel/quassel-site), which also means that fixing
typos, updating pages, or adding content is now as simple as opening a pull request.

A few highlights of what changed:

- **Modern, mobile-friendly design:** Clean layout with both light and dark modes, built around the
  updated Breeze branding that Quassel has been shipping for years now (the old Drupal site was
  still rocking the classic theme from the 2000s).
- **All history preserved:** Every news post going all the way back to 2008 has been migrated over,
  along with RSS feeds, tag/year archives, and built-in client-side search (hit `/` or click
  **Search** in the header) — all without external trackers, analytics, or third-party fonts.
- **Revamped [Downloads](/downloads/) and [Features](/features/) pages:** Current releases pull
  straight from [GitHub Releases](https://github.com/quassel/quassel/releases) with SHA-256
  checksums and code signing info (only future releases will be signed), while older tarballs remain
  reachable via our historic archive at [pub.quassel-irc.org](https://pub.quassel-irc.org/). And
  yes, after roughly 18 years, the Features page no longer just says _"Not done yet."_ ;-)
- **Same bug tracker and wiki:** Our [Redmine issue tracker](https://bugs.quassel-irc.org) and
  [Wiki](https://bugs.quassel-irc.org/projects/quassel-irc/wiki) are unaffected and stay linked
  right where you expect them -- for now; I believe the wiki content could be ported over to this
  repository as well...

One area that could still use some love is the [Screenshots](/screenshots/) page — right now it
still proudly showcases classics from the KDE 4 and Windows Vista/7 era. If you have nice, clean
screenshots of modern Quassel on Linux, Windows, or macOS (light or dark theme), pull requests to
`quassel-site` are very welcome!

If you run into any broken links, rendering glitches, or missing pieces from the old site, please
let us know in `#quassel` on [Libera Chat](https://web.libera.chat/?channels=#quassel) or open a PR
on [GitHub](https://github.com/quassel/quassel-site).

Next stop: Preparing for the next release, that will ship the long overdue Qt 6 port and a lot of
smaller fixes!

Oh, and looking at the date: We wish you a very happy New Year, and see you in 2027!

Cheers,\
~ Sput
