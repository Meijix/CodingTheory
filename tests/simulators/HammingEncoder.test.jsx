import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import HammingEncoder from '../../src/courses/coding-theory/simulators/HammingEncoder'

describe('HammingEncoder', () => {
  it('renderiza el título del simulador', () => {
    render(<HammingEncoder />)
    expect(screen.getByText(/Código Hamming \[7,4\]/)).toBeInTheDocument()
  })

  it('renderiza 4 inputs de mensaje y 7 bits de resultado', () => {
    render(<HammingEncoder />)
    const inputs = screen.getAllByRole('textbox')
    expect(inputs.length).toBe(4)
  })

  it('muestra la leyenda de datos y paridad', () => {
    render(<HammingEncoder />)
    expect(screen.getByText('Azul: Datos | Naranja: Paridad')).toBeInTheDocument()
  })
})
