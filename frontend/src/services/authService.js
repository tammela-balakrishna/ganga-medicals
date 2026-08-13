export function logout(redirect = true) {
  try {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  } catch (error) {
    console.error('Failed to clear authentication tokens:', error)
  }

  if (redirect) {
    window.location.replace('/login')
  }
}


export default {
  logout,
}