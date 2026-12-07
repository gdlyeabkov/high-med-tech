import './Toolbar.css'
import Button from '~/presentation/components/Button'

const Toolbar: React.FC<{ title: string, handleBack?: () => void }> =
  ({ title, handleBack }) => (
    <header className="toolbar">
      {
        handleBack &&
        <Button icon onClick={handleBack}>
          <img src="/src/assets/chevron-left.svg" alt="Назад" />
        </Button>
      }
      <h1 className="toolbar__title">{title}</h1>
    </header>
  )

export default Toolbar
