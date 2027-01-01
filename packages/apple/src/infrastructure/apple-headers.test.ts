import { describe, expect, it } from 'vitest'

import { DEFAULT_APPLE_CONFIG } from '@apple/domain/config.ts'
import type { AnisetteData } from '@apple/domain/types.ts'
import { appleHeaders } from '@apple/infrastructure/apple-headers.ts'
import type { AppleDeps } from '@apple/types.ts'

describe('appleHeaders', () => {
  it('sends a serial number with `cpd`', () => {
    expect(DEFAULT_APPLE_CONFIG.cpdAnisetteHeaders).toContain(
      'X-Apple-I-SRL-NO'
    )
  })

  it('names the calling app, which GrandSlam requires', () => {
    const headers = appleHeaders(
      { config: DEFAULT_APPLE_CONFIG } as AppleDeps,
      { identity: DEFAULT_APPLE_CONFIG.defaultIdentity } as AnisetteData
    )

    expect(headers['X-Apple-Client-App-Name']).toBe('IPAForge')
    expect(headers['X-Apple-I-Client-Bundle-Id']).toBe(
      'io.github.sirready.ipaforge'
    )
  })
})
