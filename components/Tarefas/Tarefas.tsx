'use client'

import { useState, type FormEvent } from 'react'

type Tarefa = { id: string; texto: string }

export default function Tarefas() {
    const [tarefas, setTarefas] = useState<Tarefa[]>([])
    const [texto, setTexto] = useState('')
    const [idEdicao, setIdEdicao] = useState<string | null>(null)

    function limparFormulario() {
        setTexto('')
        setIdEdicao(null)
    }

    function guardar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const descricao = texto.trim()
        if (!descricao) return

        if (idEdicao === null) {
            const tarefa = { id: crypto.randomUUID(), texto: descricao }
            setTarefas(anteriores => [...anteriores, tarefa])
        } else {
            setTarefas(anteriores => anteriores.map(tarefa =>
                tarefa.id === idEdicao ? { ...tarefa, texto: descricao } : tarefa
            ))
        }

        limparFormulario()
    }

    function editar(tarefa: Tarefa) {
        setIdEdicao(tarefa.id)
        setTexto(tarefa.texto)
        document.getElementById('input-tarefa')?.focus()
    }

    function apagar(id: string) {
        setTarefas(anteriores => anteriores.filter(tarefa => tarefa.id !== id))
        if (idEdicao === id) limparFormulario()
    }

    return (
        <section className="mt-4 rounded-xl bg-slate-50 p-4">
            <h2>Lista de tarefas</h2>

            <form onSubmit={guardar} className="mt-3">
                <label htmlFor="input-tarefa" className="block">
                    {idEdicao === null ? 'Nova tarefa' : 'Editar tarefa'}
                </label>
                <input id="input-tarefa" type="text" value={texto}
                    onChange={event => setTexto(event.target.value)}
                    className="mt-2 w-full rounded-md border border-slate-500 bg-white px-3 py-2" />
                <div className="mt-2 flex flex-wrap gap-2">
                    <button type="submit" disabled={!texto.trim()}
                        className="rounded-md bg-blue-900 px-3 py-2 font-semibold text-white disabled:bg-slate-200 disabled:text-slate-600">
                        {idEdicao === null ? 'Adicionar' : 'Guardar'}
                    </button>
                    {idEdicao !== null && (
                        <button type="button" onClick={limparFormulario} className="rounded-md border px-3 py-2">
                            Cancelar
                        </button>
                    )}
                </div>
            </form>

            <ul className="ml-0 list-none" role="list">
                {tarefas.map(tarefa => (
                    <li key={tarefa.id} className="flex flex-wrap items-center gap-2 rounded-md border border-slate-200 p-2">
                        <span className="min-w-0 flex-1 wrap-break-word">{tarefa.texto}</span>
                        <button type="button" onClick={() => editar(tarefa)}
                            className="rounded-md border border-blue-900 px-2 py-1 text-blue-900">
                            Editar
                        </button>
                        <button type="button" onClick={() => apagar(tarefa.id)}
                            className="rounded-md border border-red-800 px-2 py-1 text-red-800">
                            Apagar
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    )
}
