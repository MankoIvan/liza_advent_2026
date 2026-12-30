import { createHash } from 'node:crypto'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), 'ADVENT_')
  const user = env.ADVENT_USER_PASSWORD
  const admin = env.ADVENT_ADMIN_PASSWORD

  if (!user || !admin || user === admin) {
    throw new Error('Задай два разных пароля: ADVENT_USER_PASSWORD и ADVENT_ADMIN_PASSWORD (в окружении или .env.local).')
  }

  const hashPassword = (password: string) => createHash('sha256').update(password).digest('hex')

  const version = command === 'build' ? Date.now() : 0

  return {
    server: {
      // Preserve Vite's default exclusions when adding private local sources.
      fs: { deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**', '**/research/**', '**/wrapped/**'] },
      watch: { ignored: ['**/research/**', '**/wrapped/**'] },
    },
    plugins: [react(), {
      name: 'calendar-version',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version }) })
      },
    }],
    define: {
      __BUILD_VERSION__: version,
      __ADVENT_PASSWORD_HASHES__: JSON.stringify({ user: hashPassword(user), admin: hashPassword(admin) }),
    },
  }
})
