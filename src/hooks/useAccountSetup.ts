import { useState } from "react"


const useAccountSetup =()=>{
    const [selectedInterest, setSelectedInterest] = useState<string[]>([]);

    const toogleInterest = (interest: string)=>{
        setSelectedInterest((prev)=>
         prev.includes(interest) ? prev.filter((item) => item ! == interest) : [...prev, interest]
        )
    }

    const resetInterests =()=> setSelectedInterest([]);

    return {
        selectedInterest,
        toogleInterest,
        resetInterests
    }
}

export default useAccountSetup