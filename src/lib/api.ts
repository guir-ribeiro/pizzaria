const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

export function getApiUrl(){
    return API_URL
}

interface FetchOptions extends RequestInit{
    token?: string;

    cache?: "force-cache" | "no-store"

    next?:{
        revalidate: false | 0 | number;
        tags?: string[]
    }
}

export async function apiClient<T>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<T>{
    const {token, ...fetchOption} = options

    const headers : Record<string, string> = {
        ...(fetchOption.headers as Record<string, string>)
    }

    if(token){
        headers["Authrozation"] = `Bearer ${token}`
    }

    if(!(fetchOption.body instanceof FormData) ){
        headers["content-Type"] = "aplication/json"
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...fetchOption,
        headers
    });

    if(!response.ok){
        const error = await response.json().catch(()=>({
            error: "Error HTTP: " + response.status
        }))

        throw new Error(error.error || "Erro na requisição") 
    }

    return response.json();

}