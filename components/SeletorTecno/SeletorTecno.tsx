'use client'

import { useState } from 'react'

const tecnologias = ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js']

export default function SeletorTecno() {
    const [tecnologia, setTecnologia] = useState('')

    return (
        <section className="mt-4 rounded-xl bg-slate-50 p-4">
            <label htmlFor="input-tecnologia" className="block font-semibold">Tecnologia</label>
            <select id="input-tecnologia" value={tecnologia}
                onChange={event => setTecnologia(event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-500 bg-white px-3 py-2">
                <option value="">Escolhe uma tecnologia</option>
                {tecnologias.map(nome => <option key={nome} value={nome}>{nome}</option>)}
            </select>
            {tecnologia && <p className="mb-0">Tecnologia escolhida: {tecnologia}</p>}
        </section>
    )
}
