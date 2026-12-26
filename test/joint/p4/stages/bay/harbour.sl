



enemy dropped_mine(down) {
  hp 3
  hitbox 6
  harmless
  behaviour {
    move by (0, down) over 0.7s
    move to player x over 0.9s
    charge 0.4s
    move to player y over 0.7s
    charge 0.35s
    blast 16
    leave
  }
  on death { score 20 }
}

enemy quadcopter(x, y, down) {
  hp 6
  hitbox 10 9
  behaviour {
    move to (x, y) over 0.9s
    wait 0.15s
    charge 0.5s
    spawn dropped_mine(down) at self (0, 9)
    wait 0.15s
    move by (14, 6) over 0.25s
    move by (190, -170) speed 230
    leave
  }
  on death { score 150 }
}

stage harbour {
  floor 145
  scroll 150
  signal harbour


  at 1s spawn quadcopter(226, 66, 93) at (346, 66)
  at 3.4s repeat 6 { spawn scout_wave(42, 78) at (346, 42)   wait 0.3s }


  at 6s {
    spawn quadcopter(212, 44, 115) at (346, 44)   wait 0.5s
    spawn quadcopter(246, 98, 61) at (346, 98)
  }
  at 8.6s repeat 5 { spawn scout_wave(106, 78) at (346, 106)   wait 0.3s }
  at 11s spawn quadcopter(236, 52, 107) at (346, 52)


  at 13s repeat 3 { spawn scout_wave(42, 78) at (346, 42)   wait 0.3s }
  at 13.9s spawn scout_wave(42, 78) at (346, 42)
  at 13.95s spawn patrol_boat at (383.9, 136)
  at 14.2s repeat 2 { spawn scout_wave(42, 78) at (346, 42)   wait 0.3s }
  at 17s {
    spawn quadcopter(244, 36, 123) at (346, 36)   wait 0.4s
    spawn quadcopter(208, 74, 85) at (346, 74)
  }
  at 20.5s spawn sub at (262, 187)
  at 21s repeat 5 { spawn scout_wave(66, 44) at (346, 66)   wait 0.3s }


  at 24s {
    signal checkpoint
    spawn quadcopter(210, 76, 83) at (346, 76)   wait 0.7s
    repeat 6 { spawn scout_wave(76, 60) at (346, 76)   wait 0.3s }
  }
  at 26.8s spawn quadcopter(232, 48, 111) at (346, 48)
  at 28.5s spawn sub at (155, 187)
  at 28.95s spawn patrol_boat at (383.9, 136)
  at 30s {
    spawn quadcopter(250, 40, 119) at (346, 40)   wait 0.5s
    spawn quadcopter(214, 86, 73) at (346, 86)
  }
  at 32.6s repeat 5 { spawn scout_wave(36, 62) at (346, 36)   wait 0.3s }
  at 35s spawn quadcopter(222, 58, 101) at (346, 58)
  at 37s spawn sub at (250, 187)
  at 37.6s repeat 6 { spawn scout_wave(84, 52) at (346, 84)   wait 0.3s }


  at 41s {
    spawn quadcopter(246, 34, 125) at (346, 34)   wait 0.4s
    spawn quadcopter(208, 70, 89) at (346, 70)   wait 0.4s
    spawn quadcopter(246, 106, 53) at (346, 106)
  }
  at 43.8s repeat 5 { spawn scout_wave(96, 70) at (346, 96)   wait 0.3s }
  at 46s {
    spawn quadcopter(226, 48, 111) at (346, 48)   wait 0.5s
    repeat 6 { spawn scout_wave(48, 84) at (346, 48)   wait 0.3s }
  }
  at 50s signal checkpoint
}
