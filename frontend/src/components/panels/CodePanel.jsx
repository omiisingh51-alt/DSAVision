/**
 * CodePanel Component
 * Displays syntax-highlighted code with active line tracking.
 * Renders code only - does NOT control execution flow.
 */

const defaultCode = [
  { text: 'void merge(int arr[], int l, int m, int r) {', tokens: [{ type: 'keyword', value: 'void' }, { type: 'function', value: ' merge' }, { type: 'default', value: '(int arr[], int l, int m, int r) {' }] },
  { text: '  int n1 = m - l + 1;', tokens: [{ type: 'default', value: '  ' }, { type: 'type', value: 'int' }, { type: 'default', value: ' n1 = m - l + ' }, { type: 'number', value: '1' }, { type: 'default', value: ';' }] },
  { text: '  int n2 = r - m;', tokens: [{ type: 'default', value: '  ' }, { type: 'type', value: 'int' }, { type: 'default', value: ' n2 = r - m;' }] },
  { text: '', tokens: [] },
  { text: '  int L[] = new int[n1];', tokens: [{ type: 'default', value: '  ' }, { type: 'type', value: 'int' }, { type: 'default', value: ' L[] = ' }, { type: 'keyword', value: 'new' }, { type: 'default', value: ' ' }, { type: 'type', value: 'int' }, { type: 'default', value: '[n1];' }] },
  { text: '  int R[] = new int[n2];', tokens: [{ type: 'default', value: '  ' }, { type: 'type', value: 'int' }, { type: 'default', value: ' R[] = ' }, { type: 'keyword', value: 'new' }, { type: 'default', value: ' ' }, { type: 'type', value: 'int' }, { type: 'default', value: '[n2];' }] },
  { text: '', tokens: [] },
  { text: '  for(int i = 0; i < n1; ++i)', tokens: [{ type: 'default', value: '  ' }, { type: 'keyword', value: 'for' }, { type: 'default', value: '(' }, { type: 'type', value: 'int' }, { type: 'default', value: ' i = ' }, { type: 'number', value: '0' }, { type: 'default', value: '; i < n1; ++i)' }] },
  { text: '    L[i] = arr[l + i];', tokens: [{ type: 'default', value: '    L[i] = arr[l + i];' }] },
  { text: '  for(int j = 0; j < n2; ++j)', tokens: [{ type: 'default', value: '  ' }, { type: 'keyword', value: 'for' }, { type: 'default', value: '(' }, { type: 'type', value: 'int' }, { type: 'default', value: ' j = ' }, { type: 'number', value: '0' }, { type: 'default', value: '; j < n2; ++j)' }] },
  { text: '    R[j] = arr[m + 1 + j];', tokens: [{ type: 'default', value: '    R[j] = arr[m + ' }, { type: 'number', value: '1' }, { type: 'default', value: ' + j];' }] },
  { text: '', tokens: [] },
  { text: '  /* Merge the temp arrays */', tokens: [{ type: 'comment', value: '  /* Merge the temp arrays */' }] },
  { text: '  int i = 0, j = 0, k = l;', tokens: [{ type: 'default', value: '  ' }, { type: 'type', value: 'int' }, { type: 'default', value: ' i = ' }, { type: 'number', value: '0' }, { type: 'default', value: ', j = ' }, { type: 'number', value: '0' }, { type: 'default', value: ', k = l;' }] },
  { text: '  while(i < n1 && j < n2) {', tokens: [{ type: 'default', value: '  ' }, { type: 'keyword', value: 'while' }, { type: 'default', value: '(i < n1 && j < n2) {' }] },
  { text: '    if(L[i] <= R[j]) {', tokens: [{ type: 'default', value: '    ' }, { type: 'keyword', value: 'if' }, { type: 'default', value: '(L[i] <= R[j]) {' }] },
  { text: '      arr[k] = L[i];', tokens: [{ type: 'default', value: '      arr[k] = L[i];' }] },
  { text: '      i++;', tokens: [{ type: 'default', value: '      i++;' }] },
  { text: '    } else {', tokens: [{ type: 'default', value: '    } ' }, { type: 'keyword', value: 'else' }, { type: 'default', value: ' {' }] },
  { text: '      arr[k] = R[j];', tokens: [{ type: 'default', value: '      arr[k] = R[j];' }] },
  { text: '      j++;', tokens: [{ type: 'default', value: '      j++;' }] },
  { text: '    }', tokens: [{ type: 'default', value: '    }' }] },
  { text: '    k++;', tokens: [{ type: 'default', value: '    k++;' }] },
  { text: '  }', tokens: [{ type: 'default', value: '  }' }] },
  { text: '}', tokens: [{ type: 'default', value: '}' }] },
]

const TOKEN_COLORS = {
  keyword: 'text-secondary',
  function: 'text-primary-fixed-dim',
  type: 'text-tertiary',
  number: 'text-amber-400',
  comment: 'text-outline',
  string: 'text-tertiary',
  default: 'text-on-surface-variant',
}

export default function CodePanel({
  code = defaultCode,
  activeLineIndex = 7,
  fileName = 'MergeSort.java',
}) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0f]">
      {/* File Tab */}
      <div className="px-4 py-2 bg-[#14141e] border-b border-outline-variant/20 flex items-center gap-2 text-on-surface-variant">
        <span className="material-symbols-outlined text-sm">code</span>
        <span className="text-label-sm">{fileName}</span>
      </div>

      {/* Code Content */}
      <div className="flex-1 overflow-y-auto p-4 text-code-md leading-relaxed text-on-surface-variant">
        {code.map((line, index) => {
          const isActive = index === activeLineIndex
          const isSubActive = index === activeLineIndex + 1

          return (
            <div
              key={index}
              className={`flex ${
                isActive
                  ? 'bg-surface-container/80 border-l-2 border-primary -ml-4 pl-4'
                  : isSubActive
                  ? 'bg-surface-container/50 border-l-2 border-primary/50 -ml-4 pl-4'
                  : ''
              }`}
            >
              {/* Line Number */}
              <span
                className={`w-8 text-right pr-4 select-none shrink-0 ${
                  isActive ? 'text-primary' : isSubActive ? 'text-primary/70' : 'text-outline/50'
                }`}
              >
                {index + 1}
              </span>

              {/* Code Tokens */}
              <span className="whitespace-pre">
                {line.tokens?.length > 0
                  ? line.tokens.map((token, tIdx) => (
                      <span key={tIdx} className={TOKEN_COLORS[token.type] || TOKEN_COLORS.default}>
                        {token.value}
                      </span>
                    ))
                  : '\n'}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
