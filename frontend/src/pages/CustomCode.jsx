import { useState, useCallback } from 'react'
import Editor from '@monaco-editor/react'
import { Play, RotateCcw, Terminal, Info } from 'lucide-react'

const STARTER = {
  javascript: `// Write your algorithm here
// Use console.log() to see output

function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        console.log(\`Swapped: \${arr}\`);
      }
    }
  }
  return arr;
}

const input = [64, 34, 25, 12, 22, 11, 90];
const result = bubbleSort([...input]);
console.log('Sorted:', result);
`,
  python: `# Python is shown for reference (syntax highlighting only)
# Execution is JavaScript-only in this sandbox

def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

arr = [64, 34, 25, 12, 22, 11, 90]
print(bubble_sort(arr))
`,
  java: `// Java shown for syntax highlighting only
// Execution is JavaScript-only in this sandbox

public class BubbleSort {
    public static int[] sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                }
            }
        }
        return arr;
    }
}
`,
}

const FORBIDDEN = ['process', 'require', 'import', 'fetch', 'XMLHttpRequest', 'document.body', 'localStorage', 'child_process']

function runCode(code) {
  const logs = [], errors = []
  const mockConsole = {
    log: (...a) => logs.push(a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ')),
    error: (...a) => errors.push(a.map(String).join(' ')),
    warn: (...a) => logs.push('[warn] ' + a.map(String).join(' ')),
    info: (...a) => logs.push('[info] ' + a.map(String).join(' ')),
  }
  for (const kw of FORBIDDEN) {
    if (code.includes(kw)) return { logs, errors: [`Forbidden: "${kw}" is not allowed.`], success: false }
  }
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function('console', `"use strict";\n${code}`)
    fn(mockConsole)
    return { logs, errors, success: true }
  } catch (e) {
    return { logs, errors: [e.message], success: false }
  }
}

export default function CustomCode() {
  const [lang, setLang] = useState('javascript')
  const [code, setCode] = useState(STARTER.javascript)
  const [output, setOutput] = useState(null)
  const [running, setRunning] = useState(false)

  const handleLangChange = (l) => {
    setLang(l)
    setCode(STARTER[l] || STARTER.javascript)
    setOutput(null)
  }

  const handleRun = useCallback(() => {
    if (lang !== 'javascript') {
      setOutput({ logs: [], errors: ['Only JavaScript can be executed in the browser sandbox.'], success: false })
      return
    }
    setRunning(true)
    setOutput(null)
    setTimeout(() => {
      const result = runCode(code)
      setOutput(result)
      setRunning(false)
    }, 80)
  }, [code, lang])

  return (
    <div className="pt-14 max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-5">
        <h1 className="page-title mb-1">Custom Code</h1>
        <p className="text-gh-subtle text-sm">Write JavaScript and execute it in a browser sandbox. Python/Java shown with syntax highlighting only.</p>
      </div>

      {/* Controls bar */}
      <div className="flex items-center gap-3 mb-4">
        {/* Language tabs */}
        <div className="flex items-center border rounded-md overflow-hidden" style={{ borderColor: '#30363d' }}>
          {['javascript', 'python', 'java'].map(l => (
            <button
              key={l}
              id={`lang-${l}`}
              className="px-3 py-1.5 text-xs font-medium transition-colors"
              style={{
                background: lang === l ? '#2f81f7' : 'transparent',
                color: lang === l ? '#fff' : '#8b949e',
              }}
              onClick={() => handleLangChange(l)}
            >
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex-1" />

        <button
          className="btn-ghost text-xs"
          onClick={() => { setCode(STARTER[lang]); setOutput(null) }}
        >
          <RotateCcw size={13} /> Reset
        </button>
        <button
          id="execute-btn"
          className="btn-success text-sm"
          onClick={handleRun}
          disabled={running}
        >
          <Play size={14} />
          {running ? 'Running…' : 'Run Code'}
        </button>
      </div>

      {/* Editor + Output */}
      <div className="flex gap-4 h-[calc(100vh-240px)] min-h-[460px]">
        {/* Editor */}
        <div className="flex-1 card overflow-hidden flex flex-col">
          <div className="px-3 py-1.5 flex items-center gap-2 border-b" style={{ borderColor: '#21262d', background: '#0d1117' }}>
            <div className="flex gap-1">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#f85149' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#d29922' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#3fb950' }} />
            </div>
            <span className="text-xs font-mono text-gh-subtle">main.{lang === 'javascript' ? 'js' : lang === 'python' ? 'py' : 'java'}</span>
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              language={lang === 'javascript' ? 'javascript' : lang === 'python' ? 'python' : 'java'}
              value={code}
              onChange={v => setCode(v || '')}
              options={{ minimap: { enabled: false }, fontSize: 13, scrollBeyondLastLine: false, lineNumbers: 'on', wordWrap: 'on' }}
              theme="vs-dark"
            />
          </div>
        </div>

        {/* Output */}
        <div className="w-80 xl:w-96 card flex flex-col overflow-hidden">
          <div className="px-3 py-2 border-b flex items-center gap-2" style={{ borderColor: '#21262d', background: '#0d1117' }}>
            <Terminal size={13} className="text-gh-subtle" />
            <span className="text-xs font-mono text-gh-subtle">Output</span>
            {output && (
              <span className="ml-auto text-[10px] font-semibold" style={{ color: output.success ? '#3fb950' : '#f85149' }}>
                {output.success ? '● OK' : '● Error'}
              </span>
            )}
          </div>

          <div className="flex-1 overflow-auto p-3 font-mono text-xs">
            {!output && !running && (
              <p className="text-gh-subtle">Run your code to see output here...</p>
            )}
            {running && (
              <p className="text-gh-blue">Executing...</p>
            )}
            {output && (
              <div className="space-y-1">
                {output.logs.map((line, i) => (
                  <div key={i} className="text-gh-text">{line}</div>
                ))}
                {output.errors.map((line, i) => (
                  <div key={i} className="text-danger">{line}</div>
                ))}
                {output.success && output.logs.length === 0 && (
                  <div className="text-gh-subtle">No output. Use console.log() to print values.</div>
                )}
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="border-t p-3 space-y-1.5" style={{ borderColor: '#21262d' }}>
            <div className="flex items-center gap-1.5 text-xs text-gh-subtle">
              <Info size={11} />
              <span className="font-semibold">Sandbox Tips</span>
            </div>
            <ul className="text-[11px] text-gh-subtle space-y-0.5">
              <li>• Use <code className="text-gh-blue">console.log()</code> for output</li>
              <li>• JavaScript only (in-browser sandbox)</li>
              <li>• No network, file system, or eval access</li>
              <li>• For full visualization → use the Visualizer page</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
