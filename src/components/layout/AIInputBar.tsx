import { useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'
import { useAppStore } from '../../store/useAppStore'
import type { Task } from '../../types'

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY as string | undefined

const client = API_KEY
  ? new Anthropic({ apiKey: API_KEY, dangerouslyAllowBrowser: true })
  : null

const SYSTEM_PROMPT = `You are a scheduling assistant. Parse the user's request into tasks.
Return ONLY a valid JSON array of task objects — no prose, no markdown, just the array.
Each task: { "title": string, "category": "work"|"study"|"health"|"personal"|"other", "priority": "high"|"medium"|"low", "startHour": number (6–22, decimals ok e.g. 9.5=9:30), "duration": number (0.5–4), "day": number (0–6 where 0=Mon 6=Sun), "status": "todo" }
If nothing can be parsed, return [].`

export default function AIInputBar() {
  const addTask = useAppStore(s => s.addTask)
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<{ text: string; ok: boolean } | null>(null)

  const handleSubmit = async () => {
    if (!value.trim() || loading) return
    const prompt = value.trim()
    setValue('')
    setResponse(null)

    if (!client) {
      setResponse({ text: 'Add VITE_ANTHROPIC_API_KEY to your .env file to enable AI.', ok: false })
      return
    }

    setLoading(true)
    try {
      const msg = await client.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: prompt }],
      })

      const text = msg.content[0].type === 'text' ? msg.content[0].text.trim() : '[]'
      const tasks = JSON.parse(text) as Omit<Task, 'id'>[]

      if (tasks.length === 0) {
        setResponse({ text: "I couldn't find any tasks in that. Try: \"Schedule gym Monday at 7am for 1 hour\"", ok: false })
      } else {
        tasks.forEach(t => addTask(t))
        setResponse({ text: `Created ${tasks.length} task${tasks.length > 1 ? 's' : ''}: ${tasks.map(t => t.title).join(', ')}`, ok: true })
      }
    } catch {
      setResponse({ text: 'Something went wrong. Check your API key and try again.', ok: false })
    } finally {
      setLoading(false)
      setTimeout(() => setResponse(null), 5000)
    }
  }

  return (
    <div style={{ padding: '12px 20px 8px', flexShrink: 0 }}>
      <div style={{
        position: 'relative', borderRadius: 12,
        border: `1.5px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        backgroundColor: 'var(--input-bg)',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: focused ? '0 0 0 3px var(--accent-glow)' : 'none',
        display: 'flex', alignItems: 'center', padding: '0 12px',
      }}>
        <span style={{ fontSize: 16, marginRight: 8, opacity: loading ? 1 : 0.5 }}>
          {loading ? '⏳' : '✦'}
        </span>
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={e => { if (e.key === 'Enter') handleSubmit() }}
          placeholder='Try: "Schedule gym MWF at 7pm" or "Add team meeting Tuesday 2pm 1h"'
          disabled={loading}
          style={{
            flex: 1, padding: '12px 0', border: 'none', outline: 'none',
            backgroundColor: 'transparent', fontSize: 13,
            color: 'var(--text-primary)', fontFamily: 'inherit',
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={!value.trim() || loading}
          style={{
            padding: '6px 14px', borderRadius: 8, border: 'none',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer',
            fontFamily: 'inherit', opacity: value.trim() && !loading ? 1 : 0.4,
          }}
        >{loading ? '...' : 'Send'}</button>
      </div>

      {response && (
        <div style={{
          marginTop: 8, padding: '10px 14px', borderRadius: 8,
          backgroundColor: 'var(--active-bg)',
          border: `1px solid ${response.ok ? 'var(--accent)' : '#EF4444'}`,
          fontSize: 12, color: 'var(--text-secondary)',
          display: 'flex', alignItems: 'center', gap: 8,
          animation: 'fadeIn 0.3s ease',
        }}>
          <span style={{ fontSize: 14 }}>{response.ok ? '✦' : '⚠️'}</span>
          <span>{response.text}</span>
        </div>
      )}
    </div>
  )
}
