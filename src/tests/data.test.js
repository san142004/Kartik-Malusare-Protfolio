import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'

describe('centralized demo data', () => {
  it('uses unique project slugs', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('marks profile content as demo and leaves unavailable contact values empty', () => {
    expect(profile.isDemo).toBe(true)
    expect(profile.email).toBe('')
    expect(profile.resumePath).toBeNull()
  })

  it('marks project records as demo', () => {
    projects.forEach((project) => expect(project.isDemo).toBe(true))
  })
})
