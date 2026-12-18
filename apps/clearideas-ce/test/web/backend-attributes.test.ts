import { expect, it } from 'vitest'
import { createFakeBackend } from './fixtures/backend'

it('merges profile preferences without copying prototype keys at any depth', async () => {
  const backend = createFakeBackend()
  const patch = (attributes: object) =>
    backend.handle('/api/profile', {
      method: 'PATCH',
      body: JSON.stringify({ attributes }),
    })
  expect((await patch({ preferences: { theme: 'light' } })).status).toBe(200)
  const response = await patch({
    preferences: { themeName: 'blue', ['__proto__']: null, constructor: {}, prototype: true },
  })
  expect(response.status).toBe(200)
  const { preferences } = backend.state.profile.attributes as Record<string, unknown>
  expect(preferences).toEqual({ theme: 'light', themeName: 'blue' })
  expect(Object.getPrototypeOf(preferences)).toBe(Object.prototype)
})
