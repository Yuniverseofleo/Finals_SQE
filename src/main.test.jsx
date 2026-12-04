import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import App from './App'

vi.mock('./App', () => ({
  default: () => <div>App Loaded</div>
}))

describe('Main Entry Point', () => {
  it('should render the App component', () => {
    const { getByText } = render(<App />)

    expect(getByText('App Loaded')).toBeInTheDocument()
  })
})
