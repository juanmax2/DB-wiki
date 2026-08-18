import { useId, useRef  } from 'react'


export function SearchForm ( { onSearch, onTextFilter, initialText }) {

    const idSearchForm = useId()
    const idRace = useId()
    const idAffiliation = useId()

    const timeoutId = useRef(null)
    const inputRef = useRef()

    const handleSubmit = (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        if (event.target.name === idSearchForm){
            return
        }

        const filters = {
            race: formData.get(idRace),
            affiliation: formData.get(idAffiliation)
        }

        onSearch(filters)
    }

    const handleTextChange = (event) => {
        const text = event.target.value

        if (timeoutId.current) {
            clearTimeout(timeoutId.current)
        }

        timeoutId.current = setTimeout(() => {
            onTextFilter(text)
        }, 500)

        
    }
    const handleClear = (event) => {
        event.preventDefault()
        inputRef.current.value = ""
        onTextFilter("")
    }

    return (
        <section className="mt-10 md:mt-20 lg:mb-10">

            <form onChange={handleSubmit}  id="char-search-form" role="search">

                <div className="search-bar flex align-center justify-center relative mb-5 ">
        
                <input  className="bg-white relative inline-block rounded-2xl w-[70%] p-3 lg:w-[58%] 2xl:w-[40%]"
                    type="text" name={idSearchForm} id="char-search-form"
                    placeholder="Introduce tu personaje..."
                    onChange={handleTextChange}
                    defaultValue={initialText ?? ""}
                    ref={inputRef}
                />
                <button className='text-white hover:bg-orange-500 bg-white rounded-2xl py-3 px-6 absolute right-10 md:right-[100px] lg:right-[200px]
                xl:right-[250px] 2xl:right-[530px]' 
                onClick={handleClear}>✖️</button>

                </div>

                <div className="search-filters flex justify-center gap-5 md:gap-10">
                        <select name={idRace} id="filter-race">
                        <option value="">Raza</option>
                        <option value="Human">Human</option>
                        <option value="Saiyan">Saiyan</option>
                        <option value="Namekian">Namekian</option>
                        <option value="Majin">Majin</option>
                        <option value="Frieza Race">Frieza Race</option>
                        <option value="Android">Android</option>
                        <option value="Jiren Race">Jiren Race</option>
                        <option value="God">God</option>
                        <option value="Angel">Angel</option>
                        <option value="Evil">Evil</option>
                        <option value="Nucleico">Nucleico</option>
                        <option value="Nucleico benigno">Nucleico benigno</option>
                        <option value="Unknown">Unknown</option>
                    </select>

                    <select name={idAffiliation} id="filter-affiliation">
                        <option value="">Afiliación</option>
                        <option value="Z Fighter">Z Fighter</option>
                        <option value="Red Ribbon Army">Red Ribbon Army</option>
                        <option value="Namekian Warrior">Namekian Warrior</option>
                        <option value="Freelancer">Freelancer</option>
                        <option value="Army of Frieza">Army of Frieza</option>
                        <option value="Pride Troopers">Pride Troopers</option>
                        <option value="Assistant of Vermoud">Assistant of Vermoud</option>
                        <option value="God">God</option>
                        <option value="Assistant of Beerus">Assistant of Beerus</option>
                        <option value="Villain">Villain</option>
                        <option value="Other">Other</option>
                    </select>

                </div>

            </form>

        

    </section>
    )
}