import authorJson from './author.json'
import type { Post } from './index'
import postsJson from './posts.json'

export const posts = postsJson as Post[]
export const author = authorJson as { name: string; bio: string; image: string }
