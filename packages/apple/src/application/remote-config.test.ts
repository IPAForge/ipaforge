import { describe, expect, it } from 'vitest'

import { createRemoteConfig } from '@apple/application/remote-config.ts'
import { resolveAppleConfig } from '@apple/domain/config.ts'
import type { AppleDeps } from '@apple/types.ts'
import { silentLogger } from '@ipaforge/kernel'

const depsServing = (body: unknown) =>
  ({
    config: resolveAppleConfig(),
    clock: { now: () => new Date(0) },
    logger: silentLogger,
    sleep: async () => {},
    random: () => 0,
    http: {
      request: async () => ({
        status: 200,
        headers: {},
        body: new Response(JSON.stringify(body)).body as ReadableStream<
          Uint8Array<ArrayBuffer>
        >
      })
    }
  }) as unknown as AppleDeps

describe('createRemoteConfig', () => {
  it('overrides the built-in values', async () => {
    const deps = depsServing({ serialNumber: 'REMOTE', userAgent: 'agent' })
    await createRemoteConfig(deps)()

    expect(deps.config.xcode.serialNumber).toBe('REMOTE')
    expect(deps.config.defaultIdentity.userAgent).toBe('agent')
    expect(deps.config.xcode.clientAppName).toBe('IPAForge')
  })

  it('ignores a file with a header injection', async () => {
    const deps = depsServing({ serialNumber: 'a\r\nX: y' })
    await createRemoteConfig(deps)()

    expect(deps.config.xcode.serialNumber).toBe('C02000010000')
  })
})
