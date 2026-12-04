'use client'

import { useEffect, useState } from 'react'

const CHAVE = 'lab10-contador-historico'

export default function Contador() {
    const [historico, setHistorico] = useState<number[] | null>(null)

    useEffect(() => {
        let valores = [0]

        try {
            const guardado = localStorage.getItem(CHAVE)
            const dados: unknown = guardado === null ? null : JSON.parse(guardado)

            if (
                Array.isArray(dados) && dados.length > 0 &&
                dados.every(numero => Number.isInteger(numero) && numero >= 0 && numero <= 10)
            ) {
                valores = dados
            }
        } catch {
            // Um histórico inválido é substituído pelo valor inicial.
        }

        // O armazenamento do navegador só pode ser lido após a hidratação.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHistorico(valores)
    }, [])

    useEffect(() => {
        if (historico !== null) {
            try {
                localStorage.setItem(CHAVE, JSON.stringify(historico))
            } catch {
                // O contador continua a funcionar se o armazenamento estiver indisponível.
            }
        }
    }, [historico])

    const valor = historico?.[historico.length - 1] ?? 0
    const cor = valor <= 3 ? '#b91c1c' : valor <= 7 ? '#805b00' : '#166534'

    function atualizar(delta: number | 'reiniciar') {
        setHistorico(anterior => {
            if (anterior === null) return anterior

            const atual = anterior[anterior.length - 1]
            const proximo = delta === 'reiniciar' ? 0 : Math.max(0, Math.min(10, atual + delta))

            return proximo === atual ? anterior : [...anterior, proximo]
        })
    }

    return (
        <div className="mt-4 rounded-2xl bg-slate-50 p-5 text-slate-900">
            <p className="text-5xl font-bold" style={{ color: cor }} aria-live="polite">
                {valor}
            </p>

            <div className="my-4 flex flex-wrap gap-2">
                <button type="button" aria-label="Diminuir contador" onClick={() => atualizar(-1)}
                    disabled={historico === null || valor === 0}
                    className="min-h-11 min-w-12 rounded-lg bg-blue-900 px-3 font-semibold text-white hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-600">
                    −1
                </button>
                <button type="button" aria-label="Aumentar contador" onClick={() => atualizar(1)}
                    disabled={historico === null || valor === 10}
                    className="min-h-11 min-w-12 rounded-lg bg-blue-900 px-3 font-semibold text-white hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-600">
                    +1
                </button>
                <button type="button" onClick={() => atualizar('reiniciar')}
                    disabled={historico === null || valor === 0}
                    className="min-h-11 rounded-lg border border-blue-900 bg-white px-3 font-semibold text-blue-900 hover:bg-blue-50 disabled:border-slate-300 disabled:text-slate-600">
                    Reiniciar
                </button>
            </div>

            <h2>Histórico</h2>
            <ul className="ml-0 flex max-h-36 list-none flex-wrap gap-2 overflow-y-auto" role="list">
                {(historico ?? [0]).map((numero, indice) => (
                    <li key={indice} className="mt-0 min-w-8 rounded-md bg-blue-100 px-2 py-1 text-center">
                        {numero}
                    </li>
                ))}
            </ul>
        </div>
    )
}
