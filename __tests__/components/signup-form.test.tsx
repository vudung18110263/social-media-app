import { render, screen, waitFor } from '@testing-library/react'
import { SignupForm } from '@/components/auth/signup-form'
import userEvent from '@testing-library/user-event'

const mockSignup = jest.fn()
const mockUseAuthStore = jest.fn()

jest.mock('@/store/authStore', () => ({
  useAuthStore: () => mockUseAuthStore()
}))

jest.mock('next/navigation', () => ({
  redirect: jest.fn(),
}))

jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  }
}))

describe('SignupForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseAuthStore.mockReturnValue({
      signup: mockSignup,
      isLoading: false,
    })
  })

  test('renders signup form correctly', () => {
    render(<SignupForm />)
    
    expect(screen.getByText('Join Beincom')).toBeInTheDocument()
    expect(screen.getByText('Create your account to get started with our community.')).toBeInTheDocument()
    
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument()
    
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument()
    expect(screen.getByText('Continue with Google')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /sign in/i })).toBeInTheDocument()
  })

  test('allows user to type in all input fields', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const nameInput = screen.getByLabelText(/full name/i)
    const emailInput = screen.getByLabelText(/^email$/i)
    const passwordInput = screen.getByLabelText(/^password$/i)
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    
    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    
    expect(nameInput).toHaveValue('John Doe')
    expect(emailInput).toHaveValue('john@example.com')
    expect(passwordInput).toHaveValue('Password123')
    expect(confirmPasswordInput).toHaveValue('Password123')
  })

  test('validation errors for empty fields', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const submitButton = screen.getByRole('button', { name: /sign up/i })
    await user.click(submitButton)
    
    expect(screen.getByText('Full name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
    expect(screen.getByText('Please confirm your password')).toBeInTheDocument()
  })

  test('validation error for short name', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const nameInput = screen.getByLabelText(/full name/i)
    const submitButton = screen.getByRole('button', { name: /sign up/i })
    
    await user.type(nameInput, 'A')
    await user.click(submitButton)
    
    expect(screen.getByText('Name must be at least 2 characters')).toBeInTheDocument()
  })

  test('validation error for invalid email', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText(/^email$/i)
    const submitButton = screen.getByRole('button', { name: /sign up/i })
    
    await user.type(emailInput, 'invalid-email@13')
    await user.click(submitButton)
    
    expect(screen.getByText('Invalid email address')).toBeInTheDocument()
  })

  test('validation error for short password', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const passwordInput = screen.getByLabelText(/^password$/i)
    const submitButton = screen.getByRole('button', { name: /sign up/i })
    
    await user.type(passwordInput, '123')
    await user.click(submitButton)
    
    expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument()
  })

  test('validation error for weak password', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const passwordInput = screen.getByLabelText(/^password$/i)
    const submitButton = screen.getByRole('button', { name: /sign up/i })
    
    await user.type(passwordInput, 'weakpassword')
    await user.click(submitButton)
    
    expect(screen.getByText('Password must contain uppercase, lowercase, and number')).toBeInTheDocument()
  })

  test('validation error when passwords do not match', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const passwordInput = screen.getByLabelText(/^password$/i)
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: /sign up/i })
    
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'DifferentPassword123')
    await user.click(submitButton)
    
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
  })

  test('signup successful', async () => {
    const user = userEvent.setup()
    mockSignup.mockResolvedValue(true)
    
    render(<SignupForm />)
    
    const nameInput = screen.getByLabelText(/full name/i)
    const emailInput = screen.getByLabelText(/^email$/i)
    const passwordInput = screen.getByLabelText(/^password$/i)
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: /sign up/i })
    
    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)
    
    expect(mockSignup).toHaveBeenCalledWith('John Doe', 'john@example.com', 'Password123')
  })

  test('toast on successful signup', async () => {
    const user = userEvent.setup()
    const { toast } = require('sonner')
    mockSignup.mockResolvedValue(true)
    
    render(<SignupForm />)
    
    await fillValidForm(user)
    
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith('Account created!', {
        description: 'Welcome to Beincom! You can now start exploring.',
      })
    })
  })

  test('toast on failed signup', async () => {
    const user = userEvent.setup()
    const { toast } = require('sonner')
    mockSignup.mockResolvedValue(false)
    
    render(<SignupForm />)
    
    await fillValidForm(user)
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Signup failed', {
        description: 'Something went wrong. Please try again.',
      })
    })
  })

  test('loading state when submitting', () => {
    mockUseAuthStore.mockReturnValue({
      signup: mockSignup,
      isLoading: true,
    })
    
    render(<SignupForm />)
    
    const submitButton = screen.getByRole('button', { name: /creating account/i })
    expect(submitButton).toBeDisabled()
  })

  test('contains correct navigation link to login', () => {
    render(<SignupForm />)
    
    const loginLink = screen.getByRole('link', { name: /sign in/i })
    expect(loginLink).toHaveAttribute('href', '/login')
  })
})

async function fillValidForm(user: any) {
  const nameInput = screen.getByLabelText(/full name/i)
  const emailInput = screen.getByLabelText(/^email$/i)
  const passwordInput = screen.getByLabelText(/^password$/i)
  const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
  const submitButton = screen.getByRole('button', { name: /sign up/i })
  
  await user.type(nameInput, 'John Doe')
  await user.type(emailInput, 'john@example.com')
  await user.type(passwordInput, 'Password123')
  await user.type(confirmPasswordInput, 'Password123')
  await user.click(submitButton)
}
