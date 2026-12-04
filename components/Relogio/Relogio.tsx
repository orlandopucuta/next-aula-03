'use client'

import { useEffect, useState } from 'react'

export default function Relogio() {
    const [hora, setHora] = useState('')

    useEffect(() => {
        function atualizarHora() {
            setHora(new Date().toLocaleTimeString('pt-PT'))
        }

        const primeiroTick = window.setTimeout(atualizarHora, 0)
        const intervalo = window.setInterval(atualizarHora, 1000)

        return () => {
            window.clearTimeout(primeiroTick)
            window.clearInterval(intervalo)
        }
    }, [])

    return (
        <time dateTime={hora || undefined} className="font-mono tabular-nums">
            {hora || '--:--:--'}
        </time>
    )
}
