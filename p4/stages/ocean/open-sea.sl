





enemy scout_loop {
  hp 1
  hitbox 6
  credits
  behaviour {
    parallel {
      { fly (260, 104) (160, 108) (112, 78) (150, 34) (248, 30) (286, 62) (200, 74) (90, 58) (-36, 34) speed 128  leave }
      { choose { { wait 2.4s  charge 0.5s  fire aimed speed 82 } { wait 1s } { wait 1s } } }
    }
  }
  on death { score 100 }
}

enemy scout_fall {
  hp 1
  hitbox 6
  credits
  behaviour { fly (160, 24) (215, 44) (258, 72) (170, 80) (60, 62) (-36, 45) speed 112  leave }
  on death { score 100 }
}

enemy scout_rise {
  hp 1
  hitbox 6
  credits
  behaviour { fly (176, 124) (225, 116) (290, 98) (250, 70) (160, 82) (60, 100) (-36, 112) speed 112  leave }
  on death { score 100 }
}

enemy scout_dash(y1, y2) {
  hp 1
  hitbox 6
  credits
  behaviour {
    move to (150, y2) speed 170
    choose { { charge 0.5s  fire aimed speed 82 } { wait 0.5s } }
    fly (190, y1) (260, y1) (356, y2) speed 150
    leave
  }
  on death { score 100 }
}

enemy scout_power {
  hp 1
  hitbox 6
  behaviour { fly (270, 40) (200, 100) (140, 60) (200, 28) (262, 80) (170, 112) (60, 70) (-36, 60) speed 116  leave }
  on death { score 100 }
}



enemy scout_glide(y1, y2) {
  hp 1
  hitbox 6
  behaviour {
    parallel {
      { fly (262, y1) (186, y2) (110, y1) (34, y2) (-36, y1) speed 74  leave }
      { choose { { wait 1.8s  charge 0.6s  fire aimed speed 70 } { wait 1s } { wait 1s } { wait 1s } } }
    }
  }
  on death { score 100 }
}

enemy scout_ring {
  hp 1
  hitbox 6
  credits
  behaviour { fly (262, 58) (196, 92) (140, 68) (176, 34) (236, 54) (200, 98) (110, 90) (30, 62) (-36, 48) speed 92  leave }
  on death { score 100 }
}



enemy called_scout {
  hp 1
  hitbox 6
  behaviour {
    move by (0, -46) over 0.45s
    fly (232, 40) (180, 34) (112, 50) (150, 88) (90, 104) (-36, 84) speed 120
    leave
  }
  on death { score 50 }
}

enemy ship_radar {
  hp 100
  hitbox 13 12
  behaviour {
    wait 2.6s
    loop {
      charge 0.4s
      signal hatch_1  wait 0.3s  spawn called_scout at self (30, 44)
      signal hatch_3  wait 0.3s  spawn called_scout at self (61, 44)
      wait 2.8s
      charge 0.4s
      signal hatch_2  wait 0.3s  spawn called_scout at self (45, 44)
      signal hatch_4  wait 0.3s  spawn called_scout at self (79, 44)
      wait 2.8s
    }
  }
  on death { score 400  signal radar_out }
}

enemy ship_muzzle {
  hp 1
  hitbox 1
  harmless
  behaviour {
    race { { move through player speed 2820 } { wait 1t } }
    fire aimed speed 72
    leave
  }
}

enemy ship_shell {
  hp 1
  hitbox 1
  harmless
  behaviour {
    race { { move through player speed 2820 } { wait 1t } }
    spawn flak at self (0, 0)
    leave
  }
}

enemy ship_gun {
  hp 150
  hitbox 17 10
  behaviour {
    wait 2.8s
    loop {
      charge 0.6s   spawn ship_shell at self (0, 0)   wait 0.9s
      charge 0.4s   repeat 3 { spawn ship_muzzle at self (0, 0)  wait 14t }
      wait 1.5s
    }
  }
  on death { score 600  signal gun_out }
}

enemy ship_tower {
  hp 1
  hitbox 19 14
  behaviour {
    armor on
    move by (0, -80) over 2.4s
    wait blasted
    wait 1.2s
    leave
  }
}

enemy drone_ship {
  hp 90
  hitbox 104 9
  behaviour {
    armor on
    part ship_gun at (-55.4, -25.3)
    part ship_radar at (2, -50.2)
    spawn ship_tower at self (0, -22.6)
    move by (0, -80) over 2.4s
    signal ship_up
    race {
      { wait parts clear  score 1500  signal ship_sinks }
      { wait 45s }
    }
    blast 9
    signal bay_ahead
    wait 1.2s
    move by (-4, 17) over 1.4s
    move by (-90, 14) over 2s
    move by (-300, 53) over 3.6s
    leave
  }
}

stage open_sea {
  floor 145
  scroll 160
  signal open_water

  wait 0.4s  scroll 175  wait 0.4s  scroll 190

  at 1s repeat 6 { spawn scout_wave(42, 78) at (346, 42)   wait 0.3s }
  at 4.2s repeat 6 { spawn scout_wave(112, 78) at (346, 112)   wait 0.3s }
  at 8s repeat 6 { spawn scout_loop at (346, 90)   wait 0.3s }
  at 12.6s repeat 5 { spawn scout_fall at (150, -16)   wait 0.3s }
  at 15s repeat 5 { spawn scout_rise at (150, 172)   wait 0.3s }

  at 18.35s spawn patrol_boat at (383.9, 136)
  at 19.4s {
    signal checkpoint
    signal boats
  }
  at 21.4s repeat 6 { spawn scout_wave(36, 62) at (346, 36)   wait 0.3s }
  at 24.55s spawn patrol_boat at (383.9, 136)
  at 26.6s repeat 5 { spawn scout_dash(34, 62) at (346, 40)   wait 0.35s }
  at 31s repeat 5 { spawn scout_power at (346, 60)   wait 0.3s }

  at 36s {
    signal checkpoint
    signal under_water
    spawn sub at (270, 187)
  }
  at 39s spawn sub at (150, 187)
  at 39.75s spawn patrol_boat at (383.9, 136)
  at 40s repeat 6 { spawn scout_wave(48, 90) at (346, 48)   wait 0.3s }
  at 45s spawn sub at (300, 187)
  at 47.95s spawn sub at (230, 187)
  at 48s repeat 5 { spawn scout_fall at (150, -16)   wait 0.3s }

  at 53s {
    signal checkpoint
    signal mixed
  }
  at 53.2s repeat 8 { spawn scout_wave(106, 86) at (346, 106)   wait 0.3s }
  at 57.35s spawn patrol_boat at (383.9, 136)
  at 59.2s repeat 8 { spawn scout_loop at (346, 90)   wait 0.3s }
  at 64.4s spawn sub at (255, 187)
  at 65.6s repeat 5 { spawn scout_dash(110, 84) at (346, 100)   wait 0.35s }

  at 71s {
    signal checkpoint
    signal big_one
  }
  wait 0.8s
  spawn drone_ship at (230, 221.4)
  wait 6s
  wait clear

  signal checkpoint
  wait 0.9s
  repeat 3 { spawn scout_glide(48, 74) at (346, 60)   wait 0.55s }
  wait 8.2s
  repeat 5 { spawn scout_ring at (346, 70)   wait 0.7s }
  wait 9.3s
  repeat 3 { spawn scout_glide(96, 66) at (346, 84)   wait 0.55s }
  wait 9.2s
  signal bay_near
  wait 0.4s
  repeat 3 { spawn scout_glide(42, 60) at (346, 50)   wait 0.55s }
  wait 1.6s
  repeat 5 { spawn scout_ring at (346, 70)   wait 0.7s }
  wait 4.4s
  scroll 180  wait 0.7s  scroll 170  wait 0.7s  scroll 160  wait 0.7s  scroll 150
}
