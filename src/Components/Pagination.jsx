import left from '../assets/circle-left.svg'
import right from '../assets/circle-right.svg'

export function Pagination ({currentPage, totalPages, onPageChange}) {

    const pages = Array.from({ length: totalPages}, (_,i) => i + 1)

    const firstPage = 1
    const lastPage = totalPages

    const handleClickPrev = (event) => {
        event.preventDefault()

        if (currentPage > firstPage) {
            onPageChange(currentPage - 1)
        }
    }

    const handleClickNext = (event) => {
        event.preventDefault()

        if (currentPage < lastPage) {
            onPageChange(currentPage + 1)
        }
    }

    const handleChangePage = (event, page) => {
        event.preventDefault()
        if (page !== currentPage){
            onPageChange(page)
        }
    }

    const buildPageUrl = (page) => {
        const url = new URL(window.location)
        url.searchParams.set('page', page)
        return `${url.pathname}?${url.searchParams.toString()}`
    }
     

    return (
        <nav className="pagination flex gap-2 justify-center mt-10">
            
            <a onClick={handleClickPrev} className={` bg-white hover:bg-orange-500 rounded-full mt-4 ${currentPage === firstPage ? `pointer-events-none opacity-50` : ''}`} href={buildPageUrl(currentPage - 1)}><img className="h-10" src={left} alt="" /></a>

            {pages.map(page => (
                <a
                  href={buildPageUrl(page)}
                  onClick={(event) => handleChangePage(event, page)}
                  key={page}
                  className={currentPage === page ? 'is-active bg-orange-500 p-1 rounded-lg border-2 border-orange-500 text-white md:p-3' 
                    : 'no-active hover:bg-white p-1 rounded-lg hover:border-2 text-white hover:border-white hover:text-orange-500 hover:opacity-80 md:p-3'}
                  >
                    {page}
                </a>
            ))}

            <a onClick={handleClickNext} className={` bg-white hover:bg-orange-500 rounded-full mt-4 ${currentPage === lastPage ? `pointer-events-none opacity-50` : ''}`} href={buildPageUrl(currentPage + 1)}><img className="h-10" src={right} alt="" /></a>
        </nav>
    )
}