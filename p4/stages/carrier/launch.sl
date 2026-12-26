







enemy target(ox, oy, bx, by, stay) {
  hp 6
  hitbox 8
  harmless
  behaviour {
    move by (ox, oy) over 1.2s
    wait stay
    move by (bx, by) over 0.8s
    leave
  }
  on death { score 50 }
}

enemy chopper {
  hp 9
  hitbox 10
  harmless
  behaviour {
    wait 7.65s
    part target(-50, 40, 50, -40, 4s) at (0, 8, -60)
    part target(-85, 40, 85, -40, 4s) at (0, 8, -60)
    part target(-120, 40, 120, -40, 4s) at (0, 8, -60)
    wait 6s
    part target(-40, 10, 40, -10, 5.2s) at (0, 8, -60)
    part target(-65, 22, 65, -22, 5.2s) at (0, 8, -60)
    part target(-90, 34, 90, -34, 5.2s) at (0, 8, -60)
    part target(-115, 46, 115, -46, 5.2s) at (0, 8, -60)
    wait 1.4s
    move by (0, 45) over 1.7s   move by (0, -60) over 2.2s   move by (0, 40) over 1.9s
    move to (140, 26, 60) over 1.5s
    wait 2.7s
    signal chopper_hit
    move by (-10, 8) over 0.35s
    spawn pilot at self (4, 6)
    move by (18, 6) over 0.45s   move by (6, -16) over 0.4s
    spawn pilot at self (4, 6)
    move by (-12, -6) over 0.5s
    wait 0.8s
    spawn stolen_chopper at self (0, 0)
    leave
  }
}



enemy tagged_drone {
  hp 1
  hitbox 1
  harmless
  behaviour { move by (30, -50, 260) over 1.4s  leave }
}

enemy friendly_drone(y1, y2) {
  hp 3
  hitbox 8
  harmless
  behaviour {
    fly (290, y1) (225, y2) (160, y1) (95, y2) (30, y1) (-36, y2) speed 88
    leave
  }
  on death { score 100  spawn tagged_drone at self (0, 0) }
}

enemy turning_drone(y1, y2, stay) {
  hp 3
  hitbox 8
  harmless
  behaviour {
    parallel {
      { fly (290, y1) (225, y2) (160, y1) (95, y2) speed 62 }
      { wait stay  spawn turned at self (0, 0)  leave }
    }
  }
  on death { score 100  spawn tagged_drone at self (0, 0) }
}



enemy turned {
  hp 1
  hitbox 6
  harmless
  behaviour {
    move by (18, -8) over 0.5s   move by (12, 10) over 1s
    spawn traitor at self (0, 0)
    leave
  }
  on death { score 100 }
}

enemy traitor {
  hp 1
  hitbox 6
  credits
  behaviour {
    charge 0.5s
    fire aimed speed 76
    wait 0.3s
    move through player speed 95
    leave
  }
  on death { score 100 }
}



enemy commander_visit {
  hp 99
  hitbox 10
  harmless
  behaviour {
    move to (276, 8, 110) over 1.2s
    charge 0.4s
    spawn takeover_ball at self (-24, 0)   wait 0.25s
    spawn takeover_ball at self (-24, 0)
    move by (-8, 8) over 2s
    charge 0.95s
    signal laughs
    move by (6, -6) over 0.9s
    move by (110, -14, 60) over 1.1s
    leave
  }
}

enemy takeover_ball {
  hp 9
  hitbox 4
  harmless
  behaviour { move to (140, 26, 60) over 0.7s  leave }
}

enemy pilot {
  hp 9
  hitbox 4
  harmless
  spare
  behaviour { move by (-8, 16) over 0.5s   move by (-75, 112) over 5s   leave }
}

enemy stolen_chopper {
  hp 9
  hitbox 10
  harmless
  behaviour { move by (-8, 4) over 0.4s   move by (240, -20) over 1.7s   leave }
}

enemy gunship_muzzle {
  hp 1
  hitbox 1
  harmless
  behaviour { fire aimed speed 82  leave }
}

enemy gunship {
  hp 40
  hitbox 21 6
  behaviour {
    parallel {
      { fly (262, 60) (232, 40) (250, 84) (216, 104) (246, 70) (226, 34) (256, 52) (300, 24) (380, 10) speed 42  leave }
      { wait 2.6s  repeat 4 { charge 0.5s  repeat 3 { spawn gunship_muzzle at self (-31, 5)  wait 10t }  wait 2.1s } }
      { wait 4s  repeat 3 { spawn missile at self (-4, 12)  wait 3.1s } }
    }
  }
  on death { score 500  spawn falling_chopper at self (0, 0) }
}

enemy falling_chopper {
  hp 1
  hitbox 10
  harmless
  behaviour {
    move by (-14, 14) over 0.5s   move by (-30, 48) over 0.8s   move by (-30, 82) over 0.9s
    leave
  }
}

enemy missile {
  hp 2
  hitbox 6 3
  behaviour {
    move by (-34, 0) over 0.6s
    wait 0.7s
    move through player speed 150
    leave
  }
  on death { score 50 }
}

enemy scout(y1, y2, shoot) {
  hp 1
  hitbox 6
  credits
  behaviour {
    parallel {
      { fly (290, y1) (225, y2) (160, y1) (95, y2) (30, y1) (-36, y2) speed 92  leave }
      { wait shoot  charge 0.5s  fire aimed speed 76 }
    }
  }
  on death { score 100 }
}

enemy diver(x1, x2) {
  hp 1
  hitbox 6
  credits
  behaviour {
    fly (x1, 30) (x2, 90) (160, 125) (250, 100) (356, 60) speed 105
    leave
  }
  on death { score 100 }
}

stage carrier_launch {
  floor 91
  weapons off
  signal launch
  spawn chopper at (285, 45, 60)
  wait 0.8s
  signal rookie
  wait 1.1s
  signal catapult
  scroll 10  wait 0.2s  scroll 25  wait 0.2s  scroll 45  wait 0.2s  scroll 70  wait 0.2s  scroll 100  wait 0.2s  scroll 135  wait 0.2s
  scroll 175  wait 0.2s  scroll 215  wait 0.2s  scroll 255  wait 0.2s  scroll 290  wait 0.2s  scroll 320  wait 0.3s
  floor 145
  weapons on
  scroll 280  wait 0.4s  scroll 235  wait 0.5s  scroll 190  wait 0.5s  scroll 150

  at 6.95s signal steer
  at 8.15s signal targets
  at 14.15s signal keep_hitting

  at 20.75s {
    signal checkpoint
    signal drones
  }
  at 20.95s repeat 4 { spawn friendly_drone(50, 80) at (346, 50)   wait 0.45s }
  at 22.65s {
    signal takeover
    spawn commander_visit at (358, -10, 110)
  }
  at 25.25s { spawn turning_drone(50, 75, 2.3s) at (346, 50)   spawn turning_drone(115, 95, 2.3s) at (346, 115) }
  at 25.7s { spawn turning_drone(50, 75, 1.85s) at (346, 50)   spawn turning_drone(115, 95, 1.85s) at (346, 115) }
  at 26.15s { spawn turning_drone(50, 75, 1.4s) at (346, 50)   spawn turning_drone(115, 95, 1.4s) at (346, 115) }

  at 27.55s signal betrayal
  at 27.95s {
    signal checkpoint
    signal pull_up
  }
  at 28.65s spawn missile at (346, 100)
  at 30.05s signal panic

  at 31.75s repeat 2 { spawn scout(45, 75, 1.3s) at (346, 45)   wait 0.45s   spawn scout(45, 75, 9s) at (346, 45)   wait 0.45s }
  at 34.25s signal waves
  repeat 2 { spawn scout(120, 90, 1.5s) at (346, 120)   wait 0.45s   spawn scout(120, 90, 9s) at (346, 120)   wait 0.45s }
  at 36.75s { spawn missile at (346, 60)   wait 0.6s   spawn missile at (346, 110) }
  at 38.25s repeat 4 { spawn diver(270, 200) at (285, -20)   wait 0.45s }
  at 40.75s {
    signal silence
    repeat 2 {
      spawn scout(40, 65, 1.2s) at (346, 40)   spawn scout(130, 100, 9s) at (346, 130)   wait 0.5s
      spawn scout(40, 65, 9s) at (346, 40)   spawn scout(130, 100, 1.6s) at (346, 130)   wait 0.5s
    }
  }
  at 43.55s {
    signal chopper_back
    spawn gunship at (350, 40)
  }
  wait clear
  wait 1.5s
}
