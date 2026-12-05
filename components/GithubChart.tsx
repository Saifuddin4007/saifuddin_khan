
'use client'

import { useEffect, useState } from 'react'
import { ActivityCalendar, type Activity } from 'react-activity-calendar'

// GitHub's own dark-mode palette: level 0 (no activity) -> level 4 (most)
const COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353']
const API = 'https://github-contributions-api.jogruber.de/v4/'

export default function GithubChart({ username }: { username: string }) {
  const [data, setData] = useState<Activity[] | null>(null)
  const [failed, setFailed] = useState(false)

  // Runs in the visitor's browser, so the numbers are always current.
  useEffect(() => {
    const controller = new AbortController()

    fetch(`${API}${username}?y=last`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((json: { contributions: Activity[] }) => setData(json.contributions))
      .catch((err: Error) => {
        if (err.name !== 'AbortError') setFailed(true)
      })

    return () => controller.abort()
  }, [username])

  const total = data ? data.reduce((sum, day) => sum + day.count, 0) : 0

  return (
    // Always-dark panel (like the sidebar) so it looks the same in both themes
    <div className="rounded-md border border-[#30363d] bg-[#0d1117] p-4 text-[#e6edf3]">
      {/* Top row: total (left) + username (right) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">
          {data
            ? `${total.toLocaleString('en-US')} contributions in the last year`
            : failed
              ? 'Could not load contributions'
              : 'Loading contributions…'}
        </h3>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#8b949e] hover:text-[#58a6ff] hover:underline"
        >
          @{username}
        </a>
      </div>

      {!failed && !data && <div className="h-32" />}

      {!failed && data && (
        <ActivityCalendar
          data={data ?? []}
          loading={!data}
          colorScheme="dark"
          theme={{ light: COLORS, dark: COLORS }}
          blockSize={12}
          blockMargin={4}
          blockRadius={2}
          fontSize={13}
          showWeekdayLabels={['mon', 'wed', 'fri']}
          // hide the library's own footer; we draw GitHub's footer below
          showTotalCount={false}
          showColorLegend={false}
        />
      )}

      {/* Bottom row: link (left) + legend (right) */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8b949e]">
        <a
          href="https://docs.github.com/articles/why-are-my-contributions-not-showing-up-on-my-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#58a6ff] hover:underline"
        >
          Learn how we count contributions
        </a>

        <div className="flex items-center gap-1">
          <span className="mr-1">Less</span>
          {COLORS.map((color) => (
            <span
              key={color}
              className="size-3 rounded-sm"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="ml-1">More</span>
        </div>
      </div>
    </div>
  )
}