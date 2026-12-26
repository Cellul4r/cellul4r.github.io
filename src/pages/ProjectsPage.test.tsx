import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'
import { ProjectsPage } from './ProjectsPage'

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  })
})

it('renders all three completed projects with engineering highlights, full stacks, and truthful links', () => {
  render(<MemoryRouter><ProjectsPage /></MemoryRouter>)

  expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/Built in teams/)

  const noona = screen.getByRole('heading', { name: 'Noona Appointment' }).closest('article')!
  expect(within(noona).getByRole('list', { name: 'Noona Appointment engineering highlights' })).toBeTruthy()
  for (const tech of ['Vue 3', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'Vercel']) {
    expect(within(noona).getByText(tech)).toBeTruthy()
  }
  expect(within(noona).getByRole('link', { name: 'Live site' }).getAttribute('href')).toBe('https://noona-appointment.vercel.app/')
  expect(within(noona).getByRole('link', { name: 'Source' }).getAttribute('href')).toBe('https://github.com/Cellul4r/noona-appointment-web-app')

  const finance = screen.getByRole('heading', { name: 'LLM Financial Advisor' }).closest('article')!
  expect(within(finance).getByRole('list', { name: 'LLM Financial Advisor engineering highlights' })).toBeTruthy()
  expect(within(finance).getByRole('link', { name: 'Source' }).getAttribute('href')).toBe('https://github.com/Cellul4r/llm-financial-advisor')
  expect(within(finance).queryByRole('link', { name: /Live|Play/i })).toBeNull()

  const typing = screen.getByRole('heading', { name: 'Typing VS Demon' }).closest('article')!
  expect(within(typing).getByRole('list', { name: 'Typing VS Demon engineering highlights' })).toBeTruthy()
  expect(within(typing).getByRole('link', { name: 'Play game' }).getAttribute('href')).toBe('https://cellul4r.github.io/typing_vs_demon_game/')
  expect(within(typing).getByRole('link', { name: 'Source' }).getAttribute('href')).toBe('https://github.com/Cellul4r/typing_vs_demon_game')
})
