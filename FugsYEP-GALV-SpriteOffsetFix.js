//=============================================================================
// Patch for Sprite Offset Compatibility
//=============================================================================

/*:
 * @target MV 1.63
 * @plugindesc v1.1.0 Patch for compatibility between Galv's Cam Control and Yanfly's Event Sprite Offset plugins.
 * @version 1.1.0
 * @author Fugahagen
 *
 * @help This plugin patches the compatibility issue between Galv's Cam Control
 * and Yanfly's Event Sprite Offset plugins.
 *
 * Galv's camera borrows screenX for map coordinates that have no sprite
 * offset. This patch gives those targets an offset of zero and then runs the
 * method that was already there.
 *
 * Load order: put this plugin BELOW YEP_EventSpriteOffset.
 *
 * ============================================================================
 *  Plugin Parameters
 * ============================================================================
 *
 * None
 *
 * ============================================================================
 *  Plugin Commands
 * ============================================================================
 *
 * None
 *
 * ============================================================================
 * Terms of Use
 * ============================================================================
 *
 * The MIT license covers only SpaceFoon's own work in this patch. Yanfly's
 * and Galv's plugins are required, are not included, and stay under their own
 * terms. Follow those terms in your game.
 *
 * ============================================================================
 * License: The MIT License
 * ============================================================================
 *
 * Copyright (c) 2026 SpaceFoon
 * See the LICENSE and NOTICE.md files.
 * https://opensource.org/license/mit
 *
 * ============================================================================
 * Credits
 * ============================================================================
 *
 * Yanfly / Yanfly Engine - Event Sprite Offset (credit required by Yanfly)
 * http://www.yanfly.moe/wiki/Category:Yanfly_Engine_Plugins#Terms_of_Use
 * Galv - Cam Control (credit required by Galv)
 * https://galvs-scripts.com/terms-of-use/
 * Credit "Fugahagen" for this patch in your game if you feel like it.
 *
 * ============================================================================
 * Version History
 * ============================================================================
 *
 * 1.1.0 - [2026-11-30]: Rewritten as a wrapper; contains no other plugin's code.
 * 1.0.0 - [2024-03-30]: Initial release
 *
 * ============================================================================
 */

//=============================================================================
// Patch for Sprite Offset Compatibility
//=============================================================================
(function () {
  const previousScreenX = Game_CharacterBase.prototype.screenX;

  function noOffset() {
    return 0;
  }

  Game_CharacterBase.prototype.screenX = function () {
    if (typeof this.spriteOffsetX === "function") {
      return previousScreenX.apply(this, arguments);
    }
    // Read everything from the real target, adding only the missing method.
    const target = Object.create(this);
    target.spriteOffsetX = noOffset;
    return previousScreenX.apply(target, arguments);
  };
})();
