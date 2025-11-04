import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { jwtDecode } from 'jwt-decode'
import { authAPI } from '../services/api'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isLoading: false,
      error: null,

      // Actions
      setAuth: (user, accessToken, refreshToken) => {
        set({ user, accessToken, refreshToken, error: null })
      },

      setLoading: (isLoading) => {
        set({ isLoading })
      },

      setError: (error) => {
        set({ error })
      },

      clearAuth: () => {
        set({ user: null, accessToken: null, refreshToken: null, error: null })
      },

      // Initialize auth from stored tokens
      initializeAuth: async () => {
        const { accessToken, refreshToken } = get()
        
        if (!accessToken || !refreshToken) {
          set({ isLoading: false })
          return
        }

        try {
          set({ isLoading: true })
          
          // Check if access token is expired
          const decodedToken = jwtDecode(accessToken)
          const isExpired = decodedToken.exp * 1000 < Date.now()
          
          if (isExpired) {
            // Try to refresh the token
            const response = await authAPI.refreshToken({ refreshToken })
            const { accessToken: newAccessToken, refreshToken: newRefreshToken, user } = response.data.data
            
            set({ 
              user, 
              accessToken: newAccessToken, 
              refreshToken: newRefreshToken,
              isLoading: false 
            })
          } else {
            // Token is still valid, get user info
            const response = await authAPI.getCurrentUser()
            set({ user: response.data.data, isLoading: false })
          }
        } catch (error) {
          console.error('Auth initialization failed:', error)
          set({ user: null, accessToken: null, refreshToken: null, isLoading: false })
        }
      },

      // Login
      login: async (credentials) => {
        try {
          set({ isLoading: true, error: null })
          
          const response = await authAPI.login(credentials)
          const { accessToken, refreshToken, user } = response.data.data
          
          set({ user, accessToken, refreshToken, isLoading: false })
          return { success: true }
        } catch (error) {
          const errorMessage = error.response?.data?.message || 'Login failed'
          set({ error: errorMessage, isLoading: false })
          return { success: false, error: errorMessage }
        }
      },

      // Register
      register: async (userData) => {
        try {
          set({ isLoading: true, error: null })
          
          const response = await authAPI.register(userData)
          const { accessToken, refreshToken, user } = response.data.data
          
          set({ user, accessToken, refreshToken, isLoading: false })
          return { success: true }
        } catch (error) {
          const errorMessage = error.response?.data?.message || 'Registration failed'
          set({ error: errorMessage, isLoading: false })
          return { success: false, error: errorMessage }
        }
      },

      // Logout
      logout: async () => {
        try {
          const { refreshToken } = get()
          if (refreshToken) {
            await authAPI.logout({ refreshToken })
          }
        } catch (error) {
          console.error('Logout error:', error)
        } finally {
          set({ user: null, accessToken: null, refreshToken: null, error: null })
        }
      },

      // Check if user has specific role
      hasRole: (role) => {
        const { user } = get()
        return user?.roles?.includes(role) || false
      },

      // Check if user is admin
      isAdmin: () => {
        return get().hasRole('ADMIN')
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user
      })
    }
  )
)

export { useAuthStore }
