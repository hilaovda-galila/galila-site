import casesJson from './cases.json'
import type { Block } from './index'

export const cases = casesJson as { metaTitle: string; description: string; blocks: Block[] }
