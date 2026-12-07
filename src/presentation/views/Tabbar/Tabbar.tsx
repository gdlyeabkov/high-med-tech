import './TabBar.css'
import { notesTitle, threeDTitle } from '~/messages'
import { routes } from '~/routes'
import clsx from 'clsx'
import { useLocation, useNavigate } from 'react-router'

const TabBar: React.FC<{ className?: string }> = ({ className }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const handleTabClick = (event: React.MouseEvent, tab: string) => {
    event.preventDefault()
    navigate(tab)
  }

  return (
    <footer className={clsx('tabbar', className)}>
      <a
        className={clsx('tabbar__item', location.pathname === routes.note && '_selected')}
        onClick={event => handleTabClick(event, routes.note)}>
        <img
          src="/src/assets/edit.svg"
          alt={notesTitle}
          className="tabbar__item-image" />
      </a>
      <a
        className={clsx('tabbar__item', location.pathname === routes.three_d && '_selected')}
        onClick={event => handleTabClick(event, routes.three_d)}>
        <img
          src="/src/assets/3d.svg"
          alt={threeDTitle}
          className="tabbar__item-image" />
      </a>
    </footer>
  )
}

export default TabBar
