import { execFileSync, spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const backend = resolve(import.meta.dirname, '../Debt_back')
  const port = loadEnv(mode, backend, 'PORT').PORT || '4000'
  const target = 'http://127.0.0.1:' + port

  return {
    server: { proxy: { '/api': target } },
    plugins: [
      react(),
      {
        name: 'local-debt-api',
        async configureServer(server) {
          if (server.config.env.VITE_API_URL || !existsSync(resolve(backend, 'src/server.ts'))) return
          try {
            await fetch(target + '/health', { signal: AbortSignal.timeout(2000) })
            return
          } catch (error) {
            if ((error as { cause?: NodeJS.ErrnoException }).cause?.code !== 'ECONNREFUSED') {
              throw error
            }
          }

          const output = mkdtempSync(resolve(tmpdir(), 'debt-api-'))
          const cleanup = () => rmSync(output, { recursive: true, force: true })
          try {
            execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '--outDir', output], {
              cwd: backend,
              stdio: 'inherit',
            })
          } catch (error) {
            cleanup()
            throw error
          }
          const api = spawn(process.execPath, [resolve(output, 'server.js')], {
            cwd: backend,
            stdio: 'inherit',
            env: { ...process.env, NODE_PATH: resolve(backend, 'node_modules') },
          })
          const stop = () => { api.kill() }
          process.once('exit', stop)
          server.httpServer?.once('close', stop)
          api.once('exit', () => {
            process.off('exit', stop)
            cleanup()
          })
        },
      },
    ],
  }
})
