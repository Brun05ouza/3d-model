import { MODEL_TARGETS } from '../models'

/** Cômoda centralizada na parede da TV */
export const COMODA = {
  position: [0, 0, -2.05],
  height: MODEL_TARGETS.tvStand[1],
  width: MODEL_TARGETS.tvStand[0],
  depth: MODEL_TARGETS.tvStand[2],
}

export const TV_ON_COMODA = {
  screenWidth: 1.65,
  screenHeight: 0.92,
}

/** Dimensões compartilhadas — mantém móveis alinhados entre componentes. */
export const ROOM = {
  width: 6,
  depth: 5,
  height: 3.2,
}

export const WALL = {
  backZ: -ROOM.depth / 2,
  leftX: -ROOM.width / 2,
  rightX: ROOM.width / 2,
}
