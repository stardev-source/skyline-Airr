import { useEffect, useState } from 'react'
import { translate } from './i18n'

const read = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch {} }

export default function Controls() {
  const [theme, setTheme] = useState(() => read('theme', 'light'))
  const [lang, setLang] = useState(() => read('lang', 'uz'))
  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme) }, [theme])
  useEffect(() => { save('lang', lang); return translate(lang) }, [lang])
  return (
    <div className="flex items-center gap-2" data-no-translate>
      <select aria-label="Language" value={lang} onChange={e => setLang(e.target.value)} className="h-10 rounded-lg border border-white/30 bg-[#0c182b] px-2 text-sm text-white">
        <option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option>
      </select>
      <button type="button" aria-label="Dark mode" aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="h-10 w-10 rounded-lg border border-white/30 text-white">
        {theme === 'dark' ? '☀' : '☾'}
      </button>
    </div>
  )
}
