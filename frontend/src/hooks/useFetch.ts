import { useEffect, useState } from "react";

type FetchState<T> = {
    data: T | null;
    loading: boolean;
    error: string | null
}

function useFetch<T>(url: string) {
    const [state, setState] = useState<FetchState<T>>({
        data: null,
        loading: true,
        error: null
    })

    useEffect(() => {
        const fetchData = async () => {
            setState({ data: null, loading: true, error: null })
            try {
                const response = await fetch(url)
                const result = await response.json()
                setState({
                    data: result,
                    loading: false,
                    error: null
                })

            } catch (error) {
                setState({
                    data: null,
                    loading: false,
                    error: `Failed to fetch data, error: ${error}`
                })
            }
        }
        fetchData()
    }, [url])
    return state
}

export default useFetch;