---
category: [FAQ]
order: 8
comment: false
description: Keep accounts and databases
---

# Keep accounts and databases

Check Dakang233 Root CA and the publisher SnapHutaoExtended before installing. Close every older copy of Snap Hutao, including tray processes, before starting version 2.1.7.0 or later.

With one `Userdata.db`, the app backs it up and opens it. With several, choose by edition, path, size and modification time. Cancel to exit. For a location outside the list, select its folder in the setup wizard or Settings.

The app checks known locations for the original Snap Hutao, Remastered, Snap.Furina and Extended. The most recently selected database is marked as last used. To switch, select the folder containing `Userdata.db` in Settings and restart. The previous database remains intact. `Snap.Hutao.Extended.active` records the selected location.

Compatible databases open directly. Only older schemas that need upgrading go through a trial on a copy and a transactional upgrade. Accounts, game accounts, notes, wish records and settings stay intact. A service may still require you to verify your identity again.

New databases use `Documents\Hutao`. Existing persistent files stay in place. Files from `Packages` are copied in full. If the name is taken, the app creates a separate folder under `Snap.Hutao.Extended.Libraries`. Keep original backups and their journal files together in `Documents\Hutao\Snap.Hutao.Extended.Backups`. They contain personal information. Never post them publicly.

A copy imported by 2.1.6.0 or earlier may lack accounts. Choose the original that still holds the complete records. Databases are kept separate. If both contain newer records, keep both and avoid manual replacement. Startup stops if a database is damaged, busy or unsupported. Check the original path and permissions, close other clients and retry.

Connect removable drives first. If the previously selected file is offline, the app will not switch to another database automatically.

If you find only journal files or old backups, keep the originals and check the drive and path of the database. During an upgrade, the app archives retired inventory tables and some older fields in tables prefixed with `__Extended_` in the same transaction. Keep databases, journals and backups private.

[Quick start](/en/quick-start) · [Uninstall Snap Hutao Extended](/en/advanced/uninstall)
