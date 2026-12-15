import { useEffect, useState } from "react"

/**
 * Small confirmation message shown at the bottom of the screen.
 * Call notify("...") from any screen; <Toaster /> is mounted once in each layout.
 * When the backend is connected, call the API first and notify on success.
 */
const EVENT = "extria-notify"

export function notify(message: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }))
}

export default function Toaster() {
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    let timer = 0
    const onNotify = (event: Event) => {
      setMessage((event as CustomEvent<string>).detail)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setMessage(null), 2800)
    }
    window.addEventListener(EVENT, onNotify)
    return () => {
      window.removeEventListener(EVENT, onNotify)
      window.clearTimeout(timer)
    }
  }, [])

  if (!message) return null
  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-sidebar px-5 py-3 text-sm font-semibold text-white shadow-xl"
    >
      {message}
    </div>
  )
}
