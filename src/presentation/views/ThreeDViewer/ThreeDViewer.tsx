import './ThreeDViewer.css'
import { cameraAtom, initAtom, sphereAtom, materialAtom, resizeMeshAtom, isAutoRotationEnabledAtom, toggleAutoRotationAtom, fillMeshAtom, disposeAtom, colorAtom, engineAtom, sizeAtom } from '~/store/three-d'
import clsx from 'clsx'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef } from 'react'
import ThreeDInspector from '../ThreeDInspector'

const ThreeDViewer: React.FC<{ className?: string }> = ({ className }) => {
  const viewportRef = useRef<HTMLCanvasElement>(null)
  const camera = useAtomValue(cameraAtom)
  const sphere = useAtomValue(sphereAtom)
  const sphereMaterial = useAtomValue(materialAtom)
  const isAutoRotationEnabled = useAtom(isAutoRotationEnabledAtom)
  const color = useAtomValue(colorAtom)
  const engine = useAtomValue(engineAtom)
  const size = useAtomValue(sizeAtom)
  const fillMesh = useSetAtom(fillMeshAtom)
  const init = useSetAtom(initAtom)
  const resizeMesh = useSetAtom(resizeMeshAtom)
  const toggleAutoRotation = useSetAtom(toggleAutoRotationAtom)
  const dispose = useSetAtom(disposeAtom)
  
  useEffect(() => {
    if (viewportRef.current) init(viewportRef.current)
  }, [viewportRef])

  useEffect(() => {
    if (engine) {
      const handleResize = () => engine.resize()
      window.addEventListener('resize', handleResize)

      return () => {
        window.removeEventListener('resize', handleResize)
      }
    }
  }, [engine])

  useEffect(() => {
    if (sphereMaterial) fillMesh(sphereMaterial, color)
  }, [sphereMaterial, color])

  useEffect(() => {
    return () => dispose()
  }, [])

  useEffect(() => {
    if (sphere && !isNaN(size)) resizeMesh(sphere, size)
  }, [sphere, size])

  useEffect(() => {
    if (camera) toggleAutoRotation(camera)
  }, [isAutoRotationEnabled, camera])

  return (
    <main className={clsx('three-d-viewer', className)}>
      <canvas ref={viewportRef} className="three-d-viewer__viewport" />
      <ThreeDInspector className="three-d-viewer__inspector" />
    </main>
  )
}

export default ThreeDViewer
