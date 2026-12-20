import { render, screen } from '@testing-library/react'
import App from './App'

test('App рендерится без падения', () => {
  render(<App />)
  expect(document.body).toBeInTheDocument()
})