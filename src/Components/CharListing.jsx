import { CharCard } from "./CharCard"



export function CharListing ({ chars }) {

    return (
        <>
            
            {
                chars.map(char => {
                    return(
                        <CharCard key={char.id} char={char} />
                    )
                    
            })
            }
        </>
    )
    
    
}