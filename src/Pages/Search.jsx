import { useEffect, useState } from 'react'
import { SearchForm } from '../Components/SearchForm.jsx'
import { Pagination } from '../Components/Pagination.jsx'
import { CharListing } from '../Components/CharListing.jsx'
import { useRouter } from '../hooks/useRouter.jsx'

import titulo from '../assets/title.png'


const RESULTS_PER_PAGE = 9

export function SearchPage () {

    const [filters, setFilters] = useState(() => {
        const params = new URLSearchParams(window.location.search)
        return {
            race: params.get('race') || '',
            affiliation: params.get('affiliation') || ''
        }
        
    })
    const [textToFilter, setTextToFilter] = useState(() => {
        const params = new URLSearchParams(window.location.search)
        return params.get('name') || ''
    })
    const [currentPage, setCurrentPage] = useState(() => {
        const params = new URLSearchParams(window.location.search)
        const page = params.get('page')
        return page ? Number(page) : 1
    })

    const [chars, setChars] = useState([])
    const [total, setTotal] = useState(0)
    const [isLoading, setIsLoading] = useState(true)

    const { navigateTo } = useRouter()
    
    useEffect(() => {
        async function fetchChars() {
            try {
                setIsLoading(true)

                const params = new URLSearchParams()

                if (textToFilter) params.append('name', textToFilter)
                if (filters.race) params.append('race', filters.race)
                if (filters.affiliation) params.append('affiliation', filters.affiliation)

                const queryParams = params.toString()
                const URL = `page=${currentPage}&limit=${RESULTS_PER_PAGE}`

                const response = await fetch(`https://dragonball-api.com/api/characters?${queryParams !== "" ? queryParams : URL}`)
                const data = await response.json()
                
                if (queryParams === ""){
                    setChars(data.items)
                    setTotal(data.meta.totalItems)
                }else {
                    setChars(data)

                    setTotal(1)
                }
                console.log(data)
                

            } catch (error) {
                console.error("Error fetching chars:", error)
            }finally {
                setIsLoading(false)
            }
        }
        fetchChars()
        console.log("Estos son los personajes", chars)
        console.log("total", total)
    }, [currentPage, filters, textToFilter])

    useEffect(() => {
        const params = new URLSearchParams()

        if (textToFilter) params.append('name', textToFilter)
        if (filters.race) params.append('race', filters.race)
        if (filters.affiliation) params.append('affiliation', filters.affiliation)
        
        if (currentPage > 1) params.append('page', currentPage)

        const newUrl = params.toString()
         ? `${window.location.pathname}?${params.toString()}`
         : window.location.pathname
            
        navigateTo(newUrl)
    }, [currentPage, filters, textToFilter, navigateTo])

    const totalPages = Math.ceil(total / RESULTS_PER_PAGE)


    const handleChangePage = (page) => {
        setCurrentPage(page)
    }

    const handleSearch = (filters) => {
        setFilters(filters)
        setCurrentPage(1)
    }
    
    const handleTextFilter = (textToFilter) => {
        setTextToFilter(textToFilter)
        setCurrentPage(1)
    }
 

    return (
        <main className="flex flex-col px-5 bg-black  min-h-screen w-screen ">
                
            <img className="my-10 lg:w-[50%] mx-auto" src={titulo} alt="" />
            <h1 className="text-3xl text-white text-balance text-center bg-black bg-opacity-30 rounded-2xl xl:w-[50%] xl:mx-auto">
                    Personajes
            </h1>

            <SearchForm 
                initialText={textToFilter}
                onSearch={handleSearch} 
                onTextFilter={handleTextFilter} 
            />
            
            <section className='max-w-screen md:grid md:grid-cols-2 md:gap-5 2xl:grid-cols-3'>
                {
                    isLoading ? <p className='text-center text-2xl text-white'>Cargando personajes...</p> : <CharListing chars={chars} />
                }
                
            </section>
            
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handleChangePage} />

        </main>
    )
}