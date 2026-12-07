import './Toast.css'
import { notificationAtom } from '~/store/app'
import { useAtom } from 'jotai'
import { useEffect, useRef } from 'react'

const Toast: React.FC = () => {
  const toastRef = useRef<HTMLDivElement>(null)

  const [notification, setNotification] = useAtom(notificationAtom)

  useEffect(() => {
    if (notification) showToast()
  }, [notification])

  const showToast = async () => {
    toastRef.current!.showPopover()
    await Promise.all(
      toastRef.current!.getAnimations().map(animation => animation.finished)
    )
    toastRef.current!.hidePopover()
    setNotification(null)
  }

  return (
    <div
      ref={toastRef}
      className="toast"
      popover="auto">
      {notification}
    </div>
  )
}

export default Toast
