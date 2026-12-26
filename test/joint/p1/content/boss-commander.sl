





enemy rocket(ox, oy) {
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

enemy aimed_rocket(oy) {
  hp 2
  hitbox 6 3
  behaviour {
    move by (-10, oy) over 0.25s
    wait 0.5s
    move through player speed 156
    leave
  }
  on death { score 10 }
}



enemy search_mine {
  hp 4
  hitbox 6
  behaviour {
    move by (0, 70) over 0.6s
    move to player x speed 125
    wait 0.2s
    move to player y over 0.7s
    wait 0.2s
    charge 0.9s
    fire at 0 speed 100    fire at 90 speed 100    fire at 180 speed 100    fire at 270 speed 100
    blast 18
    leave
  }
  on death { score 50 }
}

enemy field_mine(ty) {
  hp 4
  hitbox 6
  behaviour {
    wait 0.5s
    move by (0, ty) over 0.8s
    charge 1s
    signal bridge_cracks
    blast 16
    leave
  }
  on death { score 20 }
}

enemy field_column(tx, hold) {
  hp 4
  hitbox 6
  behaviour {
    armor on
    move by (0, 60) speed 125
    move to (tx, 168) over 1s
    wait hold
    spawn field_mine(-38) at self (0, 0)
    spawn field_mine(-62) at self (0, 0)
    spawn field_mine(-86) at self (0, 0)
    spawn field_mine(-110) at self (0, 0)
    spawn field_mine(-134) at self (0, 0)
    leave
  }
}

enemy stomp_mine(ty) {
  hp 3
  hitbox 5
  behaviour {
    wait 0.3s
    move by (0, ty) over 0.6s
    race {
      { move to player x speed 125  wait 1s }
      { wait 0.5s  charge 0.4s }
    }
    blast 12
    leave
  }
  on death { score 20 }
}

enemy stomp_column(tx) {
  hp 4
  hitbox 6
  behaviour {
    move to (tx, 168) over 0.9s
    spawn stomp_mine(-30) at self (0, 0)
    spawn stomp_mine(-46) at self (0, 0)
    spawn stomp_mine(-62) at self (0, 0)
    spawn stomp_mine(-78) at self (0, 0)
    spawn stomp_mine(-94) at self (0, 0)
    spawn stomp_mine(-110) at self (0, 0)
    spawn stomp_mine(-126) at self (0, 0)
    leave
  }
}

enemy cross_mine(tx, ty) {
  hp 4
  hitbox 6
  behaviour {
    move to (tx, 168) over 0.9s
    wait 0.3s
    move to (tx, ty) over 0.7s
    wait 0.3s
    charge 0.6s
    fire at 0 speed 100    fire at 90 speed 100    fire at 180 speed 100    fire at 270 speed 100
    leave
  }
  on death { score 20 }
}

enemy turned_mine(tx, ty) {
  hp 4
  hitbox 6
  behaviour {
    move to (tx, 168) over 0.9s
    wait 0.3s
    move to (tx, ty) over 0.7s
    wait 0.3s
    charge 0.6s
    fire at 45 speed 100   fire at 135 speed 100   fire at 225 speed 100   fire at 315 speed 100
    leave
  }
  on death { score 20 }
}

enemy falling_mine {
  hp 3
  hitbox 5
  behaviour {
    move by (0, 40) over 0.5s
    move by (0, 130) speed 130
    leave
  }
  on death { score 20 }
}

enemy air_mine(dy) {
  hp 3
  hitbox 5
  behaviour {
    move by (0, dy) over 0.7s
    charge 0.6s
    blast 18
    leave
  }
  on death { score 20 }
}



enemy debris {
  hp 99
  hitbox 9 7
  behaviour {
    armor on
    move by (0, 6) over 0.6s
    move by (0, 40) over 0.4s
    move by (0, 170) speed 170
    leave
  }
}



enemy boat {
  hp 99
  hitbox 58 10
  behaviour { armor on  ground on }
}

enemy crane {
  hp 99
  hitbox 5 26
  behaviour { armor on  ground on }
}

enemy corridor_mine(tx, ty) {
  hp 3
  hitbox 5
  behaviour {
    move to (tx, ty) over 0.9s
    charge 1.3s
    blast 14
    leave
  }
  on death { score 20 }
}

enemy boss_commander {
  boss
  hp 660
  hitbox 18 15
  behaviour {
    armor on
    move to (240, 74) over 2s
    signal laughs
    repeat 3 { move by (0, -5) over 0.1s  move by (0, 5) over 0.1s }
    armor off


    race {
      { wait hp below 502 }
      { loop {
          choose {
            { repeat 5 {
                spawn aimed_rocket(-16) at self (-20, 0)
                spawn aimed_rocket(16) at self (-20, 0)
                move by (0, -14) over 0.5s
                move by (0, 14) over 0.5s
            } }
            { parallel {
                { fly (224, 60) (256, 45) (288, 75) (224, 90) (256, 105) (288, 60) (224, 30) (192, 35) speed 78 }
                { repeat 2 {
                    spawn rocket(-10, -16) at self (-20, 0)  spawn rocket(-10, 16) at self (-20, 0)
                    spawn rocket(0, -31) at self (-20, 0)    spawn rocket(0, 31) at self (-20, 0)
                    wait 1.2s
                    spawn rocket(-10, -16) at self (-20, 0)  spawn rocket(-10, 16) at self (-20, 0)
                    spawn rocket(0, -31) at self (-20, 0)    spawn rocket(0, 31) at self (-20, 0)
                    wait 1.1s
                    spawn rocket(-10, -8) at self (-20, 0)   spawn rocket(-10, 8) at self (-20, 0)
                    wait 0.9s
                } }
            } }
          }
          fly (288, 60) (224, 75) speed 60
          choose {
            { parallel {
                { fly (224, 45) (288, 60) (288, 30) speed 62 }
                { repeat 2 {
                    choose { { spawn stomp_column(96) at self (0, 24) } { spawn stomp_column(144) at self (0, 24) } { spawn stomp_column(192) at self (0, 24) } }
                    wait 2.4s
                } }
            } }
            { parallel {
                { fly (224, 90) (288, 100) (288, 75) speed 62 }
                { repeat 5 { spawn search_mine at self (0, 24)  wait 1.3s } }
            } }
            { parallel {
                { fly (300, 60) (300, 90) (272, 75) speed 32 }
                { spawn cross_mine(64, 38) at self (0, 24)   spawn cross_mine(224, 38) at self (0, 24)
                  spawn cross_mine(144, 76) at self (0, 24)
                  spawn cross_mine(64, 114) at self (0, 24)  spawn cross_mine(224, 114) at self (0, 24)
                  wait 3s
                  spawn turned_mine(64, 38) at self (0, 24)  spawn turned_mine(224, 38) at self (0, 24)
                  spawn turned_mine(144, 76) at self (0, 24)
                  spawn turned_mine(64, 114) at self (0, 24) spawn turned_mine(224, 114) at self (0, 24)
                  wait 2.6s }
            } }
          }
          fly (224, 75) (288, 60) speed 60
      } }
    }


    signal phase_over
    signal no_more_games
    signal laughs
    armor on
    fly (260, 90) (280, 75) speed 90
    charge 0.6s
    choose {
      { parallel { { move to (-39, 118) speed 190 } { spawn field_column(272, 1.7s) at self (0, 24)  wait 0.3s  spawn field_column(224, 1.8s) at self (0, 24)  wait 0.25s  spawn field_column(176, 1.95s) at self (0, 24)  wait 0.5s  spawn field_column(80, 2.25s) at self (0, 24)  wait 0.25s  spawn field_column(32, 2.4s) at self (0, 24) } } }
      { parallel { { move to (-39, 118) speed 190 } { spawn field_column(272, 1.7s) at self (0, 24)  wait 0.3s  spawn field_column(224, 1.8s) at self (0, 24)  wait 0.25s  spawn field_column(176, 1.95s) at self (0, 24)  wait 0.25s  spawn field_column(128, 2.5s) at self (0, 24)  wait 0.5s  spawn field_column(32, 2.4s) at self (0, 24) } } }
      { parallel { { move to (-39, 118) speed 190 } { spawn field_column(272, 1.7s) at self (0, 24)  wait 0.3s  spawn field_column(224, 1.8s) at self (0, 24)  wait 0.5s  spawn field_column(128, 1.7s) at self (0, 24)  wait 0.25s  spawn field_column(80, 2.25s) at self (0, 24)  wait 0.25s  spawn field_column(32, 2.4s) at self (0, 24) } } }
    }
    wait 1s
    move to (350, 30) speed 190
    wait 3s
    signal bridge_cracks
    spawn debris at (60, -14)  spawn debris at (150, -14)  spawn debris at (250, -14)
    move to (240, 60) speed 94
    armor off


    race {
      { wait hp below 343 }
      { loop {
          choose { { spawn debris at (70, -14) } { spawn debris at (120, -14) } { spawn debris at (170, -14) } }
          choose {
            { repeat 5 {
                spawn aimed_rocket(-24) at self (-20, 0)
                spawn aimed_rocket(24) at self (-20, 0)
                move by (0, -16) over 0.4s
                move by (0, 16) over 0.4s
            } }
            { parallel {
                { fly (224, 60) (256, 45) (288, 75) (224, 90) (256, 105) (288, 60) (224, 30) (192, 35) speed 100 }
                { repeat 2 {
                    spawn rocket(-10, -16) at self (-20, 0)  spawn rocket(-10, 16) at self (-20, 0)
                    spawn rocket(0, -31) at self (-20, 0)    spawn rocket(0, 31) at self (-20, 0)
                    wait 0.9s
                    spawn rocket(-10, -16) at self (-20, 0)  spawn rocket(-10, 16) at self (-20, 0)
                    spawn rocket(0, -31) at self (-20, 0)    spawn rocket(0, 31) at self (-20, 0)
                    wait 0.9s
                    spawn rocket(-10, -8) at self (-20, 0)   spawn rocket(-10, 8) at self (-20, 0)
                    wait 0.7s
                } }
            } }
            { move to (350, 60) speed 94
              repeat 2 {
                spawn debris at (40, -14)   wait 0.5s
                spawn debris at (130, -14)  wait 0.5s
                spawn debris at (220, -14)  wait 0.5s
                spawn debris at (85, -14)   wait 0.5s
                spawn debris at (175, -14)  wait 0.5s
              }
              move to (260, 60) speed 94 }
          }
          fly (288, 60) (224, 75) speed 94
          choose { { spawn debris at (50, -14) } { spawn debris at (100, -14) } { spawn debris at (150, -14) } }
          choose {
            { parallel {
                { fly (224, 45) (288, 60) (288, 30) speed 62 }
                { repeat 2 {
                    choose { { spawn stomp_column(96) at self (0, 24) } { spawn stomp_column(144) at self (0, 24) } { spawn stomp_column(192) at self (0, 24) } }
                    wait 2.1s
                } }
            } }
            { parallel {
                { fly (224, 90) (288, 100) (288, 75) speed 62 }
                { repeat 5 { spawn search_mine at self (0, 24)  wait 1.1s } }
            } }
            { parallel {
                { fly (300, 60) (300, 90) (272, 75) speed 32 }
                { spawn cross_mine(64, 38) at self (0, 24)   spawn cross_mine(224, 38) at self (0, 24)
                  spawn cross_mine(144, 76) at self (0, 24)
                  spawn cross_mine(64, 114) at self (0, 24)  spawn cross_mine(224, 114) at self (0, 24)
                  wait 2.6s
                  spawn turned_mine(64, 38) at self (0, 24)  spawn turned_mine(224, 38) at self (0, 24)
                  spawn turned_mine(144, 76) at self (0, 24)
                  spawn turned_mine(64, 114) at self (0, 24) spawn turned_mine(224, 114) at self (0, 24)
                  wait 2.4s }
            } }
          }
          fly (224, 75) (288, 60) speed 94
      } }
    }


    signal phase_over
    signal bridge_groans
    signal laughs
    race {
      { wait hp below 238 }
      { loop {
          move to (256, 60) speed 62
          charge 0.5s
          move to (256, 26) speed 90
          race {
            { move to (-39, 26) speed 125 }
            { loop { wait 0.3s  spawn falling_mine at self (0, 22) } }
          }
          race {
            { move to (350, 26) speed 125 }
            { loop {
                wait 0.4s  spawn air_mine(20) at self (0, 22)
                wait 0.4s  spawn air_mine(85) at self (0, 22)
                wait 0.4s  spawn air_mine(50) at self (0, 22)
            } }
          }
          move to (272, 60) speed 125
          repeat 2 {
            race {
              { fly (224, 60) (256, 45) (288, 75) (224, 90) (256, 105) (288, 60) (224, 30) (192, 35) speed 78 }
              { loop {
                  spawn aimed_rocket(-16) at self (-20, 0)  spawn aimed_rocket(16) at self (-20, 0)
                  wait 1.1s
                  spawn aimed_rocket(-16) at self (-20, 0)  spawn aimed_rocket(16) at self (-20, 0)
                  wait 1.4s
                  spawn rocket(-10, -16) at self (-20, 0)   spawn rocket(-10, 16) at self (-20, 0)
                  spawn rocket(0, -31) at self (-20, 0)     spawn rocket(0, 31) at self (-20, 0)
                  wait 1.2s
              } }
              { loop { wait 0.8s  spawn search_mine at self (0, 24)  wait 1.6s } }
            }
          }
      } }
    }



    signal phase_over
    signal bridge_falls
    armor on
    scroll 30
    parallel {
      { move to (192, 128) speed 40
        move to (160, 200) speed 80
        wait 0.6s
        move to (190, 60) over 0.9s }
      { repeat 2 {
          spawn debris at (60, -14)   wait 0.4s
          spawn debris at (200, -14)  wait 0.4s
          spawn debris at (120, -14)  wait 0.4s
          spawn debris at (270, -14)  wait 0.4s
        } }
    }
    parallel {
      { move to (270, 45, 380) over 2.2s }
      { scroll 60  wait 0.5s  scroll 100  wait 0.5s  scroll 150 }
    }
    spawn boat at (384, 143)
    wait 0.8s
    move to (250, 70, 0) over 1.8s


    armor off
    race {
      { wait hp below 79 }
      { loop {
          choose { { spawn boat at (384, 143) } { spawn crane at (355, 24) } { spawn boat at (384, 143)  wait 0.9s  spawn crane at (355, 24) } }
          wait 2s
      } }
      { loop {
          race {
            { fly (224, 72) (256, 54) (288, 90) (224, 108) (256, 100) (288, 72) (224, 40) (192, 45) speed 85 }
            { loop {
                spawn rocket(-10, -16) at self (-20, 0)   spawn rocket(-10, 16) at self (-20, 0)
                spawn rocket(0, -31) at self (-20, 0)     spawn rocket(0, 31) at self (-20, 0)
                wait 1.2s
                spawn aimed_rocket(-16) at self (-20, 0)  spawn aimed_rocket(16) at self (-20, 0)
                wait 1.2s
            } }
          }
          choose {
            { repeat 2 { spawn falling_mine at self (0, 22)  move by (-20, -12) over 0.4s  spawn falling_mine at self (0, 22)  move by (20, 12) over 0.4s } }
            { repeat 3 { fire at 165 speed 120  fire at 180 speed 120  fire at 195 speed 120  move by (0, 12) over 0.25s  move by (0, -12) over 0.25s } }
          }
      } }
    }


    armor on
    move to (290, 92) speed 125
    spawn corridor_mine(30, 24) at self (0, 0)    spawn corridor_mine(30, 136) at self (0, 0)
    spawn corridor_mine(70, 40) at self (0, 0)    spawn corridor_mine(70, 128) at self (0, 0)
    spawn corridor_mine(110, 24) at self (0, 0)   spawn corridor_mine(110, 136) at self (0, 0)
    spawn corridor_mine(150, 40) at self (0, 0)   spawn corridor_mine(150, 128) at self (0, 0)
    spawn corridor_mine(190, 24) at self (0, 0)   spawn corridor_mine(190, 136) at self (0, 0)
    spawn corridor_mine(230, 40) at self (0, 0)   spawn corridor_mine(230, 128) at self (0, 0)
    wait 2.4s
    move to (290, 26) over 0.6s
    charge 0.6s
    move to (-39, 26) speed 190
    signal phase_over
    signal to_the_tower
    signal laughs
    scroll 100
    move to (40, 60, 300) over 1.2s
    scroll 50
    move to (185, 62, 1950) over 5.5s
    leave
  }
}

stage boss_commander {
  scroll 0
  floor 145
  signal under_bridge
  signal checkpoint
  wait 1s
  signal hello
  wait 0.5s
  spawn boss_commander at (350, 40)
  wait clear
  wait 2s
}
