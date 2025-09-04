import { render, screen, waitFor } from '@testing-library/react'
import { LoginForm } from '@/components/auth/login-form'
import userEvent from '@testing-library/user-event'

const mockLogin = jest.fn()
const mockUseAuthStore = jest.fn()

jest.mock('@/store/authStore', () => ({
  useAuthStore: () => mockUseAuthStore()
}))

jest.mock('next/navigation', () => ({
  redirect: jest.fn(),
}))
const mockRedirect = jest.mocked(require('next/navigation').redirect)

jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  }
}))

describe('LoginForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseAuthStore.mockReturnValue({
      login: mockLogin,
      isLoading: false,
    })
  })

  test('renders login form correctly', () => {
    render(<LoginForm />)
    
    expect(screen.getByText('Log in to Beincom')).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Log In/i })).toBeInTheDocument()
    expect(screen.getByText('Continue with Google')).toBeInTheDocument()
  })

  test('allows user to type in input fields', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    
    expect(emailInput).toHaveValue('test@example.com')
    expect(passwordInput).toHaveValue('password123')
  })

  test('toggles password visibility', async () => {
    const user = userEvent.setup()
    const { container } = render(<LoginForm />)
    
    const passwordInput = screen.getByLabelText(/password/i)
    const toggleButton = container.querySelector('#toggle-password')
    
    expect(passwordInput).toHaveAttribute('type', 'password')
    await user.click(toggleButton!)
    expect(passwordInput).toHaveAttribute('type', 'text')
    
    await user.click(toggleButton!)
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  test('shows validation errors for empty fields', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const submitButton = screen.getByRole('button', { name: /log in/i })
    
    await user.click(submitButton)
    
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
  })

  test('shows validation error for invalid email', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const submitButton = screen.getByRole('button', { name: /log in/i })
    
    await user.type(emailInput, 'invalid-email@123')
    await user.click(submitButton)
    
    expect(screen.getByText('Invalid email address')).toBeInTheDocument()
  })

  test('shows validation error for short password', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /log in/i })
    
    await user.type(passwordInput, '123')
    await user.click(submitButton)
    
    expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument()
  })

  test('calls login function with correct data on successful submission', async () => {
    const user = userEvent.setup()
    mockLogin.mockResolvedValue(true)
    
    render(<LoginForm />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /log in/i })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)
    
    expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123')
  })

  test('shows error toast on failed login', async () => {
    const user = userEvent.setup()
    const { toast } = require('sonner')
    mockLogin.mockResolvedValue(false)
    
    render(<LoginForm />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /log in/i })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'wrongpassword')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Login failed', {
        description: 'Invalid email or password.',
      })
    })
    
    expect(mockRedirect).not.toHaveBeenCalled()
  })

  test('shows loading state when submitting', () => {
    mockUseAuthStore.mockReturnValue({
      login: mockLogin,
      isLoading: true,
    })
    
    render(<LoginForm />)
    
    const submitButton = screen.getByRole('button', { name: /logging in/i })
    expect(submitButton).toBeDisabled()
  })

  test('contains navigation links', () => {
    render(<LoginForm />)
    
    expect(screen.getByRole('link', { name: /forgot password/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /sign up/i })).toBeInTheDocument()
  })
})
