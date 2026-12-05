![YEP/Galv compatibility patch](https://github.com/SpaceFoon/FugsYEP-GalvSpriteOffsetFix/assets/25079369/f695fa07-0391-41ee-96b9-e2ddd23c1257)

# Fugs YEP/Galv Sprite Offset Fix

A compatibility patch for RPG Maker MV 1.6.3 that fixes the `SpriteOffsetX` conflict between Yanfly's Event Sprite Offset plugin and Galv's Camera Control.

| | |
|---|---|
| **Version** | 1.1.0 |
| **Engine** | RPG Maker MV 1.6.3 |
| **Plugin file** | `FugsYEP-GALV-SpriteOffsetFix.js` |
| **Requires** | Yanfly Event Sprite Offset and Galv Camera Control |
| **License** | MIT ([LICENSE](LICENSE)) |

## Download

- [GitHub Releases](https://github.com/SpaceFoon/FugsYEP-GalvSpriteOffsetFix/releases) — versioned install ZIPs will appear here.
- [Plugin source](https://github.com/SpaceFoon/FugsYEP-GalvSpriteOffsetFix/blob/main/FugsYEP-GALV-SpriteOffsetFix.js)
- [Repository](https://github.com/SpaceFoon/FugsYEP-GalvSpriteOffsetFix)

## Install

1. Install and enable Yanfly's Event Sprite Offset and Galv's Camera Control.
2. Copy `FugsYEP-GALV-SpriteOffsetFix.js` into your game's `js/plugins/` folder.
3. Enable the patch in Plugin Manager, below both prerequisite plugins (it must load after Event Sprite Offset).
4. Test a map with camera movement and event sprite offsets.

The patch has no parameters or plugin commands.

## Support development

This plugin is open source. If it saves you time, you can support ongoing work through [GitHub Sponsors](https://github.com/sponsors/SpaceFoon).

One-time and monthly support also works through [Ko-fi](https://ko-fi.com/spacefoon).

Monthly members can also join on [Patreon](https://www.patreon.com/SpaceFoon) to vote on upcoming plugin work and get early builds, depending on tier.

## License and credit

MIT for SpaceFoon's own work in this patch only: see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md). Yanfly's and Galv's plugins are not included and are not MIT licensed; follow [Yanfly's terms](http://www.yanfly.moe/wiki/Category:Yanfly_Engine_Plugins#Terms_of_Use) and [Galv's terms](https://galvs-scripts.com/terms-of-use/), and credit both. Credit Fugahagen for this patch if you wish.
