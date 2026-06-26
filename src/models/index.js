export const MODEL_PATHS = {
  sofa: '/models/sofa.glb',
  tvStand: '/models/mesa_minimalista_para_tv.glb',
  ps5: '/models/ps5.glb',
  window: '/models/window.glb',
}

export const MODELS_DIR = '/models'

/** Escala alvo em metros: [largura, altura, profundidade] */
export const MODEL_TARGETS = {
  sofa: [2.6, 1.0, 1.0],
  tvStand: [1.9, 0.55, 0.45],
  ps5: [0.52, 0.14, 0.34],
  window: [1.9, 1.6, 0.14],
}

/** Posições na cena */
export const SCENE_LAYOUT = {
  sofa: [0, 0, 1.35],
  table: [0, 0, 0.2],
  window: [null, 1.55, 0.3], // x vem da parede em Window.jsx
}

/** Rotação extra por modelo (ajuste fino se o GLB vier virado) */
export const MODEL_ROTATIONS = {
  sofa: [0, Math.PI, 0],
  tvStand: [0, 0, 0],
  ps5: [0, 0, 0],
  window: [0, 0, 0],
}
