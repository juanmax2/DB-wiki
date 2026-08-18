import light from '../assets/light.png'

export function CharCard ({ char }) {

    return (
        
            <article  className="flex flex-col text-orange-700 h-[450px] mt-10 border-2 border-white lg:h-[600px] lg:bg-no-repeat lg:bg-cover lg:bg-center "
            style={{ backgroundImage: `url(${light})` }}>
                <div className="h-[60%] mb-10">
                    <img className="h-[100%] hover:scale-150 hover:transition hover:duration-200 mx-auto" src={char.image} alt="" />
                </div>
                <div className="flex flex-col ">
                    <h3 className="text-3xl text-center">
                        {char.name}
                    </h3>
                    <p className="text-center text-yellow-300">
                        {char.race}
                    </p>
                </div>
                <div className="flex gap-10 mx-auto flex-grow lg:mt-10">
                    <div className="flex flex-col">
                        <p>
                            Base ki: 
                        </p>
                        <span className="text-yellow-300">
                            {char.ki}
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <p>
                           Total ki:
                        </p>
                        <span className="text-yellow-300">
                            {char.maxKi}
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <p>
                            Affiliation
                        </p>
                        <span className="text-yellow-300">
                            {char.affiliation}
                        </span>
                    </div>
                </div>
            </article>
        
    )
}