'use client'

import { useState } from 'react'

export default function InputEcho() {
    const [texto, setTexto] = useState('')

    return (
        <section className="mt-4 rounded-xl bg-slate-50 p-4">
            <label htmlFor="input-texto" className="block font-semibold">Texto</label>
            <input id="input-texto" type="text" value={texto}
                onChange={event => setTexto(event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-500 bg-white px-3 py-2" />
            <p className="mb-0 wrap-break-word">Texto digitado: {texto}</p>
        </section>
    )
}
