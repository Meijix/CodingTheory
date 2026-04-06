import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Quiz from '../../src/platform/components/Quiz'

const mockQuestions = [
  {
    question: 'Pregunta de prueba',
    options: ['Opción A', 'Opción B', 'Opción C'],
    answer: 1,
    explanation: 'B es correcta',
  },
  {
    question: 'Segunda pregunta',
    options: ['X', 'Y'],
    answer: 0,
  },
]

describe('Quiz', () => {
  beforeEach(() => {
    try { localStorage.clear() } catch { /* jsdom may not support clear */ }
    // Reset storage for quiz keys
    try { localStorage.removeItem('quiz-test-answers'); localStorage.removeItem('quiz-test-revealed') } catch {}
    try { localStorage.removeItem('quiz-test2-answers'); localStorage.removeItem('quiz-test2-revealed') } catch {}
  })

  it('renderiza el título y número de preguntas', () => {
    render(<Quiz id="test" title="Quiz Test" questions={mockQuestions} />)
    expect(screen.getByText('Quiz Test')).toBeInTheDocument()
    expect(screen.getByText('2 preguntas')).toBeInTheDocument()
  })

  it('renderiza todas las preguntas', () => {
    render(<Quiz id="test" title="Test" questions={mockQuestions} />)
    expect(screen.getByText(/Pregunta de prueba/)).toBeInTheDocument()
    expect(screen.getByText(/Segunda pregunta/)).toBeInTheDocument()
  })

  it('botón verificar deshabilitado sin respuestas', () => {
    render(<Quiz id="test" title="Test" questions={mockQuestions} />)
    const button = screen.getByText('Verificar respuestas')
    expect(button).toBeDisabled()
  })

  it('permite seleccionar opciones', () => {
    render(<Quiz id="test2" title="Test" questions={mockQuestions} />)
    const optionB = screen.getByText('Opción B')
    fireEvent.click(optionB)
    // Check that the option gets highlighted (has indigo border)
    expect(optionB.closest('button')).toHaveClass('border-indigo-400')
  })
})
