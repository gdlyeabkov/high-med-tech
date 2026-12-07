import './ThreeDPage.css'
import { threeDTitle } from '~/messages'
import ThreeDViewer from '~/presentation/views/ThreeDViewer'
import Toolbar from '~/presentation/components/Toolbar'

const ThreeDPage: React.FC = () => (
  <div className="three-d-page">
    <Toolbar title={threeDTitle} />
    <ThreeDViewer />
  </div>
)

export default ThreeDPage
