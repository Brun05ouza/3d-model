import { MODEL_ROTATIONS } from '../models'
import { COLORS } from '../constants/colors'
import { COMODA, ROOM, TV_ON_COMODA, WALL } from '../constants/room'

const tvY = COMODA.height + TV_ON_COMODA.screenHeight / 2 + 0.08

export function createDefaultScene() {
  return [
    {
      id: 'floor-1',
      type: 'floor',
      name: 'Chão',
      position: [0, 0, 0],
      rotation: [-Math.PI / 2, 0, 0],
      scale: [1, 1, 1],
      width: ROOM.width,
      depth: ROOM.depth,
      color: COLORS.floor,
      visible: true,
    },
    {
      id: 'carpet-1',
      type: 'carpet',
      name: 'Tapete',
      position: [0, 0.02, 0.72],
      rotation: [-Math.PI / 2, 0, 0],
      scale: [1, 1, 1],
      width: 2.6,
      depth: 1.9,
      color: COLORS.carpet,
      visible: true,
    },
    {
      id: 'rack-1',
      type: 'rack',
      name: 'Mesa TV',
      position: [...COMODA.position],
      rotation: [...MODEL_ROTATIONS.tvStand],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'tv-1',
      type: 'tv',
      name: 'TV',
      position: [0, tvY, COMODA.position[2] - 0.02],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'ps5-1',
      type: 'ps5',
      name: 'PlayStation 5',
      position: [0, COMODA.height * 0.94, COMODA.position[2] + 0.1],
      rotation: [...MODEL_ROTATIONS.ps5],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'sofa-1',
      type: 'sofa',
      name: 'Sofá',
      position: [0, 0, 1.35],
      rotation: [...MODEL_ROTATIONS.sofa],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'table-1',
      type: 'table',
      name: 'Mesa de centro',
      position: [0, 0, 0.2],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'window-1',
      type: 'window',
      name: 'Janela',
      position: [WALL.rightX - 0.02, 1.55, 0.3],
      rotation: [0, -Math.PI / 2, 0],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'wardrobe-1',
      type: 'wardrobe',
      name: 'Armário',
      position: [WALL.leftX + 0.28, 0, -0.6],
      rotation: [0, -Math.PI / 2, 0],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'bookshelf-1',
      type: 'bookshelf',
      name: 'Estante',
      position: [WALL.rightX - 0.32, 0, -1.4],
      rotation: [0, Math.PI / 2, 0],
      scale: [1, 1, 1],
      visible: true,
    },
    {
      id: 'sidetable-1',
      type: 'sideTable',
      name: 'Mesa lateral',
      position: [WALL.leftX + 0.45, 0, 1.6],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      visible: true,
    },
  ]
}

export const ADDABLE_TEMPLATES = [
  { type: 'floor', name: 'Chão' },
  { type: 'carpet', name: 'Tapete' },
  { type: 'rack', name: 'Mesa TV' },
  { type: 'sofa', name: 'Sofá' },
  { type: 'table', name: 'Mesa de centro' },
  { type: 'tv', name: 'TV' },
  { type: 'ps5', name: 'PlayStation 5' },
  { type: 'window', name: 'Janela' },
  { type: 'wardrobe', name: 'Armário' },
  { type: 'bookshelf', name: 'Estante' },
  { type: 'sideTable', name: 'Mesa lateral' },
  { type: 'box', name: 'Caixa' },
  { type: 'sphere', name: 'Esfera' },
  { type: 'cylinder', name: 'Cilindro' },
]

export function createObjectFromTemplate(template) {
  const id = `${template.type}-${Date.now()}`
  const base = {
    id,
    type: template.type,
    name: template.name,
    position: [0, 0.5, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    visible: true,
  }

  if (template.type === 'floor') {
    return {
      ...base,
      name: 'Chão',
      position: [0, 0, 0],
      rotation: [-Math.PI / 2, 0, 0],
      width: ROOM.width,
      depth: ROOM.depth,
      color: COLORS.floor,
    }
  }
  if (template.type === 'carpet') {
    return {
      ...base,
      name: 'Tapete',
      position: [0, 0.02, 0.72],
      rotation: [-Math.PI / 2, 0, 0],
      width: 2.6,
      depth: 1.9,
      color: COLORS.carpet,
    }
  }
  if (template.type === 'rack') {
    return {
      ...base,
      name: 'Mesa TV',
      position: [...COMODA.position],
      rotation: [...MODEL_ROTATIONS.tvStand],
    }
  }
  if (template.type === 'sofa') {
    return { ...base, rotation: [...MODEL_ROTATIONS.sofa] }
  }
  if (template.type === 'box') {
    return { ...base, color: '#8b7355', size: [0.5, 0.5, 0.5] }
  }
  if (template.type === 'sphere') {
    return { ...base, color: '#6b8e9f', radius: 0.25 }
  }
  if (template.type === 'cylinder') {
    return { ...base, color: '#7a4a3a', radius: 0.2, height: 0.6 }
  }
  if (template.type === 'window') {
    return { ...base, position: [WALL.rightX - 0.02, 1.55, 0.3], rotation: [0, -Math.PI / 2, 0] }
  }

  return base
}

/** Garante objetos essenciais mesmo em cenas salvas antigas */
export function mergeWithDefaults(objects) {
  const defaults = createDefaultScene()
  const existingTypes = new Set(objects.map((o) => o.type))
  const merged = [...objects]

  for (const def of defaults) {
    if (!existingTypes.has(def.type)) {
      merged.push({ ...def, id: `${def.type}-${Date.now()}` })
      existingTypes.add(def.type)
    }
  }

  return merged
}

export const STORAGE_KEY = 'sala-3d-scene-v2'

export const LEGACY_STORAGE_KEYS = ['sala-3d-scene-v1']
