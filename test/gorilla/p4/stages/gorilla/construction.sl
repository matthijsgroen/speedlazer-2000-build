





enemy site_bomb_drone {
  hp 4
  hitbox 7
  behaviour { fly (270, 74) (200, 60) (130, 78) (60, 62) (-36, 74) speed 62  leave }
  on death { signal leaves_bomb  score 100 }
}

enemy sign {
  hp 1
  hitbox 1
  harmless  spare
  behaviour { blast 1  leave }
}



enemy fence_panel(stay) {
  hp 2
  hitbox 11 13
  harmless  spare
  behaviour { ground on  wait stay  spawn fence_down at self (0, 0, 33)  leave }
  on death { score 20  wait 1t  spawn fence_down at self (0, 0, 33) }
}
enemy fence_down {
  hp 9
  hitbox 1
  harmless  spare
  behaviour { ground on  move by (14, 11) over 0.4s  wait 4s  move by (0, 14) over 2s  leave }
}
enemy pipe_stack(stay) {
  hp 4
  hitbox 13 10
  harmless  spare
  behaviour { ground on  wait stay  spawn pipe_loose(-9, 18, 4s) at self (-8, 4, 33)  spawn pipe_loose(4, 18, 5s) at self (8, 4, 33)  spawn pipe_loose(-22, 29, 3s) at self (0, -7, 33)  leave }
  on death { score 40  wait 1t  spawn pipe_loose(-9, 18, 4s) at self (-8, 4, 33)  spawn pipe_loose(8, 18, 5s) at self (8, 4, 33)  spawn pipe_loose(-22, 29, 3s) at self (0, -7, 33) }
}
enemy pipe_loose(out, drop, long) {
  hp 9
  hitbox 1
  harmless  spare
  behaviour { ground on  move by (out, -14) over 0.2s  move by (out, drop) over 0.25s  move by (-400, 0) over long  leave }
}
enemy sand_mound {
  hp 99
  hitbox 17 7
  harmless  spare
  behaviour { ground on  armor on  wait 12s  leave }
}



enemy parked_digger   { hp 99  hitbox 40 17  harmless  spare  behaviour { ground on  armor on  wait 310t  leave } }
enemy parked_machines { hp 99  hitbox 36 18  harmless  spare  behaviour { ground on  armor on  wait 271t  leave } }

enemy takeover_ball(x, y, z) {
  hp 9
  hitbox 4
  harmless  spare
  behaviour { armor on  move to (x, y, z) over 0.75s  signal machine_taken  leave }
}



enemy girder(ox, oy) {
  hp 3
  hitbox 11 3
  behaviour {
    move by (ox, oy) over 0.4s
    wait 0.45s
    move through player speed 115
    leave
  }
  on death { score 30 }
}



enemy rubble(x) {
  hp 99
  hitbox 7 6
  behaviour {
    armor on
    move to player x over 0.1s
    move by (x, 8) over 0.1s
    charge 0.7s
    move by (0, 180) speed 150
    leave
  }
}

enemy rubble_at(tell) {
  hp 99
  hitbox 7 6
  behaviour {
    armor on
    move by (0, 8) over 0.2s
    charge tell
    move by (0, 180) speed 150
    leave
  }
}

enemy bounce_pipe(first, second) {
  hp 5
  hitbox 9 8
  behaviour {
    charge 0.6s
    fly (28, first) (62, 150) (98, second) (136, 150) (172, first) (206, 152) speed 110
    move to (345, 152) speed 135
    leave
  }
  on death { score 40 }
}

enemy stuck_girder(x) {
  hp 6
  hitbox 5 20
  behaviour {
    move by (-20, -40) over 0.25s
    move to (x, 22) over 0.5s
    charge 0.45s
    move to (x, 140) speed 260
    wait 3.4s
    move by (0, 45) over 0.5s
    leave
  }
  on death { score 40 }
}

enemy load {
  hp 8
  hitbox 13 9
  behaviour {
    move by (0, 34) over 0.4s
    move to player x over 0.35s
    charge 0.7s
    move by (0, 126) speed 200
    spawn ball_shots at self (0, 0)
    leave
  }
  on death { score 60 }
}

enemy street_wave {
  hp 99
  hitbox 5 11
  spare
  behaviour {
    armor on
    move to (-20, 160) speed 150
    leave
  }
}

enemy stomp_shots {
  hp 1
  hitbox 1
  harmless  spare
  behaviour { fire at 182 speed 105  fire at 197 speed 105  fire at 212 speed 105  leave }
}

enemy stomp_rubble {
  hp 1
  hitbox 1
  harmless  spare
  behaviour {
    wait 0.15s
    choose {
      { spawn rubble(0) at (60, -14) }
      { spawn rubble_at(0.7s) at (36, -14)  spawn rubble_at(0.7s) at (84, -14) }
      { spawn rubble_at(0.7s) at (62, -14)  spawn rubble_at(0.7s) at (120, -14) }
    }
    wait 1t
    leave
  }
}

enemy eye_shot {
  hp 1
  hitbox 1
  harmless  spare
  behaviour { fire aimed speed 100  leave }
}

enemy ball_shots {
  hp 1
  hitbox 1
  harmless  spare
  behaviour { fire at 200 speed 90  fire at 340 speed 90  leave }
}



enemy loose_blade { hp 1  hitbox 6  harmless  spare  behaviour { move by (-12, -16) over 0.25s  move by (-22, 110) speed 170  leave } }
enemy loose_arm   { hp 1  hitbox 6  harmless  spare  behaviour { move by (-10, -30) over 0.35s  move by (-26, 170) speed 170  leave } }
enemy loose_ball  { hp 1  hitbox 6  harmless  spare  behaviour { move by (0, 190) speed 190  leave } }
enemy loose_boom  { hp 1  hitbox 6  harmless  spare  behaviour { move by (14, -14) over 0.25s  move by (26, 190) speed 170  leave } }
enemy hatch_blast { hp 1  hitbox 1  harmless  spare  behaviour { blast 9  leave } }



enemy blade {
  hp 60
  hitbox 14 20
  behaviour { wait 600s }
  on death { score 300  wait 1t  spawn loose_blade at self (0, 0, -40) }
}

enemy hatch_core {
  hp 70
  hitbox 7 9
  harmless
  behaviour {
    loop {
      wait blasted
      move to (-37, -6) over 0.1s
      wait 1.5s
      move to (0, -130) over 0.1s
    }
  }
  on death { score 1000  wait 1t  spawn hatch_blast at self (0, 0) }
}

enemy bucket_arm {
  hp 90
  hitbox 10 9
  behaviour {
    loop {
      wait blasted
      choose {
        { move to player y within 95 over 0.4s  charge 0.45s
          move by (-120, 0) over 0.25s  wait 0.15s  move to (-78, 45) over 0.5s
          wait blasted
          move to (-60, 52) over 0.25s  charge 0.35s
          move to (-70, -45) over 0.25s
          spawn girder(-18, -20) at self (0, 0)  wait 0.3s
          spawn girder(-24, 14) at self (0, 0)  wait 0.2s
          move to (-78, 45) over 0.4s }
        { move to (-60, 52) over 0.25s  charge 0.35s
          move to (-70, -45) over 0.25s
          spawn girder(-18, -20) at self (0, 0)  wait 0.3s
          spawn girder(-24, 14) at self (0, 0)  wait 0.2s
          move to (-78, 45) over 0.4s
          wait blasted
          move to player y within 95 over 0.4s  charge 0.45s
          move by (-120, 0) over 0.25s  wait 0.15s  move to (-78, 45) over 0.5s }
      }
    }
  }
  on death { score 500  wait 1t  spawn loose_arm at self (0, 0, -40) }
}

enemy wrecking_ball {
  hp 99
  hitbox 12
  behaviour {
    armor on
    loop {
      wait blasted
      choose {
        { move to (46, 65) over 0.8s    charge 0.6s
          fly (14, 79) (-21, 77) (-51, 61) (-72, 34) (-79, 14) speed 210
          fly (-72, 34) (-51, 61) (-21, 77) (14, 79) (46, 65) speed 190 }
        { move to (63, 90) over 0.8s    charge 0.6s
          fly (19, 108) (-28, 106) (-71, 84) (-100, 46) (-108, 19) speed 270
          fly (-100, 46) (-71, 84) (-28, 106) (19, 108) (63, 90) speed 240 }
        { move to (77, 110) over 0.8s   charge 0.6s
          fly (23, 133) (-35, 130) (-87, 103) (-122, 57) speed 300
          fly (-87, 103) (-35, 130) (23, 133) (77, 110) speed 270 }
      }
      move to (0, 70) over 0.4s

      wait blasted
      move to (0, 24) over 0.6s
      repeat 2 {
        wait 0.5s
        charge 0.45s
        move to (0, 134) over 0.2s
        signal ball_lands
        spawn ball_shots at self (0, 4)
        wait 0.15s
        move to (0, 24) over 0.3s
      }
      move to (0, 70) over 0.2s
    }
  }
}

enemy crane_end {
  hp 160
  hitbox 7
  harmless
  behaviour {
    part wrecking_ball at (0, 70)
    wait blasted
    loop {
      wait blasted
      move to (-112, -100) over 0.8s
      wait 0.6s
      move to (-192, -100) over 0.75s
      move to (-112, -100) over 0.75s
      move to (62, -60) over 0.5s

      wait blasted
      move to (-98, -100) over 0.6s
      repeat 2 {
        move to player x over 0.5s
        wait 1.1s
      }
      move to (62, -60) over 0.4s
    }
  }
  on death { score 800  wait 1t  spawn loose_boom at self (0, 0, -40)  spawn loose_ball at self (0, 60, -40) }
}

enemy boss_gorilla {
  boss
  hp 1100
  hitbox 30 45
  behaviour {
    part blade at (-48, 32)
    part hatch_core at (0, -130)
    part bucket_arm at (-78, 45)
    part crane_end at (62, -60)


    move to (238, 113, 0) over 1.5s
    signal gorilla_locks
    wait 0.2s
    move to (230, 78) over 0.5s
    signal gorilla_rears
    wait 1s
    move to (238, 113) over 0.15s
    signal gorilla_stomps
    spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
    wait 0.4s


    race {
      { wait hp below 750 }
      { wait blasted }
      { loop {
          choose {
            { spawn sign at self (-89, 45)  spawn sign at self (0, -130)  move by (6, -4) over 0.4s  wait 0.45s  move by (-14, 4) over 0.2s  wait 0.2s  move by (8, 0) over 0.55s
              charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s
              spawn sign at self (-89, 45)  spawn sign at self (0, -130)  move by (6, -4) over 0.4s  wait 0.45s  move by (-14, 4) over 0.2s  wait 0.2s  move by (8, 0) over 0.55s }
            { charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s
              spawn sign at self (-89, 45)  spawn sign at self (0, -130)  move by (6, -4) over 0.4s  wait 0.45s  move by (-14, 4) over 0.2s  wait 0.2s  move by (8, 0) over 0.55s
              spawn sign at self (-89, 45)  spawn sign at self (0, -130)  move by (6, -4) over 0.4s  wait 0.45s  move by (-14, 4) over 0.2s  wait 0.2s  move by (8, 0) over 0.55s }
          }
          spawn sign at self (0, -130)
          move to (230, 78) over 0.5s  signal gorilla_rears  wait 1s
          move to (238, 113) over 0.15s
          signal gorilla_stomps
          spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
          spawn street_wave at self (-50, 47)
          wait 0.35s
          choose {
            { spawn sign at self (-89, 45)  spawn sign at self (0, -130)  move by (6, -4) over 0.4s  wait 0.45s  move by (-14, 4) over 0.2s  wait 0.2s  move by (8, 0) over 0.55s
              charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s }
            { spawn sign at self (-89, 45)  spawn sign at self (0, -130)  move by (6, -4) over 0.4s  wait 0.45s  move by (-14, 4) over 0.2s  wait 0.2s  move by (8, 0) over 0.55s
              spawn sign at self (-89, 45)  spawn sign at self (0, -130)  move by (6, -4) over 0.4s  wait 0.45s  move by (-14, 4) over 0.2s  wait 0.2s  move by (8, 0) over 0.55s
              charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s }
          }
          spawn sign at self (0, -130)
          move to (230, 78) over 0.5s  signal gorilla_rears  wait 1s
          move to (238, 113) over 0.15s
          signal gorilla_stomps
          spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
          wait 0.35s
      } }
      { wait 2.5s  loop {
          choose {
            { spawn bounce_pipe(70, 60) at (-14, 120) }
            { spawn stuck_girder(26) at (225, 60) }
            { spawn rubble_at(0.7s) at (52, -14)  wait 0.9s  spawn rubble_at(1.1s) at (14, -14) }
          }
          wait 3s
      } }
    }


    signal phase_over
    signal hatch_out
    move to (252, 110) over 0.25s
    move to (238, 113) over 0.3s


    race {
      { wait hp below 420 }
      { loop {
          choose {
            { spawn sign at self (62, -62)  spawn sign at self (62, 21)  charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s  wait 3.4s
              spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s }
            { spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s
              spawn sign at self (62, -62)  spawn sign at self (62, 21)  charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s  wait 3.4s }
          }
          move to (230, 78) over 0.5s  signal gorilla_rears  wait 1s
          move to (238, 113) over 0.15s
          signal gorilla_stomps
          spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
          spawn street_wave at self (-50, 47)
          wait 0.35s
          choose {
            { spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s
              spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s
              spawn sign at self (62, -62)  spawn sign at self (62, 21)  charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s  wait 3.4s }
            { spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s
              spawn sign at self (62, -62)  spawn sign at self (62, 21)  charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s  wait 3.4s
              spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s }
          }
          move to (230, 78) over 0.5s  signal gorilla_rears  wait 1s
          move to (238, 113) over 0.15s
          signal gorilla_stomps
          spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
          spawn street_wave at self (-50, 47)
          wait 0.35s
      } }
      { wait 1s  loop {
          choose {
            { spawn bounce_pipe(80, 45) at (-14, 120) }
            { spawn stuck_girder(20) at (225, 60)  wait 0.3s  spawn stuck_girder(74) at (225, 60) }
            { spawn rubble_at(0.7s) at (104, -14)  wait 0.55s  spawn rubble_at(0.7s) at (58, -14)  wait 0.55s  spawn rubble_at(1.1s) at (13, -14) }
            { spawn load at (90, -14) }
          }
          wait 3s
      } }
    }


    signal phase_over
    signal goes_berserk
    move to (238, 113) over 0.1s
    repeat 4 { move by (0, -5) over 0.1s  move by (0, 5) over 0.1s }
    race {
      { wait hp below 40 }
      { loop {
          choose {
            { signal gorilla_races  move to (262, 118) over 0.3s  charge 0.75s
              move to (96, 118) over 0.45s  wait 0.1s  move to (238, 113) over 0.6s
              spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s
              signal gorilla_leaps  move to (246, 70) over 0.3s  charge 0.75s
              fly (160, 36) (78, 50) speed 330
              wait 0.1s
              move to (230, 78) over 0.6s
              move to (238, 113) over 0.1s
              signal gorilla_stomps
              spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
              wait 0.3s }
            { signal gorilla_leaps  move to (246, 70) over 0.3s  charge 0.75s
              fly (160, 36) (78, 50) speed 330
              wait 0.1s
              move to (230, 78) over 0.6s
              move to (238, 113) over 0.1s
              signal gorilla_stomps
              spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
              wait 0.3s
              spawn sign at self (-89, 45)  move by (6, -4) over 0.4s  wait 0.45s  move by (-6, 4) over 0.2s  wait 0.6s
              signal gorilla_races  move to (262, 118) over 0.3s  charge 0.75s
              move to (96, 118) over 0.45s  wait 0.1s  move to (238, 113) over 0.6s }
          }
          spawn sign at self (62, -62)  spawn sign at self (62, 21)  charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s  wait 3.4s
          choose {
            { signal gorilla_races  move to (262, 118) over 0.3s  charge 0.75s
              move to (96, 118) over 0.45s  wait 0.1s  move to (238, 113) over 0.6s
              move to (230, 78) over 0.5s  signal gorilla_rears  wait 1s
              move to (238, 113) over 0.15s
              signal gorilla_stomps
              spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
              spawn street_wave at self (-50, 47)
              wait 0.35s }
            { move to (230, 78) over 0.5s  signal gorilla_rears  wait 1s
              move to (238, 113) over 0.15s
              signal gorilla_stomps
              spawn stomp_shots at self (-40, 46)  spawn stomp_rubble at self (0, 0)
              spawn street_wave at self (-50, 47)
              wait 0.35s
              signal gorilla_races  move to (262, 118) over 0.3s  charge 0.75s
              move to (96, 118) over 0.45s  wait 0.1s  move to (238, 113) over 0.6s }
          }
          spawn sign at self (62, -62)  spawn sign at self (62, 21)  charge 0.4s  spawn eye_shot at self (-26, -36)  move by (8, 0) over 0.2s  move by (-8, 0) over 0.2s  wait 3.4s
      } }
      { wait 0.6s  loop {
          choose {
            { spawn bounce_pipe(80, 45) at (-14, 120) }
            { spawn stuck_girder(20) at (225, 60)  wait 0.8s  spawn rubble_at(0.7s) at (48, -14) }
            { spawn rubble_at(0.7s) at (104, -14)  wait 0.55s  spawn rubble_at(0.7s) at (58, -14)  wait 0.55s  spawn rubble_at(1.1s) at (13, -14) }
          }
          wait 3s
      } }
    }


    signal phase_over
    signal boss_beaten
    signal street_breaks
    armor on
    move to (238, 113) over 0.4s
    repeat 6 { move by (-3, -3) over 0.1s  move by (3, 3) over 0.1s }
    move to (232, 126) over 0.3s
    wait 0.3s
    move by (0, 200) over 1.3s
    leave
  }
}

stage construction {
  floor 160


  scroll 110
  signal site_ahead
  at 0.8s spawn site_bomb_drone at (346, 66)
  at 1.2s spawn fence_panel(10.6s) at (345, 147)
  at 1.6s spawn fence_panel(10.2s) at (345, 147)
  at 2s   spawn fence_panel(9.8s) at (345, 147)
  at 2.6s spawn pipe_stack(9.2s) at (345, 154)
  at 3.2s spawn sand_mound at (345, 162)
  at 3.6s spawn fence_panel(8.2s) at (345, 147)
  at 4s   spawn fence_panel(7.8s) at (345, 147)
  at 4.6s spawn pipe_stack(7.2s) at (345, 154)
  at 5s   spawn sand_mound at (345, 162)
  at 5.6s spawn pipe_stack(6.2s) at (345, 154)
  at 401t spawn parked_digger at (347, 152)
  at 440t spawn parked_machines at (358, 151)
  scroll 90  wait 0.4s  scroll 70  wait 0.4s  scroll 50  wait 0.4s  scroll 30  wait 0.4s  scroll 15  wait 0.4s
  scroll 0  wait 0.2s


  signal gorilla_rises
  signal checkpoint
  spawn takeover_ball(155, 142, 6) at (172, 4, 1100)  wait 0.3s
  spawn takeover_ball(238, 142, 14) at (172, 4, 1100)  wait 0.3s
  spawn takeover_ball(326, 142, 76) at (172, 4, 1100)  wait 0.3s
  spawn takeover_ball(38, 142, 121) at (172, 4, 1100)  wait 0.3s
  spawn takeover_ball(232, 142, 101) at (172, 4, 1100)
  wait 57t
  spawn boss_gorilla at (262, 113, 34)
  wait clear
  wait 2s
}
