import Editor from '@monaco-editor/react'
import { Play, RotateCcw } from 'lucide-react'
import useVisualizerStore from '../../store/visualizerStore'

const DEFAULT_JAVA_CODE = '// Java Implementation\nclass Main {\n    public static void algorithm(int[] arr) {\n        // Implementation...\n    }\n}'

export default function CodeEditor() {
  const { algorithm, runAlgorithm, reset, theme } = useVisualizerStore()

  const codeText = algorithm?.code || DEFAULT_JAVA_CODE

  return (
    <div className="panel flex flex-col h-full overflow-hidden">
      {/* Minimal Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--border)] shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] rounded px-2 py-1 text-[var(--text)]">
            Java
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {algorithm?.id ? `${algorithm.id}.java` : ''}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={reset} 
            className="btn-icon h-7 w-7" 
            title="Reset Visualization"
          >
            <RotateCcw size={14} />
          </button>
          <button 
            onClick={runAlgorithm} 
            className="btn-primary h-7 px-3 text-xs"
            disabled={!algorithm}
          >
            <Play size={12} fill="currentColor" /> Run
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 relative">
        <Editor
          height="100%"
          language="java"
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          value={codeText}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            lineHeight: 24,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            readOnly: true,
            renderLineHighlight: 'all',
          }}
        />
      </div>
    </div>
  )
}
