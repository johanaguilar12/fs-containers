import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Todo from './Todo'

describe('Todo component', () => {
  it('renders todo text and not done status with Set as done button', () => {
    const todo = {
      _id: '1',
      text: 'Learn Docker multi-stage builds',
      done: false,
    }
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()

    render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

    expect(screen.getByText('Learn Docker multi-stage builds')).toBeInTheDocument()
    expect(screen.getByText('This todo is not done')).toBeInTheDocument()

    fireEvent.click(screen.getByText('Set as done'))
    expect(completeTodo).toHaveBeenCalledTimes(1)
    expect(completeTodo).toHaveBeenCalledWith(todo)
  })

  it('renders done status without Set as done button and calls deleteTodo', () => {
    const todo = {
      _id: '2',
      text: 'Completed container task',
      done: true,
    }
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()

    render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

    expect(screen.getByText('Completed container task')).toBeInTheDocument()
    expect(screen.getByText('This todo is done')).toBeInTheDocument()
    expect(screen.queryByText('Set as done')).not.toBeInTheDocument()

    fireEvent.click(screen.getByText('Delete'))
    expect(deleteTodo).toHaveBeenCalledTimes(1)
    expect(deleteTodo).toHaveBeenCalledWith(todo)
  })
})
