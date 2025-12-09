interface ApiOptions extends RequestInit {
  includeAuth?: boolean
}

export async function apiCall(endpoint: string, options: ApiOptions = {}) {
  const { includeAuth = true, ...fetchOptions } = options

  const headers = new Headers(fetchOptions.headers || {})
  headers.set("Content-Type", "application/json")

  if (includeAuth) {
    const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null
    if (token) {
      headers.set("Authorization", `Bearer ${token}`)
    }
  }

  const response = await fetch(endpoint, {
    ...fetchOptions,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Unknown error" }))
    throw new Error(error.error || `API Error: ${response.status}`)
  }

  return response.json()
}
