import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'

describe('portfolio data', () => {
  it('uses unique project slugs', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('uses supplied identity and contact without a resume', () => {
    expect(profile.isDemo).toBe(false)
    expect(profile.name).toBe('Kartik Malusare')
    expect(profile.email).toBe('kartikmalusare730@gmail.com')
    expect(profile.resumePath).toBeNull()
  })

  it('keeps December reported totals separate from verified metrics and November results', () => {
    expect(projects.map((item) => item.slug)).toEqual(['webinar-leads', 'webinar-november'])
    expect(projects[0].reportedResults.map(({ value }) => value)).toEqual([156, 17.4, 2714.35, 45901, 38123, 1.2])
    expect(projects[1].reportedResults).toBeUndefined()
    projects.forEach((project) => {
      expect(project.isDemo).toBe(false)
      expect(project.metrics).toEqual([])
    })
  })
})
