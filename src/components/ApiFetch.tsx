"use client"

import { useEffect, useState } from "react"

export default function ApiFetch() {
    const [data, setData] = useState<any>(null)
    
    useEffect(() => {
        async function fetchData() {
        const response = await fetch("./api")
        const result = await response.json()
        setData(result)
        }
        fetchData()
    }, [])
    
    if (!data) {
        return <div>Loading...</div>
    }
    
    return (
        <div>
        <pre>{JSON.stringify(data)}</pre>
        </div>
    )

}