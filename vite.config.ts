import { createHash } from 'node:crypto'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'ADVENT_')
  const user = env.ADVENT_USER_PASSWORD
  const admin = env.ADVENT_ADMIN_PASSWORD

  if (!user || !admin || user === admin) {
    throw new Error('Задай два разных пароля: ADVENT_USER_PASSWORD и ADVENT_ADMIN_PASSWORD (в окружении или .env.local).')
  }

  const hashPassword = (password: string) => createHash('sha256').update(password).digest('hex')

  return {
    plugins: [react()],
    define: {
      __ADVENT_PASSWORD_HASHES__: JSON.stringify({ user: hashPassword(user), admin: hashPassword(admin) }),
    },
  }
})
