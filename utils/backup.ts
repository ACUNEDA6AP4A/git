import type { Dynamic } from '../types'
import type { Tag } from '../types'
import type { User } from '../types'
import type { Settings } from '../types'

export const BACKUP_VERSION = 1

export interface LifeBackupV1 {
  version: number
  exportedAt: string
  dynamics: Dynamic[]
  tags: Tag[]
  user: User
  settings: Settings
}

export function buildBackupPayload(
  dynamics: Dynamic[],
  tags: Tag[],
  user: User,
  settings: Settings
): LifeBackupV1 {
  return {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    dynamics: JSON.parse(JSON.stringify(dynamics)) as Dynamic[],
    tags: JSON.parse(JSON.stringify(tags)) as Tag[],
    user: JSON.parse(JSON.stringify(user)) as User,
    settings: JSON.parse(JSON.stringify(settings)) as Settings
  }
}

export function serializeBackup(data: LifeBackupV1): string {
  return JSON.stringify(data, null, 2)
}

export function parseBackupJson(text: string): LifeBackupV1 | null {
  try {
    const o = JSON.parse(text) as Partial<LifeBackupV1>
    if (o.version !== BACKUP_VERSION || !Array.isArray(o.dynamics)) return null
    return o as LifeBackupV1
  } catch {
    return null
  }
}

export function downloadJsonOnH5(filename: string, json: string) {
  if (typeof document === 'undefined') return false
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
  return true
}
