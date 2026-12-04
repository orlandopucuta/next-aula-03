'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import ProdutoDetalhe from '@/components/Produtos/ProdutoDetalhe'
import type { Product } from '@/models/interfaces'

async function fetcher(url: string): Promise<Product> {
    const resposta = await fetch(url)

    if (resposta.status === 404) {
        throw new Error('Produto não encontrado.')
    }

    if (!resposta.ok) {
        throw new Error(`A DEISI Shop respondeu com o código ${resposta.status}.`)
    }

    return resposta.json()
}

export default function ProdutoPage() {
    const { id } = useParams<{ id: string }>()
    const { data: produto, error, isLoading } = useSWR<Product, Error>(
        `https://deisishop.pw.deisi.ulusofona.pt/products/${encodeURIComponent(id)}`,
        fetcher
    )

    return (
        <section className="text-slate-900">
            <Link href="/produtos" className="inline-block rounded-md bg-blue-900 px-3 py-2 font-semibold text-white hover:bg-blue-800">
                Voltar aos produtos
            </Link>
            {isLoading && <p role="status">A carregar produto…</p>}
            {error && <p role="alert">{error.message}</p>}
            {produto && <ProdutoDetalhe {...produto} />}
        </section>
    )
}
