
'use client'
import { useModeStore } from '@/stores/mode'
import { useEffect } from 'react'

export default function ModeSync() {

    const mode = useModeStore(state => state.mode)
    useEffect(() => {
        const root = document.documentElement
        if (mode === 'dark') {
            root.classList.add('darkMode')
        }
        else {
            root.classList.remove('darkMode')
        }
    }, [mode])
    return null
}
