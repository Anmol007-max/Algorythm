const express = require('express')
const router = express.Router()

const FORBIDDEN = [
  'require', 'import', 'process', 'eval', '__dirname', '__filename',
  'Buffer', 'global', 'fs', 'child_process', 'exec', 'spawn',
  'fetch', 'XMLHttpRequest', 'WebSocket', 'postMessage',
  'document', 'window', 'navigator', 'localStorage',
]

function isCodeSafe(code) {
  for (const keyword of FORBIDDEN) {
    if (code.includes(keyword)) {
      return { safe: false, violation: keyword }
    }
  }
  return { safe: true }
}

function sandboxExecute(code) {
  const logs = []
  const errors = []

  const sandboxConsole = {
    log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
    error: (...args) => errors.push(args.map(String).join(' ')),
    warn: (...args) => logs.push('[warn] ' + args.map(String).join(' ')),
    info: (...args) => logs.push('[info] ' + args.map(String).join(' ')),
  }

  // Wrap code in a secure function with only whitelisted globals
  const wrappedCode = `
    "use strict";
    (function(console, Math, parseInt, parseFloat, Number, String, Boolean, Array, Object, JSON, isNaN, isFinite) {
      ${code}
    })(sandboxConsole, Math, parseInt, parseFloat, Number, String, Boolean, Array, Object, JSON, isNaN, isFinite)
  `

  try {
    // Use Function constructor (avoids eval, but still sandboxed by our parameter isolation)
    const fn = new Function('sandboxConsole', wrappedCode)
    fn(sandboxConsole)
    return { output: logs, errors, success: true }
  } catch (e) {
    return { output: logs, errors: [e.message], success: false, error: e.message }
  }
}

// POST /api/execute
router.post('/', (req, res) => {
  const { code } = req.body

  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'Code is required and must be a string.' })
  }

  if (code.length > 10000) {
    return res.status(400).json({ error: 'Code exceeds maximum length of 10,000 characters.' })
  }

  const { safe, violation } = isCodeSafe(code)
  if (!safe) {
    return res.status(400).json({
      error: `Code contains a forbidden keyword: "${violation}". For security, certain Node.js APIs are not allowed.`
    })
  }

  const result = sandboxExecute(code)

  return res.json({
    output: result.output,
    error: result.error || (result.errors.length > 0 ? result.errors.join('\n') : null),
    success: result.success,
  })
})

module.exports = router
