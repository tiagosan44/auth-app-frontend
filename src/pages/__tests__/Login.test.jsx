import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import Login from '../Login'
import { useAuthStore } from '../../store/authStore'

// Mock the auth store
vi.mock('../../store/authStore')
vi.mock('react-hot-toast', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

const MockedLogin = () => (
  <BrowserRouter>
    <Login />
  </BrowserRouter>
)

describe('Login', () => {
  const mockLogin = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    useAuthStore.mockReturnValue({
      login: mockLogin,
      isLoading: false,
    })
  })

  it('renders login form', () => {
    render(<MockedLogin />)
    
    expect(screen.getByText('Sign in to your account')).toBeInTheDocument()
    expect(screen.getByLabelText('Username or Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
  })

  it('shows validation errors for empty fields', async () => {
    render(<MockedLogin />)
    
    const submitButton = screen.getByRole('button', { name: 'Sign in' })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Username or email is required')).toBeInTheDocument()
      expect(screen.getByText('Password is required')).toBeInTheDocument()
    })
  })

  it('submits form with valid data', async () => {
    mockLogin.mockResolvedValue({ success: true })
    
    render(<MockedLogin />)
    
    fireEvent.change(screen.getByLabelText('Username or Email'), {
      target: { value: 'testuser' }
    })
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' }
    })
    
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        usernameOrEmail: 'testuser',
        password: 'password123'
      })
    })
  })

  it('shows loading state when submitting', async () => {
    mockLogin.mockImplementation(() => new Promise(() => {})) // Never resolves
    
    render(<MockedLogin />)
    
    fireEvent.change(screen.getByLabelText('Username or Email'), {
      target: { value: 'testuser' }
    })
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' }
    })
    
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Sign in' })).toBeDisabled()
    })
  })

  it('has link to register page', () => {
    render(<MockedLogin />)
    
    const registerLink = screen.getByRole('link', { name: 'create a new account' })
    expect(registerLink).toHaveAttribute('href', '/register')
  })
})
