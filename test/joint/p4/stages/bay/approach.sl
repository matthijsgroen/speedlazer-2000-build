



enemy jump_mine(tx, ty) {
  hp 3
  hitbox 6
  behaviour {
    move to (tx, 168) speed 125
    move to (tx, ty) over 0.7s
    move by (-8, 0) over 0.8s
    charge 1s
    fire at 0 speed 94    fire at 90 speed 94    fire at 180 speed 94    fire at 270 speed 94
    leave
  }
  on death { score 20 }
}

stage bay_approach {
  scroll 150
  wait 2s


  spawn jump_mine(128, 40) at (-36, 168)   wait 0.1s
  spawn jump_mine(224, 94) at (-36, 168)   wait 0.1s
  spawn jump_mine(160, 112) at (-36, 168)  wait 0.1s
  spawn jump_mine(288, 58) at (-36, 168)   wait 0.1s
  spawn jump_mine(192, 22) at (-36, 168)   wait 0.1s
  spawn jump_mine(256, 112) at (-36, 168)  wait 0.1s
  spawn jump_mine(96, 76) at (-36, 168)
  wait 4.4s


  spawn jump_mine(224, 58) at (356, 168)   wait 0.1s
  spawn jump_mine(96, 112) at (356, 168)   wait 0.1s
  spawn jump_mine(288, 22) at (356, 168)   wait 0.1s
  spawn jump_mine(160, 40) at (356, 168)   wait 0.1s
  spawn jump_mine(192, 94) at (356, 168)   wait 0.1s
  spawn jump_mine(128, 76) at (356, 168)   wait 0.1s
  spawn jump_mine(256, 76) at (356, 168)   wait 0.1s
  spawn jump_mine(288, 112) at (356, 168)
  wait 4.2s


  scroll 130  wait 0.3s  scroll 110  signal bridge_in_sight  wait 0.3s  scroll 90  wait 0.3s  scroll 75  wait 0.3s
  scroll 62
  spawn rocket(-20, 0) at (345, 40)   wait 0.15s
  spawn rocket(-20, 0) at (345, 58)   wait 0.15s
  spawn rocket(-20, 0) at (345, 76)
  wait 1.6s
  spawn rocket(-20, 0) at (345, 130)  wait 0.15s
  spawn rocket(-20, 0) at (345, 112)  wait 0.15s
  spawn rocket(-20, 0) at (345, 94)
  wait 1.7s
  scroll 54  wait 0.5s  scroll 46  wait 0.5s  scroll 38  wait 0.5s  scroll 30  wait 0.6s
  scroll 22  wait 0.5s  scroll 14  wait 0.4s  scroll 7   wait 0.3s
  scroll 0
}
