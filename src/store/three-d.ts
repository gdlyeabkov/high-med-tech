import { ArcRotateCamera, Color3, Engine, HemisphericLight, Mesh, MeshBuilder, Scene, StandardMaterial, Vector3 } from 'babylonjs'
import { atom } from 'jotai'

// state
const cameraAtom = atom<ArcRotateCamera | null>(null)
const sphereAtom = atom<Mesh | null>(null)
const materialAtom = atom<StandardMaterial | null>(null)
const colorAtom = atom<string>('#FFFFFF')
const isAutoRotationEnabledAtom = atom<boolean>(true)
const sizeAtom = atom<number>(1)

// getters
const engineAtom = atom(get => get(cameraAtom)?.getScene().getEngine())

// actions
const resizeMeshAtom = atom(
    null,
    (_get, _set, sphere: Mesh, size: number) => sphere.scaling.setAll(size)
)
const toggleAutoRotationAtom = atom(null, (get, _, camera: ArcRotateCamera) => {
    const isAutoRotationEnabled = get(isAutoRotationEnabledAtom)
    camera.useAutoRotationBehavior = isAutoRotationEnabled
    if (camera.autoRotationBehavior)
        camera.autoRotationBehavior.idleRotationSpeed = 0.6
})
const fillMeshAtom = atom(
    null,
    (_get, _set, material: StandardMaterial, hexColor: string) => {
        material.diffuseColor = Color3.FromHexString(hexColor)
    }
)
const initAtom = atom(
    null,
    (_, set, canvas: HTMLCanvasElement) => {
        const engine = new Engine(
            canvas,
            true,
            { preserveDrawingBuffer: true, stencil: true }
        )
        const scene = new Scene(engine)
        const camera = new ArcRotateCamera(
            'camera',
            -Math.PI / 2,
            Math.PI / 2.5,
            10,
            Vector3.Zero(),
            scene
        )
        camera.attachControl(canvas, false)
        const sphere = MeshBuilder.CreateSphere(
            'sphere',
            { segments: 16, diameter: 2 },
            scene
        )
        new HemisphericLight('light', new Vector3(0, 1, 0), scene)
        sphere.position.y = 1
        const ground = MeshBuilder.CreateGround(
            'ground',
            {
                width: 6,
                height: 6,
                subdivisions: 2
            },
            scene
        )
        const groundMaterial = new StandardMaterial('groundMaterial', scene)
        groundMaterial.backFaceCulling = false
        ground.material = groundMaterial
        const sphereMaterial = new StandardMaterial('sphereMaterial', scene)
        sphere.material = sphereMaterial
        set(cameraAtom, camera)
        set(sphereAtom, sphere)
        set(materialAtom, sphereMaterial)
        engine.runRenderLoop(() => scene.render())
    }
)
const disposeAtom = atom(
    null,
    get => {
        const scene = get(cameraAtom)?.getScene()
        scene?.getEngine().dispose()
        scene?.dispose()
    }
)

export {
    initAtom,
    cameraAtom,
    sphereAtom,
    materialAtom,
    colorAtom,
    isAutoRotationEnabledAtom,
    sizeAtom,
    engineAtom,
    resizeMeshAtom,
    toggleAutoRotationAtom,
    fillMeshAtom,
    disposeAtom,
}
