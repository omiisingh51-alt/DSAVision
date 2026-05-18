/**
 * ComplexityPanel Component
 * Displays algorithm complexity metrics.
 * Renders data only - does NOT compute complexities.
 */

export default function ComplexityPanel({
  timeAverage = 'O(n log n)',
  timeWorst = null,
  timeBest = null,
  space = 'O(n)',
  algorithmName = 'Algorithm',
}) {
  return (
    <div className="p-6 border-b border-outline-variant/20 bg-surface-container-low shrink-0">
      <h3 className="text-label-sm font-semibold tracking-wider text-on-surface-variant uppercase mb-4">
        Complexity Metrics
      </h3>
      <div className="space-y-3">
        {/* Time Average */}
        <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-outline-variant/30">
          <span className="text-body-md text-on-surface-variant text-sm">Time (Average)</span>
          <span className="text-label-sm bg-error-container/20 text-error px-2 py-1 rounded border border-error/20">
            {timeAverage}
          </span>
        </div>

        {/* Time Worst */}
        {timeWorst && (
          <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-outline-variant/30">
            <span className="text-body-md text-on-surface-variant text-sm">Time (Worst)</span>
            <span className="text-label-sm bg-error-container/20 text-error px-2 py-1 rounded border border-error/20">
              {timeWorst}
            </span>
          </div>
        )}

        {/* Time Best */}
        {timeBest && (
          <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-outline-variant/30">
            <span className="text-body-md text-on-surface-variant text-sm">Time (Best)</span>
            <span className="text-label-sm bg-tertiary-container/20 text-tertiary px-2 py-1 rounded border border-tertiary/20">
              {timeBest}
            </span>
          </div>
        )}

        {/* Space */}
        <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-outline-variant/30">
          <span className="text-body-md text-on-surface-variant text-sm">Space</span>
          <span className="text-label-sm bg-tertiary-container/20 text-tertiary px-2 py-1 rounded border border-tertiary/20">
            {space}
          </span>
        </div>
      </div>
    </div>
  )
}
