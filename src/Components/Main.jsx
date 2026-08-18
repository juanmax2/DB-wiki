import { useRouter } from '../hooks/useRouter'
import { useId } from 'react'


import fondo from '../assets/fondo.webp'
import titulo from '../assets/title.png'
import lupa from '../assets/search.svg'

export function Main () {

    const { navigateTo } = useRouter()
    const idSearch = useId()


    const handleSubmit = (event) => {
        event.preventDefault()

        const formData = new FormData(event.target)
        const searchTerm = formData.get(idSearch)

        const url = searchTerm ? `/search?name=${encodeURIComponent(searchTerm)}`
        : `/search`

        navigateTo(url)
    }

    return (
        <>
            <main className="flex flex-col px-5 bg-black bg-no-repeat h-dvh w-screen xl:bg-cover"
            style={{ backgroundImage: `url(${fondo})` }}>
                
                <img className="my-10 lg:w-[50%] mx-auto" src={titulo} alt="" />
                <h1 className="text-3xl text-white text-balance text-center bg-black bg-opacity-30 rounded-2xl xl:w-[50%] xl:mx-auto">
                    Encuentra cualquier personaje de la saga dragon ball con toda su información
                    </h1>
                <section className="my-auto md:mt-20 lg:mb-10">

                    <form onSubmit={handleSubmit} id="char-search-form" role="search">

                         <div className="search-bar flex align-center justify-center relative mb-5 ">
                
                            <input  className="bg-white relative inline-block rounded-2xl w-[70%] p-3 lg:w-[70%] 2xl:w-[40%]"
                                type="text" required name={idSearch} id="char-search-form"
                                placeholder="Introduce tu personaje..."
                            />
                            <button  className="absolute right-[55px] md:right-[110px] lg:right-[210px] xl:right-[280px] 2xl:right-[540px]"
                            type="submit">
                                <img  src={lupa} alt="" />
                            </button>

                        </div>

                    </form>

                </section>
            </main>
        </>
    )
}