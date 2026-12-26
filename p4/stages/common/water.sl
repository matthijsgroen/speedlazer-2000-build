



enemy scout_wave(y1, y2) {
  hp 1
  hitbox 6
  credits
  behaviour {
    parallel {
      { fly (290, y1) (225, y2) (160, y1) (95, y2) (30, y1) (-36, y2) speed 104  leave }
      { choose { { wait 1.1s  charge 0.5s  fire aimed speed 82 } { wait 1s } { wait 1s } } }
    }
  }
  on death { score 100 }
}



enemy flak {
  hp 1
  hitbox 3
  behaviour {
    move to player over 1.3s
    charge 0.4s
    blast 16
    leave
  }
  on death { score 10 }
}

enemy patrol_boat {
  hp 22
  hitbox 37 13
  behaviour {
    parallel {
      { move to (-65, 136) speed 38  leave }
      { wait 2.45s  repeat 3 { charge 0.7s  spawn flak at self (-44, -14)  wait 1.7s } }
      { wait blasted  score 500  spawn boat_wreck at self (0, 0)  leave }
    }
  }
  on death { score 300  spawn boat_wreck at self (0, 0) }
}

enemy boat_wreck {
  hp 1
  hitbox 9
  harmless
  behaviour { charge 4t  move by (-24, 64) over 2.4s  leave }
}



enemy sub {
  hp 5
  hitbox 15 13
  behaviour {
    move by (-14, -51) over 0.9s
    charge 1.2s
    spawn torpedo at self (0, 22)
    wait 0.4s
    move by (-10, 58) over 0.8s
    leave
  }
  on death { score 200 }
}

enemy torpedo {
  hp 2
  hitbox 4 6
  behaviour {
    move to player x over 1.5s
    charge 0.5s
    blast 12
    move by (0, -185) speed 200
    leave
  }
  on death { score 100 }
}
