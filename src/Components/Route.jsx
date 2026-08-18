import { useRouter } from "../hooks/useRouter";

export function Route ({ path, component: Component }){
    const { currentPath } = useRouter()

    const normalizedCurrentPath = currentPath.replace('/DragonBall-wiki', '') || '/'
    
    const isMatch = normalizedCurrentPath === path ||
                    (normalizedCurrentPath === '/' && path === '/') ||
                    normalizedCurrentPath === path + '/'
    
    if (!isMatch) return null

    return <Component />
}