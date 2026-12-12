namespace SpriteKind {
    export const yufytfty = SpriteKind.create()
    export const boss = SpriteKind.create()
    export const sarfg = SpriteKind.create()
    export const roidemon = SpriteKind.create()
    export const potion = SpriteKind.create()
    export const potionfreeeze = SpriteKind.create()
    export const npc = SpriteKind.create()
    export const menu = SpriteKind.create()
    export const semi_boss = SpriteKind.create()
    export const coffre = SpriteKind.create()
    export const diable = SpriteKind.create()
    export const caillou = SpriteKind.create()
    export const piégge = SpriteKind.create()
    export const img = SpriteKind.create()
    export const donjonboss = SpriteKind.create()
    export const bdfff = SpriteKind.create()
    export const esprit_marais = SpriteKind.create()
    export const garde = SpriteKind.create()
    export const competence_spe = SpriteKind.create()
    export const avertissement = SpriteKind.create()
    export const potion3 = SpriteKind.create()
}
// Ajouter une map avec des ennemi lent qui te suivent et qui sont immortel
controller.B.onEvent(ControllerButtonEvent.Released, function () {
    if (util_invoc == 1) {
        if (classe == 2) {
            garde2 = sprites.create(img`
                . . . . . . f f f f . . . . . . 
                . . . . f f f 2 2 f f f . . . . 
                . . . f f f 2 2 2 2 f f f . . . 
                . . f f f e e e e e e f f f . . 
                . . f f e 2 2 2 2 2 2 e e f . . 
                . . f e 2 f f f f f f 2 e f . . 
                . . f f f f e e e e f f f f . . 
                . f f e f b f 4 4 f b f e f f . 
                . f e e 4 1 f d d f 1 4 e e f . 
                . . f f f f d d d d d e e f . . 
                . f d d d d f 4 4 4 e e f . . . 
                . f b b b b f 2 2 2 2 f 4 e . . 
                . f b b b b f 2 2 2 2 f d 4 . . 
                . . f c c f 4 5 5 4 4 f 4 4 . . 
                . . . f f f f f f f f . . . . . 
                . . . . . f f . . f f . . . . . 
                `, SpriteKind.garde)
            animation.runImageAnimation(
            garde2,
            [img`
                ....................
                ....5555555.........
                ..55...5...55.......
                .55....5....55......
                .5.5...5...5.5......
                5...5..5..5...5.....
                5....5.5.5....5.....
                5.....555.....5.....
                555555555555555.....
                5.....555.....5.....
                5....5.5.5....5.....
                5...5..5..5...5.....
                .5.5...5...5.5......
                .55....5....55......
                ..55...5...55.......
                ....5555555.........
                ....................
                ....................
                ....................
                ....................
                `,img`
                ....................
                .......ffffff.......
                .....ffff22ffff.....
                ...ffff222222ffff...
                ...ffff222222ffff...
                ..ffffeeeeeeeeffff..
                ..feee22222222efff..
                .ffee2ffffffff2eeff.
                .ffee2ffffffff2eeff.
                .ffffffeeeeeeffffff.
                ..feefbff44ffbfeef..
                ..fee41ffddff14eef..
                ..fee41ffddff14eef..
                ..effffffdddd4eff...
                ..fddddddf2222feef..
                ..fbbbbbbf2222f44e..
                ..fbbbbbbf2222f44e..
                ..fbbbbbbf5444f.....
                ...ffccffffffff.....
                .....ff....ffff.....
                `],
            500,
            false
            )
            if (direction == "haut") {
                spriteutils.placeAngleFrom(
                garde2,
                180,
                10,
                mySprite
                )
            } else if (direction == "bas") {
                spriteutils.placeAngleFrom(
                garde2,
                90,
                10,
                mySprite
                )
            } else if (direction == "gauche") {
                spriteutils.placeAngleFrom(
                garde2,
                -270,
                10,
                mySprite
                )
            } else if (direction == "droite") {
                spriteutils.placeAngleFrom(
                garde2,
                0,
                10,
                mySprite
                )
            }
            info.startCountdown(10)
            util_invoc = 0
        }
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.potion3, function (sprite22, otherSprite22) {
    potion_inv_2 += 1
    otherSprite22.setFlag(SpriteFlag.RelativeToCamera, true)
    otherSprite22.left = 70
    otherSprite22.bottom = 120
    game.showLongText("vous avez trouvé une potion de passe muraille", DialogLayout.Bottom)
    game.showLongText("appuyez sur a pour l'utiliser", DialogLayout.Bottom)
})
sprites.onOverlap(SpriteKind.roidemon, SpriteKind.Player, function (sprite, otherSprite) {
    info.changeLifeBy(-100)
    game.setDialogFrame(img`
        f 2 2 2 2 2 f f f 2 2 2 f 2 2 
        f 2 f f f 2 2 f 2 2 f 2 2 2 2 
        f f 2 2 f f 2 2 2 f f f 2 f 2 
        f f f f 2 f f f f f f f f f 2 
        f f f f 2 2 f f f f f f f 2 2 
        f f f 2 2 f f f f f f f 2 2 f 
        f f 2 2 f f f f f f 2 2 2 f f 
        f f 2 f f f f f f f 2 f f f f 
        2 2 f f f f f f f f 2 f f f f 
        f 2 f f f f f f f f 2 f f f f 
        f 2 2 f f f f f f f 2 2 2 f f 
        f f 2 2 2 2 2 f f f f f 2 2 2 
        f f f 2 f f 2 2 f f f 2 2 2 2 
        f f 2 f f f 2 2 f f 2 2 2 2 f 
        f 2 f f f f f f 2 2 2 f f f f 
        `)
    game.setDialogTextColor(1)
    game.showLongText("pathétique", DialogLayout.Bottom)
})
sprites.onOverlap(SpriteKind.sarfg, SpriteKind.sarfg, function (sprite5, otherSprite3) {
    sprite5.follow(mySprite, 0)
    pause(200)
    sprite5.follow(mySprite, 80)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.boss, function (sprite162, otherSprite132) {
    sprite162.follow(mySprite, 0)
    pause(200)
    sprite162.follow(mySprite, 50)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.piégge, function (sprite142, otherSprite15) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite15)
    scene.cameraShake(5, 200)
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.semi_boss, function (sprite15, otherSprite12) {
    sprite15.follow(mySprite, 0)
    pause(200)
    sprite15.follow(mySprite, 50)
})
sprites.onOverlap(SpriteKind.diable, SpriteKind.Player, function (sprite24, otherSprite23) {
    sprite24.setVelocity(-100, -100)
    info.changeLifeBy(-2)
    vie_démon += -1
    if (vie_démon == 0) {
        sprites.destroy(sprite24)
        info.changeScoreBy(3)
        tiles.setTileAt(tiles.getTileLocation(6, 31), sprites.dungeon.darkGroundCenter)
        tiles.setTileAt(tiles.getTileLocation(7, 31), sprites.dungeon.darkGroundCenter)
        tiles.setTileAt(tiles.getTileLocation(8, 31), sprites.dungeon.darkGroundCenter)
        tiles.setWallAt(tiles.getTileLocation(6, 31), false)
        tiles.setWallAt(tiles.getTileLocation(7, 31), false)
        tiles.setWallAt(tiles.getTileLocation(8, 31), false)
        music.play(music.stringPlayable("C5 - - - - - - - ", 166), music.PlaybackMode.UntilDone)
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.sarfg, function (sprite62, otherSprite42) {
    sprites.destroy(sprite62)
    sprites.destroy(otherSprite42, effects.fire, 300)
    info.changeScoreBy(2)
    music.play(music.stringPlayable("C5 - - - - - - - ", 164), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite92, otherSprite72) {
    info.changeLifeBy(2)
    sprites.destroy(otherSprite72)
    niveau += 1
    niveau_jeux()
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Enemy, function (sprite102, otherSprite83) {
    sprite102.follow(mySprite, 0)
    pause(200)
    sprite102.follow(mySprite, 50)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.bdfff, function (sprite29, otherSprite24) {
    sprites.destroy(sprite29)
    sprites.destroy(otherSprite24)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile6`, function (sprite42, location22) {
    info.changeLifeBy(-0.1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.roidemon, function (sprite12, otherSprite9) {
    if (classe == 1) {
        if (fléche_de_glagla == 0) {
            sprites.destroy(sprite12)
            vie_roi_demon += -1
            vie_roi_demon2.value += -3.333333333333333
            if (vie_roi_demon == 0) {
                mySprite3.follow(mySprite, 0)
                sprites.destroy(otherSprite9, effects.disintegrate, 500)
                info.changeScoreBy(10)
                sprites.destroy(vie_roi_demon2)
                music.play(music.createSoundEffect(WaveShape.Noise, 2212, 1, 147, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
                pause(500)
                game.splash("made by:", "Hadrien & Mateta")
                game.setGameOverEffect(true, effects.confetti)
                game.setGameOverScoringType(game.ScoringType.HighScore)
                game.gameOver(true)
            }
        } else if (fléche_de_glagla == 1) {
            sprites.destroy(sprite12)
            vie_roi_demon += -1
            vie_roi_demon2.value += -3.333333333333333
            if (vie_roi_demon == 0) {
                otherSprite9.follow(mySprite, 0)
                sprites.destroy(otherSprite9, effects.disintegrate, 500)
                sprites.destroy(vie_roi_demon2)
                info.changeScoreBy(10)
                music.play(music.createSoundEffect(WaveShape.Noise, 2212, 1, 147, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
                pause(500)
                game.splash("made by:", "Hadrien & Mateta")
                game.setGameOverEffect(true, effects.confetti)
                game.setGameOverScoringType(game.ScoringType.HighScore)
                game.gameOver(true)
            }
            mySprite3.follow(mySprite, 25)
            animation.runImageAnimation(
            mySprite3,
            [img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222.........9.......9........
                .......9......22.22ffff22222ffff22.22.......................
                ..............22222292222222222222222.......................
                ...............f2222222222222222222f........................
                ................f222222fffff222222f.........................
                .................22222f22222f22222..........................
                ..................222f22fff22f222...........................
                .....9.............2222222222222.9..............9...........
                ....................22222222222.............................
                .....................2222222222..............9..............
                ....................bf22222222fff...........................
                ..................bffffffffffffffff.........................
                ................fbfffffffffffffffffff.......................
                .......9.......bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............ffffff9bfffffffffff9fff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff........9...........
                .............bfffffffffbffffffffffffffff............99......
                ............22fffffffffbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bffffff9fffffffffffffff222...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222..................
                .9........222222fffffffffffffff9fffff222222.................
                ..........222222.fffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.222222.................
                .........2222222.bffffffffffffffffff.2222292................
                .........222222..fffffffffffffffffff..222222...............9
                .........222222..fffffffffffffffffff..222222................
                ........2222222..fffffffffff9fffffff..2222222...............
                ........9222222..ff9ffffffffffffffff..2222222...............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                ......22222222...bffffffffffffffffff...22222222.............
                ......2222222....ffffffff...ffffffff.fff2222222ffbb.b.......
                ......2222222....ffffffff...ffffffff.fff2222222ff..b.b......
                .......22222.....fffffff.....fffffff.ffff22222fffbb.b.b.....
                ........222......bffffff.....bffffff......222........bbb....
                .................bffffff.....bffffff..................b.b...
                .................b2222ff.....bb2222f................b.b.b.b.
                .................2222222.....2222222.................b.b.b..
                .................2222222.....2222222...............b..bbb..b
                .9...............2222222.....2222222222222222.......bbbbbbb.
                .................2222222.....222229222222222222....b..bbb..b
                .................2292222.....2222222222222222222.....b.b.b..
                .................2222222.....2222222222222222222....b..b..b.
                .................2222222.....22222222222222222222.....b.b...
                ........2222222222222222.....22222222222222222222...........
                .......22222222222222222....................................
                ......222222222222222222....................................
                ......222222292222222222....................................
                .....2222222222222222222....................................
                .....2222222222222222222....................................
                `,img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222..........................
                ..............22.22ffff22222ffff22.22.......................
                ..............22222222222222222222222.......................
                ...............f2222222222222222222f.............9..........
                ................f222222fffff222222f.........................
                .....9...........22222f22222f22222..........................
                ..................222f22fff22f222...........................
                ...................2222222222222............................
                ....................22222222222.............................
                .....................2222222222.............................
                ....................bf22222222fff...........................
                ............9.....bffffffffffffffff.........................
                ................fbfffffffffffffffffff..9....................
                ...............bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............fffffffbfffffffffff9fff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff..9.................
                ......9......bfffffffffbffffffffffffffff....................
                ............22fffffff9fbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bfffffffffffffffff9ffff292...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222.......9..........
                ..........222222fffffffffffffffffffff222222.................
                ..........222222.fffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.222222.................
                .........2222222.bffffffffffffffffff.2222222................
                .........222292..fffffffffffffffffff..222222................
                .....9...222222..fffffffffffffffffff..222222................
                ........2222222..fffffffffffffffffff..2222222...............
                ........2222222..fffffffffffffffffff..2222222...............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                ......22222222...bffffffffffffffffff...22222922.............
                ......2222222....ffffffff...ffffffff.fff2222222ffbb.b.......
                ......2222222....ffffffff...ffffffff.fff2222222ff..b.b......
                .......22222.....fffffff.....fffffff.ffff22222fffbb.b.b.....
                ........222......bffffff.....bffffff......222........bbb....
                .................bffffff.....bffffff..................b.b...
                .........9.......b2222ff.....bb9222f................b.b.b.b.
                .................2222222.....2222222.................b.b.b..
                .................2222222.....2222222...............b..bbb..b
                ........2222222222222222.....2222222................bbbbbbb.
                .......22222222222222222.....2222222...............b..bbb..b
                ......222222222222222222.....2222222.........9.......b.b.b..
                ......222222222222222222.....2222229................b..b..b.
                .....2222222222222222222.....2222222..................b.b...
                .....2222222222222222222.....2222222222222222...............
                .............................222222222222222222...9.........
                .....9.......................2222222222222222222............
                .............................2222222222222222222............
                .............................22222222222222222222...........
                .............................22222222222222222222...........
                `],
            400,
            false
            )
            pause(500)
            mySprite3.follow(mySprite, 48)
            animation.runImageAnimation(
            mySprite3,
            [img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222..........................
                ..............22.22ffff22222ffff22.22.......................
                ..............22222222222222222222222.......................
                ...............f2222222222222222222f........................
                ................f222222fffff222222f.........................
                .................22222f22222f22222..........................
                ..................222f22fff22f222...........................
                ...................2222222222222............................
                ....................22222222222.............................
                .....................2222222222.............................
                ....................bf22222222fff...........................
                ..................bffffffffffffffff.........................
                ................fbfffffffffffffffffff.......................
                ...............bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............fffffffbfffffffffffffff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff....................
                .............bfffffffffbffffffffffffffff....................
                ............22fffffffffbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bffffffffffffffffffffff222...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222..................
                ..........222222fffffffffffffffffffff222222.................
                ..........222222.fffffffffffffffffff.2222222................
                ..........222222.bffffffffffffffffff.2222222................
                .........2222222.bffffffffffffffffff..222222................
                .........222222..fffffffffffffffffff..2222222...............
                .........222222..fffffffffffffffffff..2222222...............
                ........2222222..fffffffffffffffffff...2222222..............
                ........2222222..fffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...22222222.............
                .......2222222...bffffffffffffffffff.fff2222222ffbb.b.......
                ......22222222...bffffffffffffffffff.fff2222222ff..b.b......
                ......2222222....ffffffff...ffffffff.ffff22222fffbb.b.b.....
                ......2222222....ffffffff...ffffffff......222........bbb....
                .......22222.....fffffff.....fffffff..................b.b...
                ........222......bffffff.....bffffff................b.b.b.b.
                .................bffffff.....bffffff.................b.b.b..
                .................b2222ff.....bb2222f...............b..bbb..b
                .................2222222.....2222222................bbbbbbb.
                .................2222222.....2222222...............b..bbb..b
                .................2222222.....2222222222222222........b.b.b..
                .................2222222.....222222222222222222.....b..b..b.
                .................2222222.....2222222222222222222......b.b...
                .................2222222.....2222222222222222222............
                .................2222222.....22222222222222222222...........
                ........2222222222222222.....22222222222222222222...........
                .......22222222222222222....................................
                ......222222222222222222....................................
                ......222222222222222222....................................
                .....2222222222222222222....................................
                .....2222222222222222222....................................
                `,img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222..........................
                ..............22.22ffff22222ffff22.22.......................
                ..............22222222222222222222222.......................
                ...............f2222222222222222222f........................
                ................f222222fffff222222f.........................
                .................22222f22222f22222..........................
                ..................222f22fff22f222...........................
                ...................2222222222222............................
                ....................22222222222.............................
                .....................2222222222.............................
                ....................bf22222222fff...........................
                ..................bffffffffffffffff.........................
                ................fbfffffffffffffffffff.......................
                ...............bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............fffffffbfffffffffffffff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff....................
                .............bfffffffffbffffffffffffffff....................
                ............22fffffffffbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bffffffffffffffffffffff222...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222..................
                ..........222222fffffffffffffffffffff222222.................
                ..........2222222fffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.2222222................
                .........2222222.fffffffffffffffffff..222222................
                .........2222222.fffffffffffffffffff..222222................
                ........2222222..fffffffffffffffffff..2222222...............
                ........2222222..fffffffffffffffffff..2222222...............
                ........2222222..bffffffffffffffffff...2222222..............
                .......22222222..bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...22222222.............
                ........22222....ffffffff...ffffffff.fff2222222ffbb.b.......
                .........222.....ffffffff...ffffffff.fff2222222ff..b.b......
                .................fffffff.....fffffff.ffff22222fffbb.b.b.....
                .................bffffff.....bffffff......222........bbb....
                .................bffffff.....bffffff..................b.b...
                .................b2222ff.....bb2222f................b.b.b.b.
                .................2222222.....2222222.................b.b.b..
                .................2222222.....2222222...............b..bbb..b
                ........2222222222222222.....2222222................bbbbbbb.
                .......22222222222222222.....2222222...............b..bbb..b
                ......222222222222222222.....2222222.................b.b.b..
                ......222222222222222222.....2222222................b..b..b.
                .....2222222222222222222.....2222222..................b.b...
                .....2222222222222222222.....2222222222222222...............
                .............................222222222222222222.............
                .............................2222222222222222222............
                .............................2222222222222222222............
                .............................22222222222222222222...........
                .............................22222222222222222222...........
                `],
            300,
            true
            )
        }
    } else if (classe == 2) {
        if (fléche_de_glagla == 0) {
            sprites.destroy(sprite12)
            vie_roi_demon += -1
            vie_roi_demon2.value += -4
            if (vie_roi_demon == 0) {
                mySprite3.follow(mySprite, 0)
                sprites.destroy(otherSprite9, effects.disintegrate, 500)
                info.changeScoreBy(10)
                sprites.destroy(vie_roi_demon2)
                music.play(music.createSoundEffect(WaveShape.Noise, 2212, 1, 147, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
                pause(500)
                game.splash("made by:", "Hadrien & Mateta")
                game.setGameOverEffect(true, effects.confetti)
                game.setGameOverScoringType(game.ScoringType.HighScore)
                game.gameOver(true)
            }
        } else if (fléche_de_glagla == 1) {
            sprites.destroy(sprite12)
            vie_roi_demon += -1
            vie_roi_demon2.value += -4
            if (vie_roi_demon == 0) {
                otherSprite9.follow(mySprite, 0)
                sprites.destroy(otherSprite9, effects.disintegrate, 500)
                sprites.destroy(vie_roi_demon2)
                info.changeScoreBy(10)
                music.play(music.createSoundEffect(WaveShape.Noise, 2212, 1, 147, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
                pause(500)
                game.splash("made by:", "Hadrien & Mateta")
                game.setGameOverEffect(true, effects.confetti)
                game.setGameOverScoringType(game.ScoringType.HighScore)
                game.gameOver(true)
            }
            mySprite3.follow(mySprite, 25)
            animation.runImageAnimation(
            mySprite3,
            [img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222.........9.......9........
                .......9......22.22ffff22222ffff22.22.......................
                ..............22222292222222222222222.......................
                ...............f2222222222222222222f........................
                ................f222222fffff222222f.........................
                .................22222f22222f22222..........................
                ..................222f22fff22f222...........................
                .....9.............2222222222222.9..............9...........
                ....................22222222222.............................
                .....................2222222222..............9..............
                ....................bf22222222fff...........................
                ..................bffffffffffffffff.........................
                ................fbfffffffffffffffffff.......................
                .......9.......bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............ffffff9bfffffffffff9fff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff........9...........
                .............bfffffffffbffffffffffffffff............99......
                ............22fffffffffbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bffffff9fffffffffffffff222...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222..................
                .9........222222fffffffffffffff9fffff222222.................
                ..........222222.fffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.222222.................
                .........2222222.bffffffffffffffffff.2222292................
                .........222222..fffffffffffffffffff..222222...............9
                .........222222..fffffffffffffffffff..222222................
                ........2222222..fffffffffff9fffffff..2222222...............
                ........9222222..ff9ffffffffffffffff..2222222...............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                ......22222222...bffffffffffffffffff...22222222.............
                ......2222222....ffffffff...ffffffff.fff2222222ffbb.b.......
                ......2222222....ffffffff...ffffffff.fff2222222ff..b.b......
                .......22222.....fffffff.....fffffff.ffff22222fffbb.b.b.....
                ........222......bffffff.....bffffff......222........bbb....
                .................bffffff.....bffffff..................b.b...
                .................b2222ff.....bb2222f................b.b.b.b.
                .................2222222.....2222222.................b.b.b..
                .................2222222.....2222222...............b..bbb..b
                .9...............2222222.....2222222222222222.......bbbbbbb.
                .................2222222.....222229222222222222....b..bbb..b
                .................2292222.....2222222222222222222.....b.b.b..
                .................2222222.....2222222222222222222....b..b..b.
                .................2222222.....22222222222222222222.....b.b...
                ........2222222222222222.....22222222222222222222...........
                .......22222222222222222....................................
                ......222222222222222222....................................
                ......222222292222222222....................................
                .....2222222222222222222....................................
                .....2222222222222222222....................................
                `,img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222..........................
                ..............22.22ffff22222ffff22.22.......................
                ..............22222222222222222222222.......................
                ...............f2222222222222222222f.............9..........
                ................f222222fffff222222f.........................
                .....9...........22222f22222f22222..........................
                ..................222f22fff22f222...........................
                ...................2222222222222............................
                ....................22222222222.............................
                .....................2222222222.............................
                ....................bf22222222fff...........................
                ............9.....bffffffffffffffff.........................
                ................fbfffffffffffffffffff..9....................
                ...............bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............fffffffbfffffffffff9fff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff..9.................
                ......9......bfffffffffbffffffffffffffff....................
                ............22fffffff9fbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bfffffffffffffffff9ffff292...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222.......9..........
                ..........222222fffffffffffffffffffff222222.................
                ..........222222.fffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.222222.................
                .........2222222.bffffffffffffffffff.2222222................
                .........222292..fffffffffffffffffff..222222................
                .....9...222222..fffffffffffffffffff..222222................
                ........2222222..fffffffffffffffffff..2222222...............
                ........2222222..fffffffffffffffffff..2222222...............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                ......22222222...bffffffffffffffffff...22222922.............
                ......2222222....ffffffff...ffffffff.fff2222222ffbb.b.......
                ......2222222....ffffffff...ffffffff.fff2222222ff..b.b......
                .......22222.....fffffff.....fffffff.ffff22222fffbb.b.b.....
                ........222......bffffff.....bffffff......222........bbb....
                .................bffffff.....bffffff..................b.b...
                .........9.......b2222ff.....bb9222f................b.b.b.b.
                .................2222222.....2222222.................b.b.b..
                .................2222222.....2222222...............b..bbb..b
                ........2222222222222222.....2222222................bbbbbbb.
                .......22222222222222222.....2222222...............b..bbb..b
                ......222222222222222222.....2222222.........9.......b.b.b..
                ......222222222222222222.....2222229................b..b..b.
                .....2222222222222222222.....2222222..................b.b...
                .....2222222222222222222.....2222222222222222...............
                .............................222222222222222222...9.........
                .....9.......................2222222222222222222............
                .............................2222222222222222222............
                .............................22222222222222222222...........
                .............................22222222222222222222...........
                `],
            400,
            false
            )
            pause(500)
            mySprite3.follow(mySprite, 48)
            animation.runImageAnimation(
            mySprite3,
            [img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222..........................
                ..............22.22ffff22222ffff22.22.......................
                ..............22222222222222222222222.......................
                ...............f2222222222222222222f........................
                ................f222222fffff222222f.........................
                .................22222f22222f22222..........................
                ..................222f22fff22f222...........................
                ...................2222222222222............................
                ....................22222222222.............................
                .....................2222222222.............................
                ....................bf22222222fff...........................
                ..................bffffffffffffffff.........................
                ................fbfffffffffffffffffff.......................
                ...............bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............fffffffbfffffffffffffff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff....................
                .............bfffffffffbffffffffffffffff....................
                ............22fffffffffbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bffffffffffffffffffffff222...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222..................
                ..........222222fffffffffffffffffffff222222.................
                ..........222222.fffffffffffffffffff.2222222................
                ..........222222.bffffffffffffffffff.2222222................
                .........2222222.bffffffffffffffffff..222222................
                .........222222..fffffffffffffffffff..2222222...............
                .........222222..fffffffffffffffffff..2222222...............
                ........2222222..fffffffffffffffffff...2222222..............
                ........2222222..fffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...22222222.............
                .......2222222...bffffffffffffffffff.fff2222222ffbb.b.......
                ......22222222...bffffffffffffffffff.fff2222222ff..b.b......
                ......2222222....ffffffff...ffffffff.ffff22222fffbb.b.b.....
                ......2222222....ffffffff...ffffffff......222........bbb....
                .......22222.....fffffff.....fffffff..................b.b...
                ........222......bffffff.....bffffff................b.b.b.b.
                .................bffffff.....bffffff.................b.b.b..
                .................b2222ff.....bb2222f...............b..bbb..b
                .................2222222.....2222222................bbbbbbb.
                .................2222222.....2222222...............b..bbb..b
                .................2222222.....2222222222222222........b.b.b..
                .................2222222.....222222222222222222.....b..b..b.
                .................2222222.....2222222222222222222......b.b...
                .................2222222.....2222222222222222222............
                .................2222222.....22222222222222222222...........
                ........2222222222222222.....22222222222222222222...........
                .......22222222222222222....................................
                ......222222222222222222....................................
                ......222222222222222222....................................
                .....2222222222222222222....................................
                .....2222222222222222222....................................
                `,img`
                ..............ffff...............ffff.......................
                ...............ffff.............ffff........................
                ...............fffff...........fffff........................
                ................ffff222222222222fff.........................
                .................f222222222222222f..........................
                ..................222222222222222...........................
                ..................2f22222222222f2...........................
                .................222fff2f2f2fff222..........................
                .................222ff1f222f1ff222..........................
                ..............22.22ffff22222ffff22.22.......................
                ..............22222222222222222222222.......................
                ...............f2222222222222222222f........................
                ................f222222fffff222222f.........................
                .................22222f22222f22222..........................
                ..................222f22fff22f222...........................
                ...................2222222222222............................
                ....................22222222222.............................
                .....................2222222222.............................
                ....................bf22222222fff...........................
                ..................bffffffffffffffff.........................
                ................fbfffffffffffffffffff.......................
                ...............bffffffffffffffffffffff......................
                ...............fffffffffffffffffffffff......................
                ...............fffffffbfffffffffffffff......................
                ..............bffffffbfffffffffffffffff.....................
                ..............fffffffbfffffffffffffffff.....................
                .............bfffffffbffffffffffffffffff....................
                .............bfffffffbfbffffffffffffffff....................
                .............bfffffffffbffffffffffffffff....................
                ............22fffffffffbfffffffffffffff22...................
                ............222bffffffffffffffffffffff222...................
                ............222bffffffffffffffffffffff222...................
                ...........22222fffffffffffffffffffff22222..................
                ...........22222bffffffffffffffffffff22222..................
                ..........222222fffffffffffffffffffff222222.................
                ..........2222222fffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.222222.................
                ..........222222.bffffffffffffffffff.2222222................
                .........2222222.fffffffffffffffffff..222222................
                .........2222222.fffffffffffffffffff..222222................
                ........2222222..fffffffffffffffffff..2222222...............
                ........2222222..fffffffffffffffffff..2222222...............
                ........2222222..bffffffffffffffffff...2222222..............
                .......22222222..bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...2222222..............
                .......2222222...bffffffffffffffffff...22222222.............
                ........22222....ffffffff...ffffffff.fff2222222ffbb.b.......
                .........222.....ffffffff...ffffffff.fff2222222ff..b.b......
                .................fffffff.....fffffff.ffff22222fffbb.b.b.....
                .................bffffff.....bffffff......222........bbb....
                .................bffffff.....bffffff..................b.b...
                .................b2222ff.....bb2222f................b.b.b.b.
                .................2222222.....2222222.................b.b.b..
                .................2222222.....2222222...............b..bbb..b
                ........2222222222222222.....2222222................bbbbbbb.
                .......22222222222222222.....2222222...............b..bbb..b
                ......222222222222222222.....2222222.................b.b.b..
                ......222222222222222222.....2222222................b..b..b.
                .....2222222222222222222.....2222222..................b.b...
                .....2222222222222222222.....2222222222222222...............
                .............................222222222222222222.............
                .............................2222222222222222222............
                .............................2222222222222222222............
                .............................22222222222222222222...........
                .............................22222222222222222222...........
                `],
            300,
            true
            )
        }
    }
})
sprites.onOverlap(SpriteKind.esprit_marais, SpriteKind.Player, function (sprite19, otherSprite18) {
    info.changeLifeBy(-1)
    sprites.destroy(sprite19)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`baseTransparency16`, function (sprite3, location2) {
    if (levier == 1) {
        game.showLongText("vous entendez un bruit au loin", DialogLayout.Bottom)
        tiles.setWallAt(tiles.getTileLocation(35, 27), false)
        tiles.setWallAt(tiles.getTileLocation(35, 28), false)
        tiles.setTileAt(tiles.getTileLocation(35, 27), sprites.dungeon.darkGroundCenter)
        tiles.setTileAt(tiles.getTileLocation(35, 28), sprites.dungeon.darkGroundCenter)
        mySprite.setVelocity(70, 70)
        pause(100)
        levier = 0
    }
})
sprites.onOverlap(SpriteKind.boss, SpriteKind.Player, function (sprite52, otherSprite32) {
    info.changeLifeBy(-2)
    scene.cameraShake(20, 1000)
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.UntilDone)
    sprites.destroy(sprite52)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite32, location3) {
    info.changeLifeBy(2)
    niveau += 1
    niveau_jeux()
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite2, location) {
    niveau += 1
    info.changeLifeBy(2)
    niveau_jeux()
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    if (niveau >= 1) {
        mySprite.setImage(img`
            . . . . . . f f f f . . . . . . 
            . . . . f f f 2 2 f f f . . . . 
            . . . f f f 2 2 2 2 f f f . . . 
            . . f f f e e e e e e f f f . . 
            . . f f e 2 2 2 2 2 2 e e f . . 
            . . f e 2 f f f f f f 2 e f . . 
            . . f f f f e e e e f f f f . . 
            . f f e f b f 4 4 f b f e f f . 
            . f e e 4 1 f d d f 1 4 e e f . 
            . . f e e d d d d d d e e f . . 
            . . . f e e 4 4 4 4 e e f . . . 
            . . e 4 f 2 2 2 2 2 2 f 4 e . . 
            . . 4 d f 2 2 2 2 2 2 f d 4 . . 
            . . 4 4 f 4 4 5 5 4 4 f 4 4 . . 
            . . . . . f f f f f f . . . . . 
            . . . . . f f . . f f . . . . . 
            `)
        direction = "bas"
        animation.runImageAnimation(
        mySprite,
        [img`
            . . . . . . f f f f . . . . . . 
            . . . . f f f 2 2 f f f . . . . 
            . . . f f f 2 2 2 2 f f f . . . 
            . . f f f e e e e e e f f f . . 
            . . f f e 2 2 2 2 2 2 e e f . . 
            . . f e 2 f f f f f f 2 e f . . 
            . . f f f f e e e e f f f f . . 
            . f f e f b f 4 4 f b f e f f . 
            . f e e 4 1 f d d f 1 4 e e f . 
            . . f f f f d d d d d e e f . . 
            . f d d d d f 4 4 4 e e f . . . 
            . f b b b b f 2 2 2 2 f 4 e . . 
            . f b b b b f 2 2 2 2 f d 4 . . 
            . . f c c f 4 5 5 4 4 f 4 4 . . 
            . . . f f f f f f f f . . . . . 
            . . . . . f f . . f f . . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . . f f f f . . . . . . 
            . . . . f f f 2 2 f f f . . . . 
            . . . f f f 2 2 2 2 f f f . . . 
            . . f f f e e e e e e f f f . . 
            . . f f e 2 2 2 2 2 2 e e f . . 
            . f f e 2 f f f f f f 2 e f f . 
            . f f f f f e e e e f f f f f . 
            . . f e f b f 4 4 f b f e f . . 
            . f f e 4 1 f d d f 1 4 e f . . 
            f d f f e 4 d d d d 4 e f e . . 
            f b f e f 2 2 2 2 e d d 4 e . . 
            f b f 4 f 2 2 2 2 e d d e . . . 
            f c f . f 4 4 5 5 f e e . . . . 
            . f f . f f f f f f f . . . . . 
            . . . . f f f . . . . . . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . . f f f f . . . . . . 
            . . . . f f f 2 2 f f f . . . . 
            . . . f f f 2 2 2 2 f f f . . . 
            . . f f f e e e e e e f f f . . 
            . . f e e 2 2 2 2 2 2 e f f . . 
            . f f e 2 f f f f f f 2 e f f . 
            . f f f f f e e e e f f f f f . 
            . . f e f b f 4 4 f b f e f . . 
            . . f e 4 1 f d d f 1 4 e f . . 
            . . e f f f f d d d 4 e f . . . 
            . . f d d d d f 2 2 2 f e f . . 
            . . f b b b b f 2 2 2 f 4 e . . 
            . . f b b b b f 5 4 4 f . . . . 
            . . . f c c f f f f f f . . . . 
            . . . . f f . . . f f f . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . . f f f f . . . . . . 
            . . . . f f f 2 2 f f f . . . . 
            . . . f f f 2 2 2 2 f f f . . . 
            . . f f f e e e e e e f f f . . 
            . . f e e 2 2 2 2 2 2 e f f . . 
            . f f e 2 f f f f f f 2 e f f . 
            . f f f f f e e e e f f f f f . 
            . . f e f b f 4 4 f b f e f . . 
            . . f e 4 1 f d d f 1 4 e f f . 
            . . e f e 4 d d d d 4 e f f d f 
            . . e 4 d d e 2 2 2 2 f e f b f 
            . . . e d d e 2 2 2 2 f 4 f b f 
            . . . . e e f 5 5 4 4 f . f c f 
            . . . . . f f f f f f f . f f . 
            . . . . . . . . . f f f . . . . 
            `],
        100,
        true
        )
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.donjonboss, function (sprite17, otherSprite16) {
    if (classe == 1) {
        sprites.destroy(sprite17)
        vie_boss_donjon += -1
        vie_gros_orc.value += -20
        if (vie_boss_donjon == 0) {
            sprites.destroy(vie_gros_orc)
            music.play(music.stringPlayable("C5 - - - - - - - ", 125), music.PlaybackMode.UntilDone)
            sprites.destroy(otherSprite16)
        }
    } else if (classe == 2) {
        sprites.destroy(sprite17)
        vie_boss_donjon += -1
        vie_gros_orc.value += -33.33333333
        if (vie_boss_donjon == 0) {
            sprites.destroy(vie_gros_orc)
            music.play(music.stringPlayable("C5 - - - - - - - ", 125), music.PlaybackMode.UntilDone)
            sprites.destroy(otherSprite16)
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile27`, function (sprite25, location5) {
    boss_donjon.follow(mySprite, 90)
})
info.onCountdownEnd(function () {
    util_invoc = 1
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (niveau == 0) {
        util_invoc = 0
        levier = 1
        sprites.destroy(mySprite)
        info.setScore(0)
        info.setLife(7)
        story.showPlayerChoices("être guerrier", "être magicien")
        if (story.checkLastAnswer("être guerrier")) {
            classe = 1
        } else if (story.checkLastAnswer("être magicien")) {
            classe = 2
        }
        mySprite = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . f f e e e e f 2 f . . . . 
            . . f f e e e e f 2 2 2 f . . . 
            . . f e e e f f e e e e f . . . 
            . . f f f f e e 2 2 2 2 e f . . 
            . . f e 2 2 2 f f f f e 2 f . . 
            . f f f f f f f e e e f f f . . 
            . f f e 4 4 e b f 4 4 e e f . . 
            . f e e 4 d 4 1 f d d e f . . . 
            . . f e e e e e d d d d e . . . 
            . . . . f 4 d d e 4 e d . e . . 
            . . . . f e d d e 2 2 d . e . . 
            . . . f f f e e f 5 5 d e . . . 
            . . . f f f f f f f f e f . . . 
            . . . . f f . . . f f f . . . . 
            `, SpriteKind.Player)
        tiles.setCurrentTilemap(tilemap`niveau1`)
        scene.setBackgroundColor(7)
        scene.cameraFollowSprite(mySprite)
        controller.moveSprite(mySprite, 70, 70)
        niveau = 1
        niveau_jeux()
    } else if (potion_inventair >= 1) {
        controller.moveSprite(mySprite, 100, 100)
        point_bleu = sprites.create(img`
            . . . . . 6 6 6 6 6 6 6 . . . . 
            . . . 6 6 6 6 6 6 6 6 6 6 6 . . 
            . . 6 6 6 6 6 6 5 6 6 6 6 6 6 . 
            . . 6 6 6 6 6 5 6 5 6 6 6 6 6 . 
            . 6 6 6 6 6 5 6 6 6 5 6 6 6 6 6 
            . 6 6 6 6 5 6 6 6 6 6 5 6 6 6 6 
            . 6 6 6 5 6 6 6 6 6 6 6 5 6 6 6 
            . 6 6 5 6 6 6 6 5 6 6 6 6 5 6 6 
            . 6 5 6 6 6 6 5 6 5 6 6 6 6 5 6 
            . 6 6 6 6 6 5 6 6 6 5 6 6 6 6 6 
            . 6 6 6 6 5 6 6 6 6 6 5 6 6 6 6 
            . . 6 6 5 6 6 6 6 6 6 6 5 6 6 . 
            . . 6 6 6 6 6 6 6 6 6 6 6 6 6 . 
            . . . 6 6 6 6 6 6 6 6 6 6 6 . . 
            . . . . . 6 6 6 6 6 6 6 . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.avertissement)
        point_bleu.setFlag(SpriteFlag.RelativeToCamera, true)
        potion_inventair += -1
        point_bleu.left = 142
        point_bleu.bottom = 120
        sprites.destroy(potion2)
        pause(10000)
        controller.moveSprite(mySprite, 70, 70)
        sprites.destroy(point_bleu)
    } else if (potion_inv_2 >= 1) {
        mySprite.setFlag(SpriteFlag.GhostThroughWalls, true)
        point_bleu = sprites.create(img`
            . . . . . . . b b . . . . . . . 
            . . . . . f f b b f . . . . . . 
            . . . . f . . b b . f . . . . . 
            . . . . f . . b b . f . . . . . 
            . . . . f . . b b . f . . . . . 
            . . . . f . . b b . f . . . . . 
            . . . . f . . b b . f . . . . . 
            . . . . . f f b b f . . . . . . 
            . . . . . . f b b . . . . . . . 
            . . . . . f f b b . . . . . . . 
            . . . . f . f b b . . . . . . . 
            . . . f . . f b b f . . . . . . 
            . . f . . . f b b . f . . . . . 
            . . . . . . f b b . . . . . . . 
            . . . . . f f b b . . . . . . . 
            . . . f f . . b b f . . . . . . 
            `, SpriteKind.avertissement)
        point_bleu.left = 142
        point_bleu.bottom = 120
        sprites.destroy(potion2)
        potion_inv_2 += -1
        pause(5000)
        mySprite.setFlag(SpriteFlag.GhostThroughWalls, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.potion, function (sprite22, otherSprite22) {
    potion_inventair += 1
    otherSprite22.setFlag(SpriteFlag.RelativeToCamera, true)
    otherSprite22.left = 70
    otherSprite22.bottom = 120
    game.showLongText("vous avez trouvé une potion de vittesse", DialogLayout.Bottom)
    game.showLongText("appuyez sur a pour l'utiliser", DialogLayout.Bottom)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.garde, function (sprite26, otherSprite20) {
    sprites.destroy(sprite26)
    sprites.destroy(otherSprite20)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.esprit_marais, function (sprite6, otherSprite4) {
    sprites.destroy(sprite6)
    sprites.destroy(otherSprite4)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (niveau >= 1) {
        mySprite.setImage(img`
            . . . . . . f f f f . . . . . . 
            . . . . f f e e e e f f . . . . 
            . . . f e e e f f e e e f . . . 
            . . f f f f f 2 2 f f f f f . . 
            . . f f e 2 e 2 2 e 2 e f f . . 
            . . f e 2 f 2 f f 2 f 2 e f . . 
            . . f f f 2 2 e e 2 2 f f f . . 
            . f f e f 2 f e e f 2 f e f f . 
            . f e e f f e e e e f e e e f . 
            . . f e e e e e e e e e e f . . 
            . . . f e e e e e e e e f . . . 
            . . e 4 f f f f f f f f 4 e . . 
            . . 4 d f 2 2 2 2 2 2 f d 4 . . 
            . . 4 4 f 4 4 4 4 4 4 f 4 4 . . 
            . . . . . f f f f f f . . . . . 
            . . . . . f f . . f f . . . . . 
            `)
        direction = "haut"
        animation.runImageAnimation(
        mySprite,
        [img`
            . . . . . . f f f f . . . . . . 
            . . . . f f e e e e f f . . . . 
            . . . f e e e f f e e e f . . . 
            . . f f f f f 2 2 f f f f f . . 
            . . f f e 2 e 2 2 e 2 e f f . . 
            . . f e 2 f 2 f f 2 f 2 e f . . 
            . . f f f 2 2 e e 2 2 f f f . . 
            . f f e f 2 f e e f 2 f e f f . 
            . f e e f f e e e e f e e e f . 
            . . f e e e e e e e e e e f . . 
            . . . f e e e e e e e e f . . . 
            . . e 4 f f f f f f f f 4 e . . 
            . . 4 d f 2 2 2 2 2 2 f d 4 . . 
            . . 4 4 f 4 4 4 4 4 4 f 4 4 . . 
            . . . . . f f f f f f . . . . . 
            . . . . . f f . . f f . . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f . . . . . . . 
            . . . f f e e e e f f . . . . . 
            . . f e e e f f e e e f . . . . 
            . . f f f f 2 2 f f f f . . . . 
            . f f e 2 e 2 2 e 2 e f f . . . 
            . f e 2 f 2 f f f 2 f e f . . . 
            . f f f 2 f e e 2 2 f f f . . . 
            . f e 2 f f e e 2 f e e f . . . 
            f f e f f e e e f e e e f f . . 
            f f e e e e e e e e e e f d f . 
            . . f e e e e e e e e f f b f . 
            . . e f f f f f f f f 4 f b f . 
            . . 4 f 2 2 2 2 2 e d d f c f . 
            . . e f f f f f f e e 4 f f . . 
            . . . f f f . . . . . . . . . . 
            `,img`
            . . . . . f f f f . . . . . . . 
            . . . f f e e e e f f . . . . . 
            . . f e e e f f e e e f . . . . 
            . f f f f f 2 2 f f f f f . . . 
            . f f e 2 e 2 2 e 2 e f f . . . 
            . f e 2 f 2 f f 2 f 2 e f . . . 
            . f f f 2 2 e e 2 2 f f f . . . 
            f f e f 2 f e e f 2 f e f f . . 
            f e e f f e e e e f e e e f . . 
            . f e e e e e e e e e e f . . . 
            . . f e e e e e e e e f . . . . 
            . e 4 f f f f f f f f 4 e . . . 
            . 4 d f 2 2 2 2 2 2 f d 4 . . . 
            . 4 4 f 4 4 4 4 4 4 f 4 4 . . . 
            . . . . f f f f f f . . . . . . 
            . . . . f f . . f f . . . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f . . . . . . . 
            . . . f f e e e e f f . . . . . 
            . . f e e e f f e e e f . . . . 
            . . f f f f 2 2 f f f f . . . . 
            . f f e 2 e 2 2 e 2 e f f . . . 
            . f e f 2 f f f 2 f 2 e f . . . 
            . f f f 2 2 e e f 2 f f f . . . 
            . f e e f 2 e e f f 2 e f . . . 
            . f e e e f e e e f f e f f . . 
            . f e e e e e e e e e e f f . . 
            . f f e e e e e e e e f . . . . 
            . f 4 f f f f f f f f e . . . . 
            . f d d e 2 2 2 2 2 f 4 . . . . 
            . f 4 e e f f f f f f e . . . . 
            . . . . . . . . f f f . . . . . 
            `],
        100,
        true
        )
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite132, otherSprite102) {
    sprites.destroy(sprite132)
    info.changeScoreBy(1)
    ennemy_kill += 1
    sprites.destroy(otherSprite102, effects.fire, 300)
    music.play(music.stringPlayable("C5 - - - - - - - ", 209), music.PlaybackMode.UntilDone)
    if (ennemy_kill >= 5) {
        tiles.setTileAt(tiles.getTileLocation(15, 15), assets.tile`myTile10`)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile10`, function (sprite21, location4) {
    niveau += 1
    info.changeLifeBy(5)
    niveau_jeux()
    tiles.setTileAt(tiles.getTileLocation(15, 15), sprites.dungeon.floorLight0)
})
sprites.onOverlap(SpriteKind.boss, SpriteKind.garde, function (sprite8, otherSprite6) {
    sprites.destroy(otherSprite6)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite722, otherSprite522) {
    sprites.destroy(sprite722)
    info.changeLifeBy(-1)
    scene.cameraShake(8, 500)
    ennemy_kill += 1
    if (ennemy_kill >= 5) {
        tiles.setTileAt(tiles.getTileLocation(15, 15), assets.tile`myTile10`)
    }
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.sarfg, function (sprite172, otherSprite142) {
    sprite172.follow(mySprite, 0)
    pause(200)
    sprite172.follow(mySprite, 50)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile28`, function (sprite28, location6) {
    niveau += 1
    info.changeLifeBy(5)
    niveau_jeux()
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (niveau >= 1) {
        mySprite.setImage(img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . f f e e e e f 2 f . . . . 
            . . f f e e e e f 2 2 2 f . . . 
            . . f e e e f f e e e e f . . . 
            . . f f f f e e 2 2 2 2 e f . . 
            . . f e 2 2 2 f f f f e 2 f . . 
            . f f f f f f f e e e f f f . . 
            . f f e 4 4 e b f 4 4 e e f . . 
            . f e e 4 d 4 1 f d d e f . . . 
            . . f e e e e e d d d f . . . . 
            . . . . f 4 d d e 4 e f . . . . 
            . . . . f e d d e 2 2 f . . . . 
            . . . f f f e e f 5 5 f f . . . 
            . . . f f f f f f f f f f . . . 
            . . . . f f . . . f f f . . . . 
            `)
        direction = "droite"
        animation.runImageAnimation(
        mySprite,
        [img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . f f e e e e f 2 f . . . . 
            . . f f e e e e f 2 2 2 f . . . 
            . . f e e e f f e e e e f . . . 
            . . f f f f e e 2 2 2 2 e f . . 
            . . f e 2 2 2 f f f f e 2 f . . 
            . f f f f f f f e e e f f f . . 
            . f f e 4 4 e b f 4 4 e e f . . 
            . f e e 4 d 4 1 f d d e f . . . 
            . . f e e e e e d d d f . . . . 
            . . . . f 4 d d e 4 e f . . . . 
            . . . . f e d d e 2 2 f . . . . 
            . . . f f f e e f 5 5 f f . . . 
            . . . f f f f f f f f f f . . . 
            . . . . f f . . . f f f . . . . 
            `,img`
            . . . . . f f f f f f . . . . . 
            . . . f f e e e e f 2 f . . . . 
            . . f f e e e e f 2 2 2 f . . . 
            . . f e e e f f e e e e f . . . 
            . . f f f f e e 2 2 2 2 e f . . 
            . . f e 2 2 2 f f f f e 2 f . . 
            . f f f f f f f e e e f f f . . 
            . f f e 4 4 e b f 4 4 e e f . . 
            . f e e 4 d 4 1 f d d e f f . . 
            . . f e e e 4 d d d d f d d f . 
            . . . f f e e 4 e e e f b b f . 
            . . . . f 2 2 2 4 d d e b b f . 
            . . . . e 2 2 2 e d d e b f . . 
            . . . . f 4 4 4 f e e f f . . . 
            . . . . . f f f f f f . . . . . 
            . . . . . . f f f . . . . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . f f e e e e f 2 f . . . . 
            . . f f e e e e f 2 2 2 f . . . 
            . . f e e e f f e e e e f . . . 
            . . f f f f e e 2 2 2 2 e f . . 
            . . f e 2 2 2 f f f f e 2 f . . 
            . f f f f f f f e e e f f f . . 
            . f f e 4 4 e b f 4 4 e e f . . 
            . f e e 4 d 4 1 f d d e f . . . 
            . . f e e e e e d d d f . . . . 
            . . . . f 4 d d e 4 e f . . . . 
            . . . . f e d d e 2 2 f . . . . 
            . . . f f f e e f 5 5 f f . . . 
            . . . f f f f f f f f f f . . . 
            . . . . f f . . . f f f . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . f f e e e e f 2 f . . . . 
            . . f f e e e e f 2 2 2 f . . . 
            . . f e e e f f e e e e f . . . 
            . . f f f f e e 2 2 2 2 e f . . 
            . . f e 2 2 2 f f f f e 2 f . . 
            . f f f f f f f e e e f f f . . 
            . f f e 4 4 e b f 4 4 e e f . . 
            . f e e 4 d 4 1 f d d e f f . . 
            . . f e e e 4 d d d d f d d f . 
            . . . . f e e 4 e e e f b b f . 
            . . . . f 2 2 2 4 d d e b b f . 
            . . . f f 4 4 4 e d d e b f . . 
            . . . f f f f f f e e f f . . . 
            . . . . f f . . . f f f . . . . 
            `],
        100,
        true
        )
    }
})
info.onLifeZero(function () {
    music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.InBackground)
    if (checkpoint == 1) {
        tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 19))
        sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
        sprites.destroyAllSpritesOfKind(SpriteKind.semi_boss)
        sprites.destroyAllSpritesOfKind(SpriteKind.boss)
        info.setLife(7)
        niveau_jeux()
    } else if (checkpoint == 2) {
        sprites.destroyAllSpritesOfKind(SpriteKind.sarfg)
        sprites.destroyAllSpritesOfKind(SpriteKind.diable)
        info.setLife(7)
        niveau_jeux()
    } else if (checkpoint == 3) {
        sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
        info.setLife(5)
        niveau_jeux()
    } else if (checkpoint == 4) {
        sprites.destroyAllSpritesOfKind(SpriteKind.sarfg)
        sprites.destroyAllSpritesOfKind(SpriteKind.donjonboss)
        info.setLife(15)
        niveau_jeux()
    } else if (checkpoint == 5) {
        sprites.destroyAllSpritesOfKind(SpriteKind.esprit_marais)
        info.setLife(10)
        niveau_jeux()
    } else if (checkpoint == 6) {
        sprites.destroyAllSpritesOfKind(SpriteKind.bdfff)
        sprites.destroyAllSpritesOfKind(SpriteKind.roidemon)
        info.setLife(10)
        niveau_jeux()
    }
})
sprites.onOverlap(SpriteKind.donjonboss, SpriteKind.Player, function (sprite20, otherSprite19) {
    sprites.destroy(sprite20)
    info.changeLifeBy(-5)
    scene.cameraShake(10, 600)
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.UntilDone)
})
browserEvents.MouseRight.onEvent(browserEvents.MouseButtonEvent.Pressed, function (x, y) {
    if (classe == 1) {
        if (direction == "haut") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . . . e e e e e e e e 9 9 . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, -150)
            projectile.setImage(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . d . . . . . . . 
                . . . . . . . d d d . . . . . . 
                . . . . . . d . e . d . . . . . 
                . . . . . d . . e . . d . . . . 
                . . . . . . . . e . . . . . . . 
                . . . . . . . . e . . . . . . . 
                . . . . . . . . e . . . . . . . 
                . . . . . . . . e . . . . . . . 
                . . . . . . . . e . . . . . . . 
                . . . . . . . 1 e 1 . . . . . . 
                . . . . . . 1 1 . 1 1 . . . . . 
                . . . . . 1 1 . . . 1 1 . . . . 
                . . . . . 1 . . . . . 1 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (direction == "bas") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . . . e e e e e e e e 9 9 . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, 150)
            projectile.setImage(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . 1 . . . . . 1 . . . . . 
                . . . . 1 1 . . . 1 1 . . . . . 
                . . . . . 1 1 . 1 1 . . . . . . 
                . . . . . . 1 e 1 . . . . . . . 
                . . . . . . . e . . . . . . . . 
                . . . . . . . e . . . . . . . . 
                . . . . . . . e . . . . . . . . 
                . . . . d . . e . . d . . . . . 
                . . . . . d . e . d . . . . . . 
                . . . . . . d d d . . . . . . . 
                . . . . . . . d . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (direction == "droite") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . . . e e e e e e e e 9 9 . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 150, 0)
            projectile.setImage(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . d . . . . . . 
                . . . 1 1 . . . . . d . . . . . 
                . . . . 1 1 . . . . . d . . . . 
                . . . . . e e e e e e d d . . . 
                . . . . 1 1 . . . . . d . . . . 
                . . . 1 1 . . . . . d . . . . . 
                . . 1 1 . . . . . d . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (direction == "gauche") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . . . e e e e e e e e 9 9 . 
                . . . . 1 1 . . . . . . . 9 . . 
                . . . 1 1 . . . . . . . 9 . . . 
                . . 1 1 . . . . . . . 9 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, -150, 0)
            projectile.setImage(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . d . . . . . 1 1 . . 
                . . . . . d . . . . . 1 1 . . . 
                . . . . d . . . . . 1 1 . . . . 
                . . . d d e e e e e e . . . . . 
                . . . . d . . . . . 1 1 . . . . 
                . . . . . d . . . . . 1 1 . . . 
                . . . . . . d . . . . . 1 1 . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `)
        }
        pause(2000)
    } else if (classe == 2) {
        if (direction == "haut") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, -100)
            projectile.setImage(assets.image`fléche haut`)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, true)
            pause(1000)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, false)
        } else if (direction == "bas") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, 100)
            projectile.setImage(assets.image`fléche haut`)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, true)
            pause(1000)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, false)
        } else if (direction == "droite") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 100, 0)
            projectile.setImage(assets.image`fléche haut`)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, true)
            pause(1000)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, false)
        } else if (direction == "gauche") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, -100, 0)
            projectile.setImage(assets.image`fléche haut`)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, true)
            pause(1000)
            projectile.setFlag(SpriteFlag.GhostThroughWalls, false)
        }
        pause(1000)
    }
})
function niveau_jeux () {
    if (niveau == 1) {
        for (let index = 0; index < 5; index++) {
            myEnemy = sprites.create(img`
                . . f f f . . . . . . . . . . . 
                f f f c c . . . . . . . . f f f 
                f f c c . . c c . . . f c b b c 
                f f c 3 c c 3 c c f f b b b c . 
                f f b 3 b c 3 b c f b b c c c . 
                . c b b b b b b c f b c b c c . 
                . c b b b b b b c b b c b b c . 
                c b 1 b b b 1 b b b c c c b c . 
                c b b b b b b b b c c c c c . . 
                f b c b b b c b b b b f c . . . 
                f b 1 f f f 1 b b b b f c c . . 
                . f b b b b b b b b c f . . . . 
                . . f b b b b b b c f . . . . . 
                . . . f f f f f f f . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, SpriteKind.Enemy)
            tiles.placeOnRandomTile(myEnemy, sprites.dungeon.darkGroundNorthWest1)
            animation.runImageAnimation(
            myEnemy,
            [img`
                . . f f f . . . . . . . . f f f 
                . f f c c . . . . . . f c b b c 
                f f c c . . . . . . f c b b c . 
                f c f c . . . . . . f b c c c . 
                f f f c c . c c . f c b b c c . 
                f f c 3 c c 3 c c f b c b b c . 
                f f b 3 b c 3 b c f b c c b c . 
                . c 1 b b b 1 b c b b c c c . . 
                . c 1 b b b 1 b b c c c c . . . 
                c b b b b b b b b b c c . . . . 
                c b 1 f f 1 c b b b b f . . . . 
                f f 1 f f 1 f b b b b f c . . . 
                f f 2 2 2 2 f b b b b f c c . . 
                . f 2 2 2 2 b b b b c f . . . . 
                . . f b b b b b b c f . . . . . 
                . . . f f f f f f f . . . . . . 
                `,img`
                . . f f f . . . . . . . . . . . 
                f f f c c . . . . . . . . f f f 
                f f c c c . c c . . . f c b b c 
                f f c 3 c c 3 c c f f b b b c . 
                f f c 3 b c 3 b c f b b c c c . 
                f c b b b b b b c f b c b c c . 
                c c 1 b b b 1 b c b b c b b c . 
                c b b b b b b b b b c c c b c . 
                c b 1 f f 1 c b b c c c c c . . 
                c f 1 f f 1 f b b b b f c . . . 
                f f f f f f f b b b b f c . . . 
                f f 2 2 2 2 f b b b b f c c . . 
                . f 2 2 2 2 2 b b b c f . . . . 
                . . f 2 2 2 b b b c f . . . . . 
                . . . f f f f f f f . . . . . . 
                . . . . . . . . . . . . . . . . 
                `,img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . c c . c c . . . . . . . . 
                . . f 3 c c 3 c c c . . . . . . 
                . f c 3 b c 3 b c c c . . . . . 
                f c b b b b b b b b f f . . . . 
                c c 1 b b b 1 b b b f f . . . . 
                c b b b b b b b b c f f f . . . 
                c b 1 f f 1 c b b f f f f . . . 
                f f 1 f f 1 f b c c b b b . . . 
                f f f f f f f b f c c c c . . . 
                f f 2 2 2 2 f b f b b c c c . . 
                . f 2 2 2 2 2 b c c b b c . . . 
                . . f 2 2 2 b f f c c b b c . . 
                . . . f f f f f f f c c c c c . 
                . . . . . . . . . . . . c c c c 
                `,img`
                . f f f . . . . . . . . f f f . 
                f f c . . . . . . . f c b b c . 
                f c c . . . . . . f c b b c . . 
                c f . . . . . . . f b c c c . . 
                c f f . . . . . f f b b c c . . 
                f f f c c . c c f b c b b c . . 
                f f f c c c c c f b c c b c . . 
                . f c 3 c c 3 b c b c c c . . . 
                . c b 3 b c 3 b b c c c c . . . 
                c c b b b b b b b b c c . . . . 
                c 1 1 b b b 1 1 b b b f c . . . 
                f b b b b b b b b b b f c c . . 
                f b c b b b c b b b b f . . . . 
                . f 1 f f f 1 b b b c f . . . . 
                . . f b b b b b b c f . . . . . 
                . . . f f f f f f f . . . . . . 
                `],
            200,
            true
            )
            myEnemy.follow(mySprite, 55)
        }
        ennemy_kill = 0
        inventair = textsprite.create("Inventaire:")
        inventair.setFlag(SpriteFlag.RelativeToCamera, true)
        inventair.left = 5
        inventair.bottom = 117
        inventair.setOutline(1, 15)
    } else if (niveau == 2) {
        sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
        sprites.destroyAllSpritesOfKind(SpriteKind.semi_boss)
        sprites.destroyAllSpritesOfKind(SpriteKind.boss)
        checkpoint = 2
        scene.setBackgroundColor(12)
        tiles.setCurrentTilemap(tilemap`niveau2`)
        tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 0))
        potion2 = sprites.create(img`
            ....................
            ....................
            ....................
            ....................
            ....................
            ....................
            .........bb.........
            ........eeee........
            ........eeee........
            .........99.........
            .........69.........
            .........66.........
            ........6666........
            .......6bb666.......
            .......6b6666.......
            .......666666.......
            .......666669.......
            ........6999........
            ....................
            ....................
            `, SpriteKind.potion3)
        tiles.placeOnTile(potion2, tiles.getTileLocation(9, 22))
    } else if (niveau == 3) {
        checkpoint = 3
        sprites.destroyAllSpritesOfKind(SpriteKind.sarfg)
        sprites.destroyAllSpritesOfKind(SpriteKind.piégge)
        sprites.destroyAllSpritesOfKind(SpriteKind.coffre)
        tiles.setCurrentTilemap(tilemap`niveau5`)
        scene.setBackgroundColor(7)
        tiles.placeOnTile(mySprite, tiles.getTileLocation(2, 13))
        potion2 = sprites.create(img`
            ....................
            ....................
            ....................
            ....................
            ....................
            ....................
            .........bb.........
            ........cccc........
            ........cccc........
            .........ff.........
            .........9f.........
            .........99.........
            ........9999........
            .......999999.......
            .......999999.......
            .......999999.......
            .......99999c.......
            ........cccc........
            ....................
            ....................
            `, SpriteKind.potion)
        tiles.placeOnTile(potion2, tiles.getTileLocation(25, 25))
    } else if (niveau == 4) {
        sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
        checkpoint = 4
        tiles.placeOnTile(mySprite, tiles.getTileLocation(3, 94))
        tiles.setCurrentTilemap(tilemap`niveau0`)
        scene.setBackgroundColor(11)
        for (let index = 0; index < 40; index++) {
            orc_rocailleux = sprites.create(img`
                .........b2b2b...........
                ........b22b22b..........
                ........bbbbbbb..........
                ........bb222bb..........
                .........bbbbb...........
                ..........ccc............
                .........ccccc.........dd
                ........77ccc77.......ddd
                .......ccc7c7ccc.....ddd.
                .......ccc77cccc....ddd..
                ......ccc7bb7cccc..ddd...
                ......cc77bb77ccc.ddd....
                .....cc.7bbbb77.cddd.....
                .....c..bbbbbbb.ddd......
                ........bbb.bbb.fd.......
                ........bbb.bbbf.........
                ........bbe.ebb..........
                ........bee.eeb..........
                ......eeeee.eeeee........
                .....eeeeee.eeeeee.......
                `, SpriteKind.sarfg)
            orc_rocailleux.follow(mySprite, 80)
            tiles.placeOnRandomTile(orc_rocailleux, assets.tile`myTile26`)
            animation.runImageAnimation(
            orc_rocailleux,
            [img`
                .........................
                .........b2b2b...........
                ........b22b22b..........
                ........bbbbbbb..........
                ........bb222bb..........
                .........bbbbb...........
                ..........ccc............
                .........ccccc.........dd
                ........77ccc77.......ddd
                .......ccc7c7ccc.....ddd.
                .......ccc77cccc....ddd..
                ......ccc7cc7cccc..ddd...
                ......c.77cc77ccc.ddd....
                ........7cccc7c.cddd.....
                ........ccccec7.ddd......
                ........ccc.eeccfd.......
                ........ccc.eeefee.......
                ........cce.eeeeeee......
                ........cee..............
                ......eeeee..............
                .....eeeeee..............
                `,img`
                .........................
                .........b2b2b...........
                ........b22b22b..........
                ........bbbbbbb..........
                ........bb222bb..........
                .........bbbbb...........
                ..........ccc............
                .........ccccc.........dd
                ........77ccc77.......ddd
                .......ccc7c7ccc.....ddd.
                .......ccc77cccc....ddd..
                ......ccc7cc7cccc..ddd...
                ......c.77cc77ccc.ddd....
                ........7cccc7c.cddd.....
                ........cceccc7.ddd......
                ........cee.ccc.fd.......
                ......eeeee.cccf.........
                .....eeeeee.ecc..........
                ............eec..........
                ............eeeee........
                ............eeeeee.......
                `],
            200,
            true
            )
        }
        boss_donjon = sprites.create(img`
            ..........2c22222c2....................
            .........22ccc2ccc22...................
            .......2222ccc2ccc222..................
            .......22222222222222..................
            .......22222f222ff222..................
            .......22222fffff2222..................
            ..........222222222....................
            ..........222222222....................
            ............ccccc......................
            ............ccccc......................
            ............ccccc......................
            ............ccccc......................
            ............ccccc......................
            ..........ccccccccc...................d
            ..........ccccccccc..................dd
            ......7777ccccccc7777................dd
            ......7777ccccccc7777...............ddd
            ......7777ccccccc7777..............dddd
            .....cccc777ccc77cccccc............dddd
            .....cccc777ccc77cccccc...........dddd.
            .....cccc777777cccccccc..........dddd..
            .....ccccccc777cccccccc.........ddddd..
            .....ccccccc77777cccccc........ddddd...
            ...ccccccc77cc777ccccccccc.....ddddd...
            ...ccccccc77cc777ccccccccc....ddddd....
            ...ccccccc77cc777ccccccccc....dddd.....
            ...ccccccc77ccccc777cccccc...ddddd.....
            ...ccccccc77ccccc777cccccc..ddddd......
            ...cccc77777ccccc7777ccccc..dddd.......
            ...cccc77777cccccc777ccccc.ddd.........
            .cccc..777cccccccc777..cccdddd.........
            .cccc..777ccccccccccc..cccddd..........
            .cccc..777ccccccccccc..cccddd..........
            .......cccccccccccccc..ddddd...........
            .......cccccccccccccc..dddd............
            .......cccccc..cccccc..fff.............
            .......cccccc..cccccc..fff.............
            .......cccccc..cccccc..fff.............
            .......cccccc..cccccc..fff.............
            .......cccccc..cccccc..fffd............
            .......cccccc..ccccccff................
            .......cccccc..ccccccff................
            .......cccccc..cccccc..................
            .......ccceee..eeeccc..................
            .......eeeeee..eeeeee..................
            .......eeeeee..eeeeee..................
            .......eeeeee..eeeeee..................
            ...eeeeeeeeee..eeeeeeeeeee.............
            ..eeeeeeeeeee..eeeeeeeeeeeee...........
            .eeeeeeeeeeee..eeeeeeeeeeeeee..........
            `, SpriteKind.donjonboss)
        tiles.placeOnTile(boss_donjon, tiles.getTileLocation(29, 7))
        if (classe == 1) {
            vie_boss_donjon = 5
        } else if (classe == 2) {
            vie_boss_donjon = 3
        }
        vie_gros_orc = statusbars.create(20, 4, StatusBarKind.Health)
        vie_gros_orc.value = 100
        vie_gros_orc.attachToSprite(boss_donjon)
    } else if (niveau == 5) {
        sprites.destroyAllSpritesOfKind(SpriteKind.sarfg)
        sprites.destroyAllSpritesOfKind(SpriteKind.donjonboss)
        tiles.setCurrentTilemap(tilemap`niveau9`)
        tiles.placeOnTile(mySprite, tiles.getTileLocation(22, 99))
    } else if (niveau == 6) {
        tiles.setCurrentTilemap(tilemap`niveau3`)
        mySprite3 = sprites.create(assets.image`myImage`, SpriteKind.roidemon)
        if (classe == 1) {
            vie_roi_demon = 30
        } else if (classe == 2) {
            vie_roi_demon = 25
        }
        vie_roi_demon2 = statusbars.create(20, 4, StatusBarKind.Health)
        vie_roi_demon2.value = 100
        vie_roi_demon2.attachToSprite(mySprite3)
        vie_roi_demon2.setColor(2, 1)
        tiles.placeOnTile(mySprite3, tiles.getTileLocation(48, 50))
        mySprite3.follow(mySprite, 48)
        info.changeLifeBy(1)
        animation.runImageAnimation(
        mySprite3,
        [img`
            ..............ffff...............ffff.......................
            ...............ffff.............ffff........................
            ...............fffff...........fffff........................
            ................ffff222222222222fff.........................
            .................f222222222222222f..........................
            ..................222222222222222...........................
            ..................2f22222222222f2...........................
            .................222fff2f2f2fff222..........................
            .................222ff1f222f1ff222..........................
            ..............22.22ffff22222ffff22.22.......................
            ..............22222222222222222222222.......................
            ...............f2222222222222222222f........................
            ................f222222fffff222222f.........................
            .................22222f22222f22222..........................
            ..................222f22fff22f222...........................
            ...................2222222222222............................
            ....................22222222222.............................
            .....................2222222222.............................
            ....................bf22222222fff...........................
            ..................bffffffffffffffff.........................
            ................fbfffffffffffffffffff.......................
            ...............bffffffffffffffffffffff......................
            ...............fffffffffffffffffffffff......................
            ...............fffffffbfffffffffffffff......................
            ..............bffffffbfffffffffffffffff.....................
            ..............fffffffbfffffffffffffffff.....................
            .............bfffffffbffffffffffffffffff....................
            .............bfffffffbfbffffffffffffffff....................
            .............bfffffffffbffffffffffffffff....................
            ............22fffffffffbfffffffffffffff22...................
            ............222bffffffffffffffffffffff222...................
            ............222bffffffffffffffffffffff222...................
            ...........22222fffffffffffffffffffff22222..................
            ...........22222bffffffffffffffffffff22222..................
            ..........222222fffffffffffffffffffff222222.................
            ..........222222.fffffffffffffffffff.2222222................
            ..........222222.bffffffffffffffffff.2222222................
            .........2222222.bffffffffffffffffff..222222................
            .........222222..fffffffffffffffffff..2222222...............
            .........222222..fffffffffffffffffff..2222222...............
            ........2222222..fffffffffffffffffff...2222222..............
            ........2222222..fffffffffffffffffff...2222222..............
            .......2222222...bffffffffffffffffff...2222222..............
            .......2222222...bffffffffffffffffff...22222222.............
            .......2222222...bffffffffffffffffff.fff2222222ffbb.b.......
            ......22222222...bffffffffffffffffff.fff2222222ff..b.b......
            ......2222222....ffffffff...ffffffff.ffff22222fffbb.b.b.....
            ......2222222....ffffffff...ffffffff......222........bbb....
            .......22222.....fffffff.....fffffff..................b.b...
            ........222......bffffff.....bffffff................b.b.b.b.
            .................bffffff.....bffffff.................b.b.b..
            .................b2222ff.....bb2222f...............b..bbb..b
            .................2222222.....2222222................bbbbbbb.
            .................2222222.....2222222...............b..bbb..b
            .................2222222.....2222222222222222........b.b.b..
            .................2222222.....222222222222222222.....b..b..b.
            .................2222222.....2222222222222222222......b.b...
            .................2222222.....2222222222222222222............
            .................2222222.....22222222222222222222...........
            ........2222222222222222.....22222222222222222222...........
            .......22222222222222222....................................
            ......222222222222222222....................................
            ......222222222222222222....................................
            .....2222222222222222222....................................
            .....2222222222222222222....................................
            `,img`
            ..............ffff...............ffff.......................
            ...............ffff.............ffff........................
            ...............fffff...........fffff........................
            ................ffff222222222222fff.........................
            .................f222222222222222f..........................
            ..................222222222222222...........................
            ..................2f22222222222f2...........................
            .................222fff2f2f2fff222..........................
            .................222ff1f222f1ff222..........................
            ..............22.22ffff22222ffff22.22.......................
            ..............22222222222222222222222.......................
            ...............f2222222222222222222f........................
            ................f222222fffff222222f.........................
            .................22222f22222f22222..........................
            ..................222f22fff22f222...........................
            ...................2222222222222............................
            ....................22222222222.............................
            .....................2222222222.............................
            ....................bf22222222fff...........................
            ..................bffffffffffffffff.........................
            ................fbfffffffffffffffffff.......................
            ...............bffffffffffffffffffffff......................
            ...............fffffffffffffffffffffff......................
            ...............fffffffbfffffffffffffff......................
            ..............bffffffbfffffffffffffffff.....................
            ..............fffffffbfffffffffffffffff.....................
            .............bfffffffbffffffffffffffffff....................
            .............bfffffffbfbffffffffffffffff....................
            .............bfffffffffbffffffffffffffff....................
            ............22fffffffffbfffffffffffffff22...................
            ............222bffffffffffffffffffffff222...................
            ............222bffffffffffffffffffffff222...................
            ...........22222fffffffffffffffffffff22222..................
            ...........22222bffffffffffffffffffff22222..................
            ..........222222fffffffffffffffffffff222222.................
            ..........2222222fffffffffffffffffff.222222.................
            ..........222222.bffffffffffffffffff.222222.................
            ..........222222.bffffffffffffffffff.2222222................
            .........2222222.fffffffffffffffffff..222222................
            .........2222222.fffffffffffffffffff..222222................
            ........2222222..fffffffffffffffffff..2222222...............
            ........2222222..fffffffffffffffffff..2222222...............
            ........2222222..bffffffffffffffffff...2222222..............
            .......22222222..bffffffffffffffffff...2222222..............
            .......2222222...bffffffffffffffffff...2222222..............
            .......2222222...bffffffffffffffffff...22222222.............
            ........22222....ffffffff...ffffffff.fff2222222ffbb.b.......
            .........222.....ffffffff...ffffffff.fff2222222ff..b.b......
            .................fffffff.....fffffff.ffff22222fffbb.b.b.....
            .................bffffff.....bffffff......222........bbb....
            .................bffffff.....bffffff..................b.b...
            .................b2222ff.....bb2222f................b.b.b.b.
            .................2222222.....2222222.................b.b.b..
            .................2222222.....2222222...............b..bbb..b
            ........2222222222222222.....2222222................bbbbbbb.
            .......22222222222222222.....2222222...............b..bbb..b
            ......222222222222222222.....2222222.................b.b.b..
            ......222222222222222222.....2222222................b..b..b.
            .....2222222222222222222.....2222222..................b.b...
            .....2222222222222222222.....2222222222222222...............
            .............................222222222222222222.............
            .............................2222222222222222222............
            .............................2222222222222222222............
            .............................22222222222222222222...........
            .............................22222222222222222222...........
            `],
        300,
        true
        )
        roi_demon = 1
        game.setDialogFrame(img`
            f 2 2 2 2 2 f f f 2 2 2 f 2 2 
            f 2 f f f 2 2 f 2 2 f 2 2 2 2 
            f f 2 2 f f 2 2 2 f f f 2 f 2 
            f f f f 2 f f f f f f f f f 2 
            f f f f f 2 f f f f f f f f 2 
            f f f f 2 f f f f f f f 2 2 f 
            f f 2 f f f f f f f 2 2 2 f f 
            f f 2 f f f f f f f 2 f f f f 
            2 2 f f f f f f f f 2 f f f f 
            f 2 f f f f f f f f 2 f f f f 
            f f 2 f f f f f f f f 2 2 f f 
            f f f 2 2 2 f f f f f f 2 2 2 
            f f f 2 f f 2 f f f f 2 2 2 2 
            f f 2 f f f 2 2 f f 2 2 2 2 f 
            f 2 f f f f f f 2 2 2 f f f f 
            `)
        game.setDialogTextColor(1)
        game.showLongText("tu vas périr misérable insecte", DialogLayout.Bottom)
        game.setDialogFrame(img`
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
            `)
        game.setDialogTextColor(15)
        game.showLongText("c'est toi qui est déja mort", DialogLayout.Bottom)
    }
    checkpoint = 1
}
// trop bien
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.semi_boss, function (sprite82, otherSprite62) {
    let miniboss: Sprite = null
    let vie_sup_gob: StatusBarSprite = null
    if (classe == 1) {
        sprites.destroy(sprite82)
        vie_miniboss += -1
        vie_sup_gob.value += -33.33333333333333
        if (vie_miniboss == 0) {
            sprites.destroy(vie_sup_gob)
            sprites.destroy(miniboss, effects.fire, 300)
            info.changeScoreBy(2)
            music.play(music.stringPlayable("C5 - - - - - - - ", 164), music.PlaybackMode.UntilDone)
        }
    } else if (classe == 2) {
        sprites.destroy(sprite82)
        vie_miniboss += -3
        vie_sup_gob.value += -50
        if (vie_miniboss == 0) {
            sprites.destroy(vie_sup_gob)
            sprites.destroy(miniboss, effects.fire, 300)
            info.changeScoreBy(2)
            music.play(music.stringPlayable("C5 - - - - - - - ", 164), music.PlaybackMode.UntilDone)
        }
    }
})
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, function (x2, y2) {
    if (classe == 1) {
        if (direction == "haut") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, -20)
            projectile.setImage(img`
                .........bbbbbbbbbbb........
                ........bdddddddddddb.......
                ......bbdddddddddddddbb.....
                .....bdddddddddddddddddb....
                ....bdddddddddddddddddddb...
                ....bdddddddddddddddddddb...
                ...bdddddddddddddddddddddb..
                ..bdddddd...........ddddddb.
                ..bdddd...............ddddb.
                .bddd...................dddb
                .dd.......................dd
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                `)
            spriteutils.placeAngleFrom(
            projectile,
            60,
            5,
            mySprite
            )
            pause(500)
            sprites.destroy(projectile)
        } else if (direction == "bas") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, 20)
            projectile.setImage(img`
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                ............................
                dd.......................dd.
                bddd...................dddb.
                .bdddd...............ddddb..
                .bdddddd...........ddddddb..
                ..bdddddddddddddddddddddb...
                ...bdddddddddddddddddddb....
                ...bdddddddddddddddddddb....
                ....bdddddddddddddddddb.....
                .....bbdddddddddddddbb......
                .......bdddddddddddb........
                ........bbbbbbbbbbb.........
                `)
            spriteutils.placeAngleFrom(
            projectile,
            120,
            5,
            mySprite
            )
            pause(500)
            sprites.destroy(projectile)
        } else if (direction == "droite") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 20, 0)
            projectile.setImage(img`
                ............................
                .................db.........
                .................ddbb.......
                ..................dddb......
                ..................ddddbb....
                ...................dddddb...
                ...................ddddddb..
                ....................dddddb..
                ....................ddddddb.
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                .....................ddddddb
                ....................ddddddb.
                ....................dddddb..
                ...................ddddddb..
                ...................dddddb...
                ..................ddddbb....
                ..................dddb......
                .................ddbb.......
                .................db.........
                `)
            spriteutils.placeAngleFrom(
            projectile,
            90,
            5,
            mySprite
            )
            pause(500)
            sprites.destroy(projectile)
        } else if (direction == "gauche") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, -20, 0)
            projectile.setImage(img`
                ..........bd................
                ........bbdd................
                .......bddd.................
                .....bbdddd.................
                ....bddddd..................
                ...bdddddd..................
                ...bddddd...................
                ..bdddddd...................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                .bdddddd....................
                ..bdddddd...................
                ...bddddd...................
                ...bdddddd..................
                ....bddddd..................
                .....bbdddd.................
                .......bddd.................
                ........bbdd................
                ..........bd................
                ............................
                `)
            spriteutils.placeAngleFrom(
            projectile,
            90,
            5,
            mySprite
            )
            pause(500)
            sprites.destroy(projectile)
        }
        pause(200)
    } else if (classe == 2) {
        if (direction == "haut") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, -100)
            projectile.setImage(assets.image`fléche haut0`)
        } else if (direction == "bas") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 0, 100)
            projectile.setImage(assets.image`bdf bas`)
        } else if (direction == "droite") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 100, 0)
            projectile.setImage(assets.image`bdf droite`)
        } else if (direction == "gauche") {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . 1 1 . . . . . . . d . . . 
                . . . . 1 1 . . . . . . . d . . 
                . . . . . e e e e e e e e d d . 
                . . . . 1 1 . . . . . . . d . . 
                . . . 1 1 . . . . . . . d . . . 
                . . 1 1 . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, -100, 0)
            projectile.setImage(assets.image`bdf gauche`)
        }
        pause(1500)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.bdfff, function (sprite18, otherSprite17) {
    sprites.destroy(otherSprite17)
    info.changeLifeBy(-2)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (niveau >= 1) {
        mySprite.setImage(img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . . f 2 f e e e e f f . . . 
            . . . f 2 2 2 f e e e e f f . . 
            . . . f e e e e f f e e e f . . 
            . . f e 2 2 2 2 e e f f f f . . 
            . . f 2 e f f f f 2 2 2 e f . . 
            . . f f f e e e f f f f f f f . 
            . . f e e 4 4 f b e 4 4 e f f . 
            . . . f e d d f 1 4 d 4 e e f . 
            . . . . f d d d e e e e e f . . 
            . . . . f e 4 e d d 4 f . . . . 
            . . . . f 2 2 e d d e f . . . . 
            . . . f f 5 5 f e e f f f . . . 
            . . . f f f f f f f f f f . . . 
            . . . . f f f . . . f f . . . . 
            `)
        direction = "gauche"
        animation.runImageAnimation(
        mySprite,
        [img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . . f 2 f e e e e f f . . . 
            . . . f 2 2 2 f e e e e f f . . 
            . . . f e e e e f f e e e f . . 
            . . f e 2 2 2 2 e e f f f f . . 
            . . f 2 e f f f f 2 2 2 e f . . 
            . . f f f e e e f f f f f f f . 
            . . f e e 4 4 f b e 4 4 e f f . 
            . . f f e d d f 1 4 d 4 e e f . 
            . f d d f d d d d 4 e e e f . . 
            . f b b f e e e 4 e e f . . . . 
            . f b b e d d 4 2 2 2 f . . . . 
            . . f b e d d e 4 4 4 f f . . . 
            . . . f f e e f f f f f f . . . 
            . . . . f f f . . . f f . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f . . . . . 
            . . . . f 2 f e e e e f f . . . 
            . . . f 2 2 2 f e e e e f f . . 
            . . . f e e e e f f e e e f . . 
            . . f e 2 2 2 2 e e f f f f . . 
            . . f 2 e f f f f 2 2 2 e f . . 
            . . f f f e e e f f f f f f f . 
            . . f e e 4 4 f b e 4 4 e f f . 
            . . . f e d d f 1 4 d 4 e e f . 
            . . . . f d d d e e e e e f . . 
            . . . . f e 4 e d d 4 f . . . . 
            . . . . f 2 2 e d d e f . . . . 
            . . . f f 5 5 f e e f f f . . . 
            . . . f f f f f f f f f f . . . 
            . . . . f f f . . . f f . . . . 
            `,img`
            . . . . . f f f f f f . . . . . 
            . . . . f 2 f e e e e f f . . . 
            . . . f 2 2 2 f e e e e f f . . 
            . . . f e e e e f f e e e f . . 
            . . f e 2 2 2 2 e e f f f f . . 
            . . f 2 e f f f f 2 2 2 e f . . 
            . . f f f e e e f f f f f f f . 
            . . f e e 4 4 f b e 4 4 e f f . 
            . . f f e d d f 1 4 d 4 e e f . 
            . f d d f d d d d 4 e e e f . . 
            . f b b f e e e 4 e e f f . . . 
            . f b b e d d 4 2 2 2 f . . . . 
            . . f b e d d e 2 2 2 e . . . . 
            . . . f f e e f 4 4 4 f . . . . 
            . . . . . f f f f f f . . . . . 
            . . . . . . . f f f . . . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . f f f f f f . . . . . . 
            . . . f 2 f e e e e f f . . . . 
            . . f 2 2 2 f e e e e f f . . . 
            . . f e e e e f f e e e f . . . 
            . f e 2 2 2 2 e e f f f f . . . 
            . f 2 e f f f f 2 2 2 e f . . . 
            . f f f e e e f f f f f f f . . 
            . f e e 4 4 f b e 4 4 e f f . . 
            . . f e d d f 1 4 d 4 e e f . . 
            . . . f d d d e e e e e f . . . 
            . . . f e 4 e d d 4 f . . . . . 
            . . . f 2 2 e d d e f . . . . . 
            . . f f 5 5 f e e f f f . . . . 
            . . f f f f f f f f f f . . . . 
            . . . f f f . . . f f . . . . . 
            `],
        100,
        true
        )
    }
})
sprites.onOverlap(SpriteKind.semi_boss, SpriteKind.garde, function (sprite4, otherSprite2) {
    sprites.destroy(otherSprite2)
})
let bdff: Sprite = null
let esprit_des_marais: Sprite = null
let vie_miniboss = 0
let orc_rocailleux: Sprite = null
let inventair: TextSprite = null
let myEnemy: Sprite = null
let projectile: Sprite = null
let checkpoint = 0
let ennemy_kill = 0
let potion2: Sprite = null
let point_bleu: Sprite = null
let boss_donjon: Sprite = null
let vie_gros_orc: StatusBarSprite = null
let vie_boss_donjon = 0
let levier = 0
let mySprite3: Sprite = null
let vie_roi_demon2: StatusBarSprite = null
let vie_roi_demon = 0
let vie_démon = 0
let potion_inv_2 = 0
let direction = ""
let garde2: Sprite = null
let classe = 0
let util_invoc = 0
let niveau = 0
let mySprite: Sprite = null
let fléche_de_glagla = 0
let potion_inventair = 0
let roi_demon = 0
roi_demon = 0
potion_inventair = 0
fléche_de_glagla = 0
mySprite = sprites.create(img`
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff22222222222222222222222222222fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff22222222222222fffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff22222222222222fffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2222222222ffffffffffff22fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2ffffff222222ffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2ffffffffffff2222222ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2ffffffff2fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffff2fffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2fffffffffffffffffffffffffff2fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffff2fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff22222222222fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2fffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffff22222222222222222222222222222222222fffffffff22fffffffffffff22ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffff2fffffffffffffffffffff2fffffffffffffffff2fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffff2fffffffffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffff2fffffffffffffffffff2ffffff2fffffffffffffffffffffffffff2fffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffff2fffffffffffffffffff2fffffffffffffffffffff2fffff2ffffffffffffffffffffffffff2fffffffff22222222f2222ffffffff2222222fffffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2fffff2fffffffffffffffffffffffff2fffffffffffffffffffffffffffffff2fffff22fffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2fffff2ffffffffffffffffffffffff2ffffffffff2fffffffffffffffffffff2fffffff2ffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2ffffff2fffffffffffffffffffffff2ffffffffff2fffffffffffffffffffff2fffffff2ffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2fffffff2ffffffffffffffffffffff2ffffffffff2fffffffffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2fffffff2fffffffffffffffffffff2fffffffffff2fffffffffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2ffffffff2ffffffffffffffffffff2fffffffffff2fffffffffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2ffffffff2fffffffffffffffffff2ffffffffffff2fffffffffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2fffffffff2ffffffffffffffffff2ffffffffffff2fffffffffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2fffffffff2ffffffffffffffffff2ffffffffffff2fffffffffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2ffffffffff2ffffffffff2fffff2fffffffffffff2fffffffffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffff2fffffffffffffffffffffff2ffffffffff2fffffffff22fffff2fffffffffffff2fffffffffffffffffffff2fffffff2ffffffff
    ffffffffffffffffffffffffffffffffffff2fffffffffffffffffff2fffffffffffffffffffff2ffffffffffff2fffffff2f2ffff2ffffffffffffff2f2222222fffffffffffff2fffffff2ffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffff2fffffffffffffffffff2fffffffffffff2ffffff2fff2fff2ffffffffffffff2fffffffffffffffffffff2fffff22fffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffff2fffffffffffffffffff2ffffffffffffff2ffff2ffff2fff2ffffffffffffff2ffffffffffffffffffff2222222fffffffffff
    ffffffffffffffffffffffffffffffffffff2fffffffffffffffffffff2fffffffffffffffff2ffffffffffffffff2fff2ffff2ff2fffffffffffffff2fffffffffffffffffffff22fffffffffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffff22fffffffffffff22fffffffffffffffff2ff2ffffff2f2fffffffffffffff2fffffffffffffffffffff2f2ffffffffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffff2fffffffffff2ffffffffffffffffffff22fffffff2fffffffffffffffff2fffffffffffffffffffff2ff2fffffffffffff
    ffffffffffffffffffffffffffffffffffff2fffffffffffffffffffffffff22222222222fffffffffffffffffffff2fffffffff2ffffffffffffffff2fffffffffffffffffffff2fff2ffffffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2fffffffffffffffffffffffff2fffffffffffffffffffff2ffff22ffffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2fffffffffffffffffffff2ffffff2fffffffff
    ffffffffffffffffffffffffffffffffffff2ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2ffffff22222ffffffffff2fffffff2ffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff2f2222fffffffffffffff2ffffffff2fffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `, SpriteKind.img)
niveau = 0
game.onUpdateInterval(2000, function () {
    if (niveau == 5) {
        esprit_des_marais = sprites.create(img`
            . f f . . . . . . . . 
            . . f f . . . . . . . 
            . . f f f . . . . f . 
            . . f f f . . . f . . 
            . . f f f f . f f . . 
            . f f f f f f f f . . 
            . f f f f f f f f f . 
            . f f f f f f f f f . 
            f 1 1 9 f f f 9 1 1 f 
            f f 1 8 1 f 1 8 1 f f 
            f f f 8 f f f 8 f f f 
            f f f f f f f f f f f 
            f f f 1 f 1 f 1 f f f 
            . f 1 f 1 f 1 f 1 f . 
            . . f f f f f f f . . 
            . . . f f f f f . . . 
            `, SpriteKind.esprit_marais)
        tiles.placeOnRandomTile(esprit_des_marais, sprites.castle.tileDarkGrass3)
        esprit_des_marais.follow(mySprite, 80)
    }
})
game.onUpdateInterval(300, function () {
    if (roi_demon == 1) {
        bdff = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . 2 2 2 2 2 2 2 . . . . . 
            . . . 2 2 2 2 2 2 2 2 2 . . . . 
            . . 2 2 2 4 4 4 4 2 2 2 2 . . . 
            . . 2 2 4 4 4 4 4 4 2 2 2 . . . 
            . . 2 2 2 4 4 4 4 4 4 2 2 . . . 
            . . 2 2 2 4 4 4 4 4 4 4 2 . . . 
            . . 2 2 4 4 4 4 4 4 4 2 2 . . . 
            . . 2 2 2 4 4 4 4 4 4 2 2 . . . 
            . . 2 2 2 4 4 4 4 4 4 2 2 . . . 
            . . . 2 2 2 2 2 4 2 2 2 . . . . 
            . . . . 2 2 2 2 2 2 2 . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.bdfff)
        spriteutils.placeAngleFrom(
        bdff,
        90,
        20,
        mySprite3
        )
    }
})
