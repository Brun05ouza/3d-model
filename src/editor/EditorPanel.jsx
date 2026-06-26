import { useRef, useState } from 'react'
import { ADDABLE_TEMPLATES } from './defaultScene'
import { useSceneEditor } from './SceneEditorContext'
import './EditorPanel.css'

const RAD = 180 / Math.PI

function toDeg(rad) {
  return +(rad * RAD).toFixed(1)
}

function toRad(deg) {
  return +deg / RAD
}

function VectorInput({ label, value, onChange, step = 0.05 }) {
  const axes = ['x', 'y', 'z']

  return (
    <div className="editor-field">
      <span className="editor-label">{label}</span>
      <div className="editor-vector">
        {axes.map((axis, i) => (
          <label key={axis} className="editor-axis">
            <span>{axis.toUpperCase()}</span>
            <input
              type="number"
              step={step}
              value={value[i]}
              onChange={(e) => {
                const next = [...value]
                next[i] = parseFloat(e.target.value) || 0
                onChange(next)
              }}
            />
          </label>
        ))}
      </div>
    </div>
  )
}

export default function EditorPanel() {
  const {
    editorMode,
    setEditorMode,
    objects,
    selectedObject,
    selectObject,
    transformMode,
    setTransformMode,
    updateObject,
    addObject,
    deleteObject,
    duplicateObject,
    resetScene,
    exportScene,
    importScene,
  } = useSceneEditor()

  const [addType, setAddType] = useState('box')
  const [importText, setImportText] = useState('')
  const [status, setStatus] = useState('')

  if (!editorMode) {
    return (
      <button
        type="button"
        className="editor-fab"
        onClick={() => setEditorMode(true)}
        title="Abrir editor"
      >
        Editar cena
      </button>
    )
  }

  const rotationDeg = selectedObject
    ? selectedObject.rotation.map(toDeg)
    : [0, 0, 0]

  const handleExport = async () => {
    const json = exportScene()
    try {
      await navigator.clipboard.writeText(json)
      setStatus('JSON copiado!')
    } catch {
      const blob = new Blob([json], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'sala-3d-scene.json'
      a.click()
      URL.revokeObjectURL(url)
      setStatus('JSON baixado!')
    }
    setTimeout(() => setStatus(''), 2000)
  }

  const handleImport = () => {
    try {
      importScene(importText)
      setImportText('')
      setStatus('Cena importada!')
      setTimeout(() => setStatus(''), 2000)
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <aside className="editor-panel">
      <header className="editor-header">
        <h2>Editor de Cena</h2>
        <button type="button" className="editor-close" onClick={() => setEditorMode(false)}>
          ✕
        </button>
      </header>

      <section className="editor-section">
        <h3>Objetos</h3>
        <ul className="editor-list">
          {objects.map((obj) => (
            <li key={obj.id}>
              <button
                type="button"
                className={selectedObject?.id === obj.id ? 'active' : ''}
                onClick={() => selectObject(obj.id)}
              >
                {obj.name}
                <span className="editor-type">{obj.type}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {selectedObject && (
        <section className="editor-section">
          <h3>{selectedObject.name}</h3>

          <label className="editor-field">
            <span className="editor-label">Nome</span>
            <input
              type="text"
              value={selectedObject.name}
              onChange={(e) => updateObject(selectedObject.id, { name: e.target.value })}
            />
          </label>

          <div className="editor-modes">
            {[
              ['translate', 'Mover'],
              ['rotate', 'Girar'],
              ['scale', 'Escalar'],
            ].map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                className={transformMode === mode ? 'active' : ''}
                onClick={() => setTransformMode(mode)}
              >
                {label}
              </button>
            ))}
          </div>

          <VectorInput
            label="Posição"
            value={selectedObject.position}
            onChange={(position) => updateObject(selectedObject.id, { position })}
          />

          <VectorInput
            label="Rotação (°)"
            value={rotationDeg}
            step={1}
            onChange={(deg) =>
              updateObject(selectedObject.id, {
                rotation: deg.map(toRad),
              })
            }
          />

          <VectorInput
            label="Escala"
            value={selectedObject.scale}
            step={0.01}
            onChange={(scale) => updateObject(selectedObject.id, { scale })}
          />

          <label className="editor-field editor-check">
            <input
              type="checkbox"
              checked={selectedObject.visible !== false}
              onChange={(e) => updateObject(selectedObject.id, { visible: e.target.checked })}
            />
            Visível
          </label>

          {(selectedObject.type === 'floor' ||
            selectedObject.type === 'carpet' ||
            selectedObject.type === 'box' ||
            selectedObject.type === 'sphere' ||
            selectedObject.type === 'cylinder') && (
            <label className="editor-field">
              <span className="editor-label">Cor</span>
              <input
                type="color"
                value={selectedObject.color ?? '#888888'}
                onChange={(e) => updateObject(selectedObject.id, { color: e.target.value })}
              />
            </label>
          )}

          {(selectedObject.type === 'floor' || selectedObject.type === 'carpet') && (
            <div className="editor-field">
              <span className="editor-label">Tamanho (m)</span>
              <div className="editor-vector">
                <label className="editor-axis">
                  <span>Largura</span>
                  <input
                    type="number"
                    step={0.1}
                    min={0.1}
                    value={selectedObject.width ?? 1}
                    onChange={(e) =>
                      updateObject(selectedObject.id, {
                        width: parseFloat(e.target.value) || 1,
                      })
                    }
                  />
                </label>
                <label className="editor-axis">
                  <span>Prof.</span>
                  <input
                    type="number"
                    step={0.1}
                    min={0.1}
                    value={selectedObject.depth ?? 1}
                    onChange={(e) =>
                      updateObject(selectedObject.id, {
                        depth: parseFloat(e.target.value) || 1,
                      })
                    }
                  />
                </label>
              </div>
            </div>
          )}

          <div className="editor-actions">
            <button type="button" onClick={() => duplicateObject(selectedObject.id)}>
              Duplicar
            </button>
            <button
              type="button"
              className="danger"
              onClick={() => deleteObject(selectedObject.id)}
            >
              Remover
            </button>
          </div>
        </section>
      )}

      <section className="editor-section">
        <h3>Adicionar</h3>
        <div className="editor-add">
          <select value={addType} onChange={(e) => setAddType(e.target.value)}>
            {ADDABLE_TEMPLATES.map((t) => (
              <option key={t.type} value={t.type}>
                {t.name}
              </option>
            ))}
          </select>
          <button type="button" onClick={() => addObject(addType)}>
            + Criar
          </button>
        </div>
      </section>

      <section className="editor-section">
        <h3>Cena</h3>
        <div className="editor-actions">
          <button type="button" onClick={handleExport}>
            Exportar JSON
          </button>
          <button type="button" onClick={resetScene}>
            Restaurar padrão
          </button>
        </div>
        <textarea
          className="editor-import"
          placeholder='Colar JSON {"objects":[...]}'
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          rows={3}
        />
        <button type="button" className="editor-import-btn" onClick={handleImport}>
          Importar JSON
        </button>
        {status && <p className="editor-status">{status}</p>}
      </section>

      <p className="editor-hint">
        Clique no objeto na cena ou use o gizmo 3D. Arraste para mover, girar ou escalar.
      </p>
    </aside>
  )
}
