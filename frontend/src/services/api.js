import axios from 'axios'


// =====================================================
// API BASE URL
// =====================================================

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  'https://ganga-medicals.onrender.com/api'
).replace(/\/+$/, '') + '/'


// =====================================================
// AXIOS INSTANCE
// =====================================================

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: false,

  headers: {
    'Content-Type': 'application/json',
  },
})


// =====================================================
// TOKEN HELPERS
// =====================================================

function getAccessToken() {
  return localStorage.getItem('access_token')
}


function getRefreshToken() {
  return localStorage.getItem('refresh_token')
}


function setAccessToken(token) {

  if (!token) {
    return
  }

  localStorage.setItem(
    'access_token',
    token
  )

  api.defaults.headers.common.Authorization =
    `Bearer ${token}`
}


function clearAuthTokens() {

  localStorage.removeItem(
    'access_token'
  )

  localStorage.removeItem(
    'refresh_token'
  )

  delete api.defaults.headers.common.Authorization
}


// =====================================================
// REQUEST INTERCEPTOR
// =====================================================

api.interceptors.request.use(

  (config) => {

    const accessToken =
      getAccessToken()


    if (accessToken) {

      config.headers =
        config.headers || {}

      config.headers.Authorization =
        `Bearer ${accessToken}`
    }


    return config
  },

  (error) => {
    return Promise.reject(error)
  }
)


// =====================================================
// TOKEN REFRESH QUEUE
// =====================================================

let isRefreshing = false

let refreshSubscribers = []


function subscribeTokenRefresh(
  resolve,
  reject
) {

  refreshSubscribers.push({
    resolve,
    reject,
  })
}


function notifyRefreshSuccess(
  newToken
) {

  refreshSubscribers.forEach(
    ({ resolve }) => {
      resolve(newToken)
    }
  )

  refreshSubscribers = []
}


function notifyRefreshFailure(
  error
) {

  refreshSubscribers.forEach(
    ({ reject }) => {
      reject(error)
    }
  )

  refreshSubscribers = []
}


// =====================================================
// RESPONSE INTERCEPTOR
// =====================================================

api.interceptors.response.use(

  (response) => {
    return response
  },


  async (error) => {

    const originalRequest =
      error.config

    const response =
      error.response


    // -------------------------------------------------
    // Network error / server unavailable
    // -------------------------------------------------

    if (!response) {
      return Promise.reject(error)
    }


    // -------------------------------------------------
    // Only handle 401
    // -------------------------------------------------

    if (
      response.status !== 401 ||
      !originalRequest
    ) {

      return Promise.reject(error)
    }


    // -------------------------------------------------
    // Prevent infinite retry loop
    // -------------------------------------------------

    if (originalRequest._retry) {

      return Promise.reject(error)
    }


    originalRequest._retry = true


    // -------------------------------------------------
    // Get refresh token
    // -------------------------------------------------

    const refreshToken =
      getRefreshToken()


    if (!refreshToken) {

      clearAuthTokens()

      redirectToLogin()

      return Promise.reject(error)
    }


    // -------------------------------------------------
    // If another request is already refreshing,
    // wait for it.
    // -------------------------------------------------

    if (isRefreshing) {

      return new Promise(
        (resolve, reject) => {

          subscribeTokenRefresh(
            resolve,
            reject
          )

        }
      ).then(
        (newToken) => {

          originalRequest.headers =
            originalRequest.headers || {}

          originalRequest.headers.Authorization =
            `Bearer ${newToken}`

          return api(originalRequest)

        }
      )
    }


    // -------------------------------------------------
    // Start refresh
    // -------------------------------------------------

    isRefreshing = true


    try {

      const refreshResponse =
        await axios.post(
          `${API_BASE}auth/token/refresh/`,
          {
            refresh: refreshToken,
          },
          {
            headers: {
              'Content-Type':
                'application/json',
            },
          }
        )


      const newAccessToken =
        refreshResponse.data?.access


      if (!newAccessToken) {

        throw new Error(
          'Access token was not returned by refresh endpoint.'
        )
      }


      // ------------------------------------------------
      // Save new token
      // ------------------------------------------------

      setAccessToken(
        newAccessToken
      )


      // ------------------------------------------------
      // Resolve queued requests
      // ------------------------------------------------

      notifyRefreshSuccess(
        newAccessToken
      )


      // ------------------------------------------------
      // Retry original request
      // ------------------------------------------------

      originalRequest.headers =
        originalRequest.headers || {}

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`


      return api(originalRequest)

    } catch (refreshError) {

      // -----------------------------------------------
      // Refresh failed
      // -----------------------------------------------

      notifyRefreshFailure(
        refreshError
      )

      clearAuthTokens()

      redirectToLogin()

      return Promise.reject(
        refreshError
      )

    } finally {

      isRefreshing = false
    }
  }
)


// =====================================================
// REDIRECT TO LOGIN
// =====================================================

function redirectToLogin() {

  /*
   * Prevent unnecessary redirect if the user
   * is already on the login page.
   */

  if (
    window.location.pathname !==
    '/login'
  ) {

    window.location.href =
      '/login'
  }
}


// =====================================================
// AUTH - LOGIN
// =====================================================

export async function login(
  username,
  password
) {

  const response =
    await axios.post(
      `${API_BASE}auth/token/`,
      {
        username,
        password,
      },
      {
        headers: {
          'Content-Type':
            'application/json',
        },
      }
    )


  const accessToken =
    response.data?.access

  const refreshToken =
    response.data?.refresh


  if (!accessToken) {

    throw new Error(
      'Login failed: access token was not returned.'
    )
  }


  // Save tokens

  localStorage.setItem(
    'access_token',
    accessToken
  )


  if (refreshToken) {

    localStorage.setItem(
      'refresh_token',
      refreshToken
    )
  }


  // Set Axios token

  setAccessToken(
    accessToken
  )


  return response.data
}


// =====================================================
// AUTH - REGISTER
// =====================================================

export async function register(
  userData
) {

  const response =
    await api.post(
      'auth/users/',
      userData
    )


  /*
   * If your backend returns JWT tokens
   * during registration, store them.
   *
   * If it doesn't, nothing happens here.
   */

  if (response.data?.access) {

    localStorage.setItem(
      'access_token',
      response.data.access
    )

    setAccessToken(
      response.data.access
    )
  }


  if (response.data?.refresh) {

    localStorage.setItem(
      'refresh_token',
      response.data.refresh
    )
  }


  return response.data
}


// =====================================================
// AUTH - LOGOUT
// =====================================================

export function logout() {

  clearAuthTokens()

  redirectToLogin()
}


// =====================================================
// PRODUCTS
// =====================================================

export function fetchProducts(
  params
) {

  return api.get(
    'products/',
    {
      params,
    }
  )
}


export function fetchProduct(id) {

  return api.get(
    `products/${id}/`
  )
}


export function createProduct(
  data
) {

  return api.post(
    'products/',
    data
  )
}


export function updateProduct(
  id,
  data
) {

  return api.put(
    `products/${id}/`,
    data
  )
}


export function partialUpdateProduct(
  id,
  data
) {

  return api.patch(
    `products/${id}/`,
    data
  )
}


export function deleteProduct(id) {

  return api.delete(
    `products/${id}/`
  )
}


export function lowStockProducts(
  params
) {

  return api.get(
    'products/low_stock/',
    {
      params,
    }
  )
}


export function expiringSoonProducts(
  params
) {

  return api.get(
    'products/expiring_soon/',
    {
      params,
    }
  )
}
// =====================================================
// PRODUCT BATCHES
// =====================================================

export function fetchProductBatches(productId) {
  return api.get("inventory/", {
    params: {
      product: productId,
      is_active: true,
    },
  })
}

// =====================================================
// ORDERS
// =====================================================

// =====================================================
// BILLING / ORDERS
// =====================================================

export function createOrder(data) {
  return api.post("orders/", data)
}

export function listOrders(params = {}) {
  return api.get("orders/", {
    params,
  })
}

export function fetchOrder(id) {
  return api.get(`orders/${id}/`)
}

export function updateOrder(id, data) {
  return api.patch(`orders/${id}/`, data)
}

export function markOrderDelivered(id) {
  return api.post(`orders/${id}/mark_delivered/`)
}

// =====================================================
// PAYMENTS
// =====================================================

export function createRazorpayOrder(
  amount
) {

  return api.post(
    'payments/create-order/',
    {
      amount,
    }
  )
}


export function verifyRazorpayPayment(
  payload
) {

  return api.post(
    'payments/verify/',
    payload
  )
}


// =====================================================
// REPORTS
// =====================================================

export function getReports() {

  return api.get(
    'reports/'
  )
}

// =====================================================
// INVENTORY
// =====================================================

export function fetchInventory(params) {
  return api.get(
    'inventory/',
    {
      params,
    }
  )
}


export function fetchInventoryBatch(id) {
  return api.get(
    `inventory/${id}/`
  )
}


export function createInventoryBatch(data) {
  return api.post(
    'inventory/',
    data
  )
}


export function updateInventoryBatch(id, data) {
  return api.patch(
    `inventory/${id}/`,
    data
  )
}


export function deleteInventoryBatch(id) {
  return api.delete(
    `inventory/${id}/`
  )
}


export function stockIn(data) {
  return api.post(
    'inventory/stock-in/',
    data
  )
}


export function adjustStock(data) {
  return api.post(
    'inventory/adjust-stock/',
    data
  )
}


export function fetchLowStockInventory() {
  return api.get(
    'inventory/low-stock/'
  )
}


export function fetchExpiringInventory() {
  return api.get(
    'inventory/expiring/'
  )
}


export function fetchStockHistory() {
  return api.get(
    'inventory/stock-history/'
  )
}

// =====================================================
// EXPORT
// =====================================================

export default api