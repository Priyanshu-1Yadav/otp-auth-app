import { useEffect, useRef, useState } from "react"

export const useSessionTimer = () => {
  const [duration, setDuration] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number>(Date.now())

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const diff = Date.now() - startTimeRef.current
      setDuration(Math.floor(diff / 1000))
    }, 1000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return {
    duration,
    startTime: startTimeRef.current,
  }
}