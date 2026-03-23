import { useState, useEffect } from 'react'

export function useNotifications(queueLength) {
  const [permissionStatus, setPermissionStatus] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unavailable'
  )

  async function requestPermission() {
    if (typeof Notification === 'undefined') return
    const result = await Notification.requestPermission()
    setPermissionStatus(result)
  }

  // Fire a notification when follow-up queue gains new items
  useEffect(() => {
    if (permissionStatus !== 'granted' || queueLength === 0) return
    new Notification('NeedOrFeel — time to check in', {
      body: `You have ${queueLength} purchase${queueLength > 1 ? 's' : ''} to rate. Did you regret them?`,
      icon: '/favicon.ico',
    })
  }, [queueLength, permissionStatus])

  return { permissionStatus, requestPermission }
}
