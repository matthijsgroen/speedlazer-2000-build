





enemy sky_scout(y1, y2) {
  hp 1
  hitbox 6
  credits
  behaviour {
    parallel {
      { fly (290, y1) (225, y2) (160, y1) (95, y2) (30, y1) (-36, y2) speed 112  leave }
      { choose { { wait 1s  charge 0.5s  fire aimed speed 82 } { wait 1s } { wait 1s } } }
    }
  }
  on death { score 100 }
}

enemy rising_scout(x, y) {
  hp 1
  hitbox 6
  credits
  behaviour {
    fly (x, 150) (x, y) (150, 40) (60, 70) (-36, 50) speed 118
    leave
  }
  on death { score 100 }
}

enemy drone_shield {
  hp 60
  hitbox 4 7
  behaviour { loop { wait 0.25s  move to player y within 8 over 0.4s } }
  on death { score 50 }
}

enemy shield_drone(x, y) {
  hp 12
  hitbox 10 9
  behaviour {
    part drone_shield at (-14, 0)
    move to (x, y) over 1s
    parallel {
      { repeat 2 { move by (0, -12) over 0.8s  move by (0, 12) over 0.8s } }
      { repeat 2 { wait 0.5s  charge 0.5s  fire aimed speed 88  wait 0.6s } }
    }
    charge 0.6s
    move by (-340, 0) speed 190
    leave
  }
  on death { score 250 }
}



enemy loose_crate {
  hp 4
  hitbox 6
  harmless
  spare
  behaviour { ground on }
  on death { score 20 }
}

enemy crate_stack {
  hp 4
  hitbox 6
  harmless
  spare
  behaviour { ground on  part loose_crate at (0, -12)  part loose_crate at (0, -24) }
  on death { score 60 }
}

enemy roof_sign {
  hp 6
  hitbox 13 7
  harmless
  spare
  behaviour { ground on }
  on death { score 50 }
}

enemy stray_drone(x, y) {
  hp 14
  hitbox 10 9
  harmless
  spare
  behaviour {
    move to (x, y) over 1s
    move by (-8, 5) over 0.4s
    move by (4, -7) over 0.4s
    move to (380, 24) speed 130
    leave
  }
  on death { score 150 }
}



enemy roof {
  hp 99
  hitbox 34 60
  behaviour { armor on  ground on }
}

enemy roof_gun {
  hp 14
  hitbox 11 7
  behaviour { wait 0.35s  charge 0.6s  fire aimed speed 84  wait 0.5s  charge 0.5s  fire aimed speed 84 }
  on death { score 200 }
}

enemy armed_roof {
  hp 99
  hitbox 34 60
  behaviour { armor on  ground on  part roof_gun at (4, -66) }
}



enemy sky_muzzle {
  hp 1
  hitbox 1
  harmless
  behaviour { fire aimed speed 88  leave }
}

enemy sky_missile {
  hp 2
  hitbox 6 3
  behaviour {
    move by (-30, 0) over 0.5s
    wait 0.6s
    move through player speed 156
    leave
  }
  on death { score 50 }
}

enemy sky_chopper(y1, y2) {
  hp 85
  hitbox 21 6
  behaviour {
    parallel {
      { fly (256, y1) (232, y2) (262, y1) (226, y2) (250, y1) (300, 24) (380, 10) speed 44  leave }
      { wait 1.9s  repeat 3 { charge 0.5s  repeat 3 { spawn sky_muzzle at self (-31, 5)  wait 9t }  wait 1.5s } }
      { wait 3.4s  repeat 2 { spawn sky_missile at self (-4, 12)  wait 2.6s } }
    }
  }
  on death { score 500  spawn sky_wreck at self (0, 0) }
}

enemy sky_wreck {
  hp 1
  hitbox 10
  harmless
  behaviour { move by (-14, 14) over 0.5s  move by (-30, 48) over 0.8s  move by (-30, 82) over 0.9s  leave }
}



enemy hunted_rocket(ox, oy) {
  hp 2
  hitbox 6 3
  behaviour {
    move by (ox, oy) over 0.25s
    wait 0.5s
    move by (-50, 0) over 0.5s
    move by (-350, 0) speed 188
    leave
  }
  on death { score 10 }
}

enemy hunted_aimed_rocket(oy) {
  hp 2
  hitbox 6 3
  behaviour {
    move by (-10, oy) over 0.25s
    wait 0.5s
    move through player speed 160
    leave
  }
  on death { score 10 }
}

enemy boss_hunted {
  boss
  hp 520
  hitbox 18 15
  behaviour {
    armor on
    move by (-20, -90) over 1s
    move to (250, 64, 0) over 0.9s
    signal laughs
    armor off


    race {
      { wait hp below 230 }
      { loop {
          race {
            { fly (224, 60) (262, 42) (284, 74) (230, 96) (250, 40) speed 92 }
            { loop {
                spawn hunted_rocket(-10, -16) at self (-20, 0)  spawn hunted_rocket(-10, 16) at self (-20, 0)
                wait 1s
                spawn hunted_aimed_rocket(-16) at self (-20, 0)  spawn hunted_aimed_rocket(16) at self (-20, 0)
                wait 1.1s
            } }
          }
          choose { { spawn roof at (393, 176) } { spawn roof at (393, 164) } }
          repeat 2 { charge 0.4s  fire at 160 speed 112  fire at 172 speed 112  fire at 184 speed 112  fire at 196 speed 112  move by (0, 14) over 0.3s  move by (0, -14) over 0.3s }
          move to (262, 176, 240) over 0.8s
          choose {
            { move to (96, 176, 240) over 1.1s   move to (112, 34, 160) over 0.7s   move to (226, 40, 0) over 0.6s }
            { move to (180, 176, 240) over 0.8s  move to (200, 90, 160) over 0.5s   move to (270, 92, 0) over 0.6s }
          }
      } }
    }


    signal phase_over
    signal laughs
    race {
      { wait hp below 40 }
      { loop {
          race {
            { fly (236, 88) (282, 60) (240, 34) (206, 62) (262, 104) (250, 60) speed 118 }
            { loop {
                spawn hunted_aimed_rocket(-20) at self (-20, 0)  spawn hunted_aimed_rocket(20) at self (-20, 0)
                wait 0.9s
                fire at 165 speed 120  fire at 180 speed 120  fire at 195 speed 120
                wait 0.8s
            } }
          }
          choose { { spawn armed_roof at (393, 176) } { spawn roof at (393, 164) } }
          choose {
            { repeat 3 { fire aimed speed 130  wait 0.15s  fire aimed speed 130  wait 0.35s } }
            { move to (262, 60) speed 130
              spawn hunted_rocket(0, -40) at self (-20, 0)  spawn hunted_rocket(0, -20) at self (-20, 0)  spawn hunted_rocket(0, 40) at self (-20, 0)  spawn hunted_rocket(0, 60) at self (-20, 0)
              wait 1.4s }
          }
      } }
    }


    signal phase_over
    signal into_the_tower
    armor on
    move to (236, 44, 300) over 1.2s
    move to (185, 62, 1050) over 4.4s
    leave
  }
}

stage city {
  floor 138
  scroll 50
  signal over_the_roofs


  at 1t {
    scroll 62  wait 6t  scroll 80  wait 6t
    spawn stray_drone(236, 74) at (262, 190)
    scroll 100  wait 6t  scroll 120  wait 1t
    spawn roof_sign at (350, 49)
    wait 5t  scroll 138  wait 6t  scroll 150  wait 5t
    spawn loose_crate at (350, 54)
    wait 8t
    spawn roof_sign at (350, 43)
    wait 18t
    wait 5t
    dock (150, 110)
    wait 27t
    spawn crate_stack at (350, 110)
    wait 11t  scroll 142  wait 7t  scroll 130  wait 7t
    spawn stray_drone(262, 66) at (300, 190)
    scroll 120  wait 7t  scroll 109  wait 7t  scroll 98  wait 7t  scroll 88  wait 7t  scroll 78  wait 7t  scroll 69  wait 7t
    scroll 59  wait 7t  scroll 50  wait 7t  scroll 42  wait 7t  scroll 34  wait 7t  signal clamp  scroll 26  wait 7t  scroll 19  wait 7t
    scroll 12  wait 7t  scroll 6  wait 7t  scroll 0  wait 60t
    dock off
    wait 6t  scroll 6  wait 7t  scroll 14  wait 7t  scroll 24  wait 7t  scroll 36  wait 7t  scroll 50  wait 7t  scroll 65  wait 7t
    scroll 81  wait 7t  scroll 97  wait 7t  scroll 112  wait 7t  scroll 125  wait 7t  scroll 136  wait 7t  scroll 144  wait 7t
    scroll 150
  }
  at 5.5s repeat 6 { spawn sky_scout(46, 84) at (346, 46)   wait 17t }
  at 7.4s { signal climb  floor 152 }


  at 8.4s spawn shield_drone(232, 74) at (346, 74)
  at 12.4s spawn roof at (393, 180)
  at 13s repeat 5 { spawn rising_scout(250, 60) at (250, 190)   wait 16t }
  at 15.6s {
    spawn shield_drone(246, 44) at (346, 44)   wait 0.4s
    spawn shield_drone(216, 96) at (346, 96)
  }
  at 19s spawn roof at (393, 170)
  at 20s repeat 6 { spawn sky_scout(36, 66) at (346, 36)   wait 17t }
  at 21.6s spawn armed_roof at (393, 182)
  at 23.6s spawn shield_drone(224, 60) at (346, 60)


  at 26.5s { signal checkpoint  signal choppers }
  at 26.6s spawn sky_chopper(56, 88) at (370, 56)
  at 28.2s spawn roof at (393, 176)
  at 30.4s repeat 5 { spawn rising_scout(210, 40) at (210, 190)   wait 16t }
  at 32.2s spawn armed_roof at (393, 178)
  at 34.2s repeat 6 { spawn sky_scout(84, 46) at (346, 84)   wait 17t }
  at 36.4s {
    spawn shield_drone(250, 40) at (346, 40)   wait 0.5s
    spawn shield_drone(214, 84) at (346, 84)
  }
  at 39.8s spawn armed_roof at (393, 170)
  at 41.4s repeat 6 { spawn sky_scout(30, 58) at (346, 30)   wait 17t }


  at 44s signal checkpoint
  at 44.2s spawn sky_chopper(40, 72) at (370, 40)
  at 46.6s spawn shield_drone(210, 104) at (346, 104)
  at 49s spawn roof at (393, 168)
  at 50.4s repeat 5 { spawn rising_scout(260, 76) at (260, 190)   wait 16t }
  at 52.4s {
    spawn shield_drone(252, 34) at (346, 34)   wait 0.4s
    spawn shield_drone(216, 68) at (346, 68)   wait 0.4s
    spawn shield_drone(252, 102) at (346, 102)
  }
  at 55.6s spawn armed_roof at (393, 180)
  at 57s repeat 6 { spawn sky_scout(50, 90) at (346, 50)   wait 17t }
  at 59.4s spawn sky_chopper(70, 36) at (370, 70)
  at 61.6s spawn armed_roof at (393, 172)
  at 63s repeat 5 { spawn rising_scout(230, 50) at (230, 190)   wait 16t }


  at 66.5s { signal checkpoint  signal he_returns }
  wait 1.4s
  spawn boss_hunted at (300, 176, 240)
  wait clear


  wait 0.3s
  signal no_way_in
  signal checkpoint
  wait 0.9s
  signal to_the_street
  wait 0.7s
  repeat 5 { spawn rising_scout(240, 60) at (240, 190)   wait 16t }
  wait 1s
  spawn shield_drone(230, 70) at (346, 70)
  wait 2s
  repeat 6 { spawn sky_scout(60, 100) at (346, 60)   wait 17t }
  wait 1.4s
  spawn shield_drone(244, 50) at (346, 50)
  wait 0.5s
  spawn shield_drone(214, 100) at (346, 100)
  wait 1.6s
  floor 145
  repeat 6 { spawn sky_scout(40, 80) at (346, 40)   wait 17t }
  wait 3s
}
