import { Link } from './Link.jsx'
import titulo from '../assets/title.png'
export function Header () {
    
    return (
        
            <header className="flex justify-between p-10 bg-black">
                <Link className="" href="/">
                    <img className="w-[100px]" src={titulo} alt="Dragon ball icon" />
                </Link>

                <nav>
                    <Link className="text-white border-2 border-white py-4 px-8 rounded-2xl hover:bg-orange-500" 
                    href="/search">
                        Personajes
                    </Link>
                </nav>
            </header>
    )
}