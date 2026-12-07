import './Layout.css'
import TabBar from '~/presentation/views/Tabbar'
import Toast from '~/presentation/views/Toast'
import { Outlet } from 'react-router'

const Layout: React.FC = () => (
  <div className="layout">
    <Outlet />
    <TabBar className="layout__tabbar" />
    <Toast />
  </div>
)

export default Layout
