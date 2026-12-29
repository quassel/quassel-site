---
title: "Good News Everyone: Presenting Quassel 0.5.0!"
date: 2009-10-20
author: "Sputnick"
tags:
  - release
---

It's been a while that we have announced a new release. Somehow, 0.4.2 and 0.4.3 never made it to the frontpage… Anyway, we haven't been lazy and quietly worked on bringing you a brand new feature release: [quassel-0.5.0](https://pub.quassel-irc.org/quassel-0.5.0.tar.bz2)!

You can find most features we have added in the [FeatureLog](https://pub.quassel-irc.org/ChangeLog), and if you are *really* interested, you can also browse the [Git history](http://git.quassel-irc.org/?p=quassel.git;a=shortlog;h=refs/heads/0.5). A list of the most important things has been added below for your convenience. First though I want to get a few important notes out:

**Client/Core protocol, database schema and config file update:** As mentioned before, a 0.5 Quassel Core will not work with a 0.4 client and vice versa. You will have to update both components. First time you run a 0.5 core or client, the config files and database will automatically be updated to the new format. Downgrades are not supported, so do make a backup if you intend to go back to 0.4 afterwards!

**A note for distro packagers:** We will maintain a [0.5 branch](http://git.quassel-irc.org/?p=quassel.git;a=shortlog;h=refs/heads/0.5) in our repository that will receive important bugfixes, but no new features. We will probably also do periodic 0.5.x releases from this branch, while new and shiny stuff is being added to the master branch. If you maintain Quassel on a distro that suffers from version or feature freezes, you should make sure to track the 0.5 branch instead.

Read on for a short list of the most important features, then head over to the [downloads page](/downloads) to grab it while it's still sizzling!

- **PostgreSQL Support**. In addition to SQLite, the core now also supports using a postgres database for storage. This is recommended in particular if you run Quassel core with several users, as SQLite tends to get slow then. Run `quasselcore --help` for information about how to switch (your data will be automatically migrated to the new backend if you select it).
- **/exec Support.** This allows for running external scripts or programs and piping their output into IRC. For Linux, we provide a sysinfo script (`/exec inxi`) and a now-playing script for MPRIS-compliant media players such as amarok (`/exec mpris amarok`).
- **Ignore List.** Yes, finally you can get rid of all the trolls (no, I don't mean you, Nokia Trolls! ;-)… either dynamically (so you can retroactively show them again) or permanently (in which case they won't get into your database at all).
- **Multiline Input.** A long requested feature that allows you to have multiple lines in your input field and edit them before sending them off all at once. Press Shift+Enter to start a new line, or paste something with more than one line into the input field.
- **Smart Nick Completion.** Quassel will now prefer users that have last talked in a channel, instead of going through the nicknames alphabetically. This should greatly reduce "mis-tabbings" ;-)
- **Full Stylesheet-Based Styling.** We have extended support for Qt stylesheets (QSS) to allow extensive styling of the chat window. As an example (and for getting back the nice and colorful appearance we had in prior versions of Quassel), you can select the m4yer.qss stylesheet that should be installed in your data dir. We will work on improving this feature in future versions, and also document how it works soon.
- **Usability Improvements.** Most notably, we have renamed all occurences of "Buffer" to "Chat", so instead of Buffer Views, we now have Chat Lists. This has been done because users not familiar with curses-based IRC clients (or Emacs) were getting confused with the term "Buffer". In addition, we have redesigned and reorganized more configuration dialogs, and removed the dreaded color settingspage.
- **Performance Improvements.** Ever had trouble with Quassel Core taking minutes for starting up or shutting down? Ever noticed that joining or leaving a large channel could stall both client and core for ages? This has been fixed thanks to an improved client/core synchronization protocol.

For a more complete list of new stuff, please have a look at the afforementioned resources, or just try it out yourself!

~ Sputnick out.
