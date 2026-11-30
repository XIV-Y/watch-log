import { DEFAULT_VIEW, SORT_KEYS, SORT_LABELS, VIEW_KEYS, VIEW_LABELS, defaultSortFor, type ViewKey, type WorkFilters } from '../filters.ts'

type Props = {
  value: WorkFilters
  onChange: (next: WorkFilters) => void
}

const CONTROL =
  'h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 shadow-sm outline-none ' +
  'focus-visible:border-zinc-500 focus-visible:ring-2 focus-visible:ring-zinc-400/40 ' +
  'dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100'

/** 一覧の表示方法 (すべて / タグ別) と並び替え */
export function WorkFilterBar({ value, onChange }: Props) {
  const view = value.view ?? DEFAULT_VIEW

  // 既定値の項目は undefined にして URL に出さない
  const emit = (nextView: ViewKey, sort: string | undefined) =>
    onChange({
      view: nextView === DEFAULT_VIEW ? undefined : (nextView as WorkFilters['view']),
      sort: !sort || sort === defaultSortFor(nextView) ? undefined : (sort as WorkFilters['sort']),
    })
  // 表示方法を切り替えたら、並び順はその表示方法の既定 (すべて: 追加の新しい順 / タグ別: 公開年の古い順) に戻す
  const changeView = (next: ViewKey) => emit(next, undefined)
  const changeSort = (sort: string) => emit(view, sort)

  return (
    <div role="group" aria-label="表示方法と並び替え" className="grid grid-cols-2 gap-2 sm:flex">
      {/* 表示方法の切り替え (セグメントボタン) */}
      <div
        role="group"
        aria-label="表示方法"
        className="grid h-10 grid-cols-2 rounded-lg border border-zinc-300 bg-zinc-100 p-0.5 dark:border-zinc-700 dark:bg-zinc-800"
      >
        {VIEW_KEYS.map((v) => {
          const active = v === view
          return (
            <button
              key={v}
              type="button"
              aria-pressed={active}
              onClick={() => changeView(v)}
              className={`rounded-md px-3 text-sm transition-colors motion-reduce:transition-none ${
                active
                  ? 'bg-white font-medium text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {VIEW_LABELS[v]}
            </button>
          )
        })}
      </div>

      <label className="relative">
        <span className="sr-only">並び順</span>
        {/* ブラウザ標準の矢印は右端に寄り、文字の左にも余白が入って中身が右に寄って見えるため、
            標準の見た目を消して左右の余白をそろえた独自の矢印を重ねる */}
        <select
          value={value.sort ?? defaultSortFor(view)}
          onChange={(e) => changeSort(e.target.value)}
          className={`${CONTROL} w-full appearance-none pr-9`}
        >
          {SORT_KEYS.map((k) => (
            <option key={k} value={k}>
              {SORT_LABELS[k]}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
        >
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </label>
    </div>
  )
}
