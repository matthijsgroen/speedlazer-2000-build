




enemy street_scout(y1, y2) {
  hp 1
  hitbox 6
  credits
  behaviour {
    parallel {
      { fly (290, y1) (225, y2) (160, y1) (95, y2) (30, y1) (-36, y2) speed 118  leave }
      { choose { { wait 0.6s  charge 0.5s  fire aimed speed 124 } { wait 1.2s  charge 0.5s  fire aimed speed 116 } { wait 1s } } }
    }
  }
  on death { score 100 }
}

enemy bomb_drone {
  hp 4
  hitbox 7
  behaviour { fly (270, 74) (200, 60) (130, 78) (60, 62) (-36, 74) speed 62  leave }
  on death { signal leaves_bomb  score 100 }
}

enemy kamikaze(x, y) {
  hp 1
  hitbox 6
  credits
  behaviour {
    move to (x, y) over 0.6s
    charge 0.5s
    move through player speed 225
    leave
  }
  on death { score 120 }
}

enemy chaser(y) {
  hp 1
  hitbox 6
  credits
  behaviour {
    move to (10, y) over 0.4s
    move to player y over 0.4s
    charge 0.5s
    move by (350, 0) speed 170
    leave
  }
  on death { score 120 }
}

enemy lookout {
  hp 6
  hitbox 7
  harmless
  spare
  behaviour {
    move to (276, 66) over 0.7s
    wait 0.6s
    move by (-8, 5) over 0.2s
    move to (380, 26) over 0.7s
    leave
  }
  on death { score 200 }
}



enemy street_turret {
  hp 12
  hitbox 13 13
  behaviour { ground on  wait 0.5s  loop { charge 0.5s  fire aimed speed 132  wait 0.25s  fire aimed speed 132  wait 0.6s } }
  on death { score 1500 }
}

enemy laser_tank(x, shots) {
  hp 84
  hitbox 27 20
  behaviour {
    move to (x, 135) over 1.2s
    repeat shots {
      track player from 172 to 236 over 0.7s
      parallel { { charge 1.15s } { track player from 172 to 236 over 0.65s } }
      beam 0.4s
      parallel { { wait 0.1s  charge 0.8s } { track player from 172 to 236 over 0.4s } }
      parallel { { beam 0.5s } { track player from 172 to 236 over 0.2s } }
      wait 0.2s
    }
    move by (-420, 0) speed 125
    leave
  }
  on death { score 600 }
}

enemy truck_rocket(ox, oy) {
  hp 2
  hitbox 6 3
  behaviour {
    move by (ox, oy) over 0.4s
    wait 0.15s
    move through player speed 230
    leave
  }
  on death { score 50 }
}

enemy round_rocket {
  hp 2
  hitbox 6 3
  behaviour {
    fly (190, 22) (90, 12) (22, 44) speed 190
    move to player y over 0.35s
    charge 0.5s
    move by (360, 0) speed 190
    leave
  }
  on death { score 80 }
}

enemy rocket_truck(x, salvos) {
  hp 60
  hitbox 28 16
  behaviour {
    move to (x, 146) over 1.2s
    repeat salvos {
      charge 0.6s
      spawn truck_rocket(-6, -46) at self (22, -4)  wait 0.2s
      spawn truck_rocket(-22, -30) at self (22, -4)  wait 0.2s
      spawn truck_rocket(-34, -62) at self (22, -4)  wait 0.3s
      spawn round_rocket at self (22, -4)  wait 0.5s
      spawn truck_rocket(-10, -80) at self (22, -4)
      wait 0.8s
    }
    move by (-420, 0) speed 125
    leave
  }
  on death { score 500 }
}



enemy metro_entrance {
  hp 99
  hitbox 21 24
  harmless
  spare
  behaviour { armor on  ground on }
}

enemy guarded_entrance {
  hp 99
  hitbox 21 24
  harmless
  spare
  behaviour { armor on  ground on  part street_turret_up at (0, -39) }
}

enemy low_house {
  hp 99
  hitbox 40 36
  harmless
  spare
  behaviour { armor on  ground on  part street_turret_up at (-18, -52) }
}

enemy hanging_turret {
  hp 12
  hitbox 13 13
  behaviour { ground on  wait 0.6s  loop { charge 0.5s  fire aimed speed 132  wait 0.25s  fire aimed speed 132  wait 2s } }
  on death { score 200 }
}

enemy street_turret_up {
  hp 12
  hitbox 13 13
  behaviour { wait 0.6s  loop { charge 0.5s  fire aimed speed 132  wait 0.25s  fire aimed speed 132  wait 1s } }
  on death { score 200 }
}

enemy parked_car {
  hp 7
  hitbox 21 9
  harmless
  spare
  behaviour { ground on }
  on death { score 30 }
}

enemy his_screen {
  hp 8
  hitbox 14 23
  harmless
  spare
  behaviour { ground on }
  on death { score 80 }
}

stage street_combat {
  floor 160
  signal in_the_street
  scroll 140  wait 0.3s  scroll 130  wait 0.3s  scroll 120

  race { {

  at 0.7s spawn parked_car at (350, 162)
  at 1.1s repeat 6 { spawn street_scout(60, 96) at (346, 60)   wait 15t }
  at 1.6s spawn his_screen at (350, 146)


  at 4.4s { signal ground_targets  spawn guarded_entrance at (350, 146) }
  at 6s   repeat 5 { spawn street_scout(44, 84) at (346, 44)   wait 15t }
  at 7s   spawn low_house at (390, 134)

  at 9.3s { signal checkpoint  spawn laser_tank(258, 2) at (384, 135) }
  at 11.4s repeat 4 { spawn kamikaze(276, 52) at (346, 52)   wait 12t   spawn kamikaze(284, 104) at (346, 104)   wait 12t }
  at 13.4s spawn guarded_entrance at (350, 146)
  at 14s   repeat 5 { spawn street_scout(110, 62) at (346, 110)   wait 14t }
  at 15.4s spawn guarded_entrance at (350, 146)
  at 16.2s repeat 6 { spawn street_scout(90, 40) at (346, 90)   wait 14t }
  at 17.2s spawn low_house at (390, 134)
  at 18s   spawn street_turret at (350, 153)

  at 20.6s spawn rocket_truck(262, 2) at (382, 146)
  at 21.8s repeat 5 { spawn street_scout(50, 100) at (346, 50)   wait 14t }
  at 22.8s spawn low_house at (390, 134)
  at 23s   repeat 3 { spawn kamikaze(284, 40) at (346, 40)   wait 12t   spawn kamikaze(284, 118) at (346, 118)   wait 12t }


  at 25.2s signal checkpoint
  at 25.8s spawn hanging_turret at (350, 37)
  at 27.2s repeat 6 { spawn street_scout(84, 116) at (346, 84)   wait 14t }
  at 28.6s spawn hanging_turret at (350, 37)
  at 28.8s spawn guarded_entrance at (350, 146)
  at 30s   spawn laser_tank(254, 1) at (384, 135)
  at 30.8s repeat 6 { spawn street_scout(40, 70) at (346, 40)   wait 13t }
  at 31.6s spawn hanging_turret at (350, 37)
  at 32.4s repeat 4 { spawn kamikaze(280, 54) at (346, 54)   wait 12t   spawn kamikaze(286, 110) at (346, 110)   wait 12t }
  at 34s   spawn hanging_turret at (350, 37)
  at 34.6s spawn guarded_entrance at (350, 146)
  at 35.4s signal checkpoint
  at 35.6s spawn street_turret at (350, 153)
  at 35.9s spawn his_screen at (390, 146)
  at 36.8s spawn rocket_truck(266, 2) at (382, 146)
  at 37.4s spawn hanging_turret at (350, 37)
  at 38.4s repeat 5 { spawn street_scout(50, 78) at (346, 50)   wait 14t }
  at 41s   spawn guarded_entrance at (350, 146)
  at 42s   repeat 4 { spawn kamikaze(284, 44) at (346, 44)   wait 11t   spawn kamikaze(284, 100) at (346, 100)   wait 11t }
  at 42.8s spawn hanging_turret at (350, 37)


  at 44.2s repeat 5 { spawn street_scout(96, 60) at (346, 96)   wait 13t }
  at 46s signal checkpoint
  at 46.1s spawn bomb_drone at (346, 66)
  at 46.2s spawn laser_tank(248, 2) at (384, 135)
  at 46.8s repeat 6 { spawn street_scout(46, 74) at (346, 46)   wait 14t }
  at 48.4s spawn low_house at (390, 134)
  at 49.2s spawn street_turret at (350, 153)
  at 49.4s repeat 5 { spawn kamikaze(284, 110) at (346, 110)   wait 12t }
  at 50.8s repeat 4 { spawn kamikaze(284, 40) at (346, 40)   wait 12t   spawn kamikaze(284, 90) at (346, 90)   wait 12t }
  at 52.8s repeat 6 { spawn street_scout(40, 96) at (346, 40)   wait 13t }
  at 53.2s spawn guarded_entrance at (350, 146)
  at 54.4s spawn rocket_truck(268, 1) at (382, 146)
  at 55.6s repeat 5 { spawn street_scout(80, 40) at (346, 80)   wait 14t }
  at 56s   spawn low_house at (390, 134)
  at 57s   spawn street_turret at (350, 153)


  at 58.6s signal checkpoint
  at 59s   spawn laser_tank(204, 1) at (384, 135)
  at 59.8s spawn rocket_truck(284, 2) at (382, 146)
  at 60.6s spawn low_house at (390, 134)
  at 62s repeat 5 { spawn kamikaze(284, 40) at (346, 40)   wait 12t }
  at 62.4s spawn guarded_entrance at (350, 146)
  at 63.4s repeat 6 { spawn street_scout(58, 104) at (346, 58)   wait 13t }
  at 65.4s spawn metro_entrance at (350, 146)
  at 65.9s repeat 5 { spawn kamikaze(276, 70) at (346, 70)   wait 12t }

  } {

    loop { wait player behind 64 for 2s  spawn chaser(90) at (-14, 90)  wait 4s }
  } }


  at 67.7s spawn lookout at (346, 52)
  at 68.4s scroll 115
  at 69.4s scroll 110
  at 70s   wait 1t
}
