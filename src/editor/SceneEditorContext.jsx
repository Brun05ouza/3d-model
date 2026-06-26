import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from 'react'
import {
  ADDABLE_TEMPLATES,
  LEGACY_STORAGE_KEYS,
  STORAGE_KEY,
  createDefaultScene,
  createObjectFromTemplate,
  mergeWithDefaults,
} from './defaultScene'

const SceneEditorContext = createContext(null)

function loadScene() {
  const keys = [STORAGE_KEY, ...LEGACY_STORAGE_KEYS]

  for (const key of keys) {
    try {
      const raw = localStorage.getItem(key)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed?.objects) && parsed.objects.length > 0) {
          return { objects: mergeWithDefaults(parsed.objects) }
        }
      }
    } catch {
      /* ignora JSON inválido */
    }
  }

  return { objects: createDefaultScene() }
}

const initialState = {
  ...loadScene(),
  editorMode: true,
  selectedId: null,
  transformMode: 'translate',
}

function sceneReducer(state, action) {
  switch (action.type) {
    case 'SET_EDITOR_MODE':
      return { ...state, editorMode: action.payload }

    case 'SELECT':
      return { ...state, selectedId: action.payload }

    case 'SET_TRANSFORM_MODE':
      return { ...state, transformMode: action.payload }

    case 'UPDATE_OBJECT': {
      const objects = state.objects.map((obj) =>
        obj.id === action.payload.id ? { ...obj, ...action.payload.patch } : obj,
      )
      return { ...state, objects }
    }

    case 'ADD_OBJECT':
      return {
        ...state,
        objects: [...state.objects, action.payload],
        selectedId: action.payload.id,
      }

    case 'DELETE_OBJECT': {
      const objects = state.objects.filter((obj) => obj.id !== action.payload)
      return {
        ...state,
        objects,
        selectedId: state.selectedId === action.payload ? null : state.selectedId,
      }
    }

    case 'DUPLICATE_OBJECT': {
      const source = state.objects.find((obj) => obj.id === action.payload)
      if (!source) return state
      const copy = {
        ...structuredClone(source),
        id: `${source.type}-${Date.now()}`,
        name: `${source.name} (cópia)`,
        position: [
          source.position[0] + 0.3,
          source.position[1],
          source.position[2] + 0.3,
        ],
      }
      return { ...state, objects: [...state.objects, copy], selectedId: copy.id }
    }

    case 'LOAD_SCENE':
      return { ...state, objects: action.payload, selectedId: null }

    case 'RESET_SCENE':
      return { ...state, objects: createDefaultScene(), selectedId: null }

    default:
      return state
  }
}

export function SceneEditorProvider({ children }) {
  const [state, dispatch] = useReducer(sceneReducer, initialState)
  const objectRefs = useRef(new Map())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ objects: state.objects }))
  }, [state.objects])

  const selectedObject = useMemo(
    () => state.objects.find((obj) => obj.id === state.selectedId) ?? null,
    [state.objects, state.selectedId],
  )

  const registerObjectRef = useCallback((id, ref) => {
    objectRefs.current.set(id, ref)
  }, [])

  const unregisterObjectRef = useCallback((id) => {
    objectRefs.current.delete(id)
  }, [])

  const updateObject = useCallback((id, patch) => {
    dispatch({ type: 'UPDATE_OBJECT', payload: { id, patch } })
  }, [])

  const addObject = useCallback((templateType) => {
    const template = ADDABLE_TEMPLATES.find((t) => t.type === templateType)
    if (!template) return
    dispatch({ type: 'ADD_OBJECT', payload: createObjectFromTemplate(template) })
  }, [])

  const deleteObject = useCallback((id) => {
    dispatch({ type: 'DELETE_OBJECT', payload: id })
  }, [])

  const duplicateObject = useCallback((id) => {
    dispatch({ type: 'DUPLICATE_OBJECT', payload: id })
  }, [])

  const resetScene = useCallback(() => {
    dispatch({ type: 'RESET_SCENE' })
  }, [])

  const exportScene = useCallback(() => {
    return JSON.stringify({ objects: state.objects }, null, 2)
  }, [state.objects])

  const importScene = useCallback((json) => {
    const parsed = JSON.parse(json)
    if (!Array.isArray(parsed?.objects)) {
      throw new Error('JSON inválido: esperado { "objects": [...] }')
    }
    dispatch({ type: 'LOAD_SCENE', payload: parsed.objects })
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      selectedObject,
      objectRefs,
      setEditorMode: (v) => dispatch({ type: 'SET_EDITOR_MODE', payload: v }),
      selectObject: (id) => dispatch({ type: 'SELECT', payload: id }),
      setTransformMode: (mode) => dispatch({ type: 'SET_TRANSFORM_MODE', payload: mode }),
      registerObjectRef,
      unregisterObjectRef,
      updateObject,
      addObject,
      deleteObject,
      duplicateObject,
      resetScene,
      exportScene,
      importScene,
    }),
    [
      state,
      selectedObject,
      registerObjectRef,
      unregisterObjectRef,
      updateObject,
      addObject,
      deleteObject,
      duplicateObject,
      resetScene,
      exportScene,
      importScene,
    ],
  )

  return (
    <SceneEditorContext.Provider value={value}>{children}</SceneEditorContext.Provider>
  )
}

export function useSceneEditor() {
  const ctx = useContext(SceneEditorContext)
  if (!ctx) throw new Error('useSceneEditor deve ser usado dentro de SceneEditorProvider')
  return ctx
}
