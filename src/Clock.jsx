import { useEffect, useState } from "react"

const Clock = ()=>{
    const [time, setTime] = useState(new Date());


    useEffect(
        ()=>{
            const intervalId = setInterval(()=>{
                setTime(new Date())
            }, 1000)
            
            return()=>{
                clearInterval(intervalId)
            }
        },[]
    )

    const formatTime =()=>{
        let hour = time.getHours();
        const minute = time.getMinutes();
        const second = time.getSeconds();
        const meridian = hour >= 12? "PM": "AM";

        hour = hour%12 || 12;

        return `${padding(hour)}:${padding(minute)}:${padding(second)} ${meridian}`
    }

    const padding = (number)=>{
        return (number<10? "0"+number: number)
    }

    return(
        <div className="flex flex-col text-6xl font-mono backdrop-blur-xs text-rose-300 flex-1 items-center justify-center">
            <h2>{formatTime()}</h2>
        </div>
    )
}
export default Clock