import { useState, useEffect } from "react"

export function useRouter () {

    const [currentPath, setCurrentPath]= useState(window.location.pathname)

    useEffect(() => {
        const handleLocationChange = () => {
            setCurrentPath(window.location.pathname)
        }
        window.addEventListener('popstate', handleLocationChange) 
        window.addEventListener('pushstate', handleLocationChange)
        return () => {
            window.removeEventListener('popstate', handleLocationChange)
            window.removeEventListener('pushstate', handleLocationChange)
        }
    }, [])

    function navigateTo(path) {
        const isGitHub = window.location.hostname.includes('github.io')
        const base = isGitHub ? '/DragonBall-wiki' : ''

        const fullPath = path.startsWith(base) ? path : `${base}${path}`
        window.history.pushState({}, '', fullPath)
        const navigationEvent = new Event('pushstate')
        window.dispatchEvent(navigationEvent)
    }

    return {
        currentPath,
        navigateTo}
    
}