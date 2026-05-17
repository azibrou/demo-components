#!/usr/bin/env node
/** Re-export from Demo — run `npm run components:export` in the Demo repo. */
import { execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../Demo')
execSync('npm run components:export', { cwd: demo, stdio: 'inherit' })
