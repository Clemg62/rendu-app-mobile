export const useAuth = () => {


  const user = useState<any>('user', () => null)
  const token = useState<string | null>('token', () => {
    if (process.client) {
      return localStorage.getItem('token')
    }
    return null
  })


  const { public: { APP_ENV, WEBAPI_URL, APPAPI_URL } } = useRuntimeConfig()


  const apiUrl = APP_ENV === 'mobile' ? APPAPI_URL : WEBAPI_URL


  const login = async (email: string, password: string) => {
    const request = {
      url: `${apiUrl}/api/login`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { email, password }
    }
    try {
      const res = await fetch(request.url, {
        method: request.method,
        headers: request.headers,
        body: JSON.stringify(request.body)
      })
      let responseData = null
      let error = null
      if (!res.ok) {
        error = await res.text()
        return { success: false, request, response: error }
      }
      responseData = await res.json()
      token.value = responseData.token
      user.value = responseData.user
      localStorage.setItem('token', responseData.token)
      return { success: true, request, response: responseData }
    } catch (e: any) {
      return { success: false, request, response: e?.message || e }
    }
  }


  const fetchUser = async () => {
    if (!token.value) return


    const res = await fetch(`${apiUrl}/api/user`, {
      headers: {
        Authorization: `Bearer ${token.value}`
      }
    })


    if (res.ok) {
      user.value = await res.json()
    }
  }


  const logout = async () => {
    await fetch(`${apiUrl}/api/logout`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token.value}`
      }
    })


    token.value = null
    user.value = null
    localStorage.removeItem('token')
    navigateTo('/login')
  }


  return {
    user,
    token,
    login,
    logout,
    fetchUser
  }
}


