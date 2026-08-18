import './index.css'

import { Header } from './Components/Header.jsx'
import { Footer } from './Components/Footer.jsx'
import { HomePage } from './Pages/Home.jsx'
import { SearchPage } from './Pages/Search.jsx'
import { NotFoundPage } from './Pages/404.jsx'
import { Route } from './Components/Route.jsx'



export function App () {

    



    return (
        <>

        <Header />
        
        <Route path="/" component={HomePage} />
        <Route path="/search" component={SearchPage} />

        <Footer />

        </>
    )
}