import './ThreeDInspector.css'
import FormControl from '~/presentation/components/FormControl'
import Input from '~/presentation/components/Input'
import { materialAtom, isAutoRotationEnabledAtom, colorAtom, sizeAtom } from '~/store/three-d'
import clsx from 'clsx'
import { useAtom, useAtomValue } from 'jotai'

const ThreeDInspector: React.FC<{ className?: string }> = ({ className }) => {
  const sphereMaterial = useAtomValue(materialAtom)
  const [isAutoRotationEnabled, setAutoRotationEnabled] =
    useAtom(isAutoRotationEnabledAtom)
  const [color, setColor] = useAtom(colorAtom)
  const [size, setSize] = useAtom(sizeAtom)
  
  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) =>
    setColor(event.target.value)

  const handleSizeChange = (event: React.ChangeEvent<HTMLInputElement>) =>
    setSize(event.target.valueAsNumber)

  const handleAutoRotateChange = (event: React.ChangeEvent<HTMLInputElement>) =>
    setAutoRotationEnabled(event.target.checked)

  return (
    <aside className={clsx('three-d-inspector', className)}>
      {
        sphereMaterial &&
        <FormControl label="Цвет">
          <Input
            value={color}
            type="color"
            placeholder="Цвет"
            className="three-d-inspector__color-picker"
            onChange={handleColorChange} />
        </FormControl>
      }
      <FormControl label="Размер">
        <Input
          value={size}
          type="number"
          min="0"
          step="0.1"
          placeholder="Размер"
          inputMode="numeric"
          onChange={handleSizeChange} />
      </FormControl>
      <FormControl label="Авто поворот">
        <Input
          checked={isAutoRotationEnabled}
          type="checkbox"
          onChange={handleAutoRotateChange} />
      </FormControl>
    </aside>
  )
}

export default ThreeDInspector
