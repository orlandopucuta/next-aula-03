import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/models/interfaces'

const formatoPreco = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
})

type ProdutoCardProps = Product & {
    onAdicionar?: () => void
    onRemover?: () => void
    quantidade?: number
    podeAdicionar?: boolean
}

export default function ProdutoCard({
    id, title, image, price, category, onAdicionar, onRemover, quantidade, podeAdicionar = true,
}: ProdutoCardProps) {
    return (
        <article className="flex h-full flex-col overflow-hidden rounded-xl border border-blue-100 bg-white text-slate-900">
            <div className="relative aspect-square bg-slate-50">
                <Image
                    src={new URL(image, 'https://deisishop.pw.deisi.ulusofona.pt').href}
                    alt={title}
                    fill
                    sizes="(min-width: 1280px) 15vw, (min-width: 768px) 30vw, 75vw"
                    className="object-contain p-3"
                />
            </div>
            <div className="flex flex-1 flex-col items-start p-3">
                <span className="text-sm text-slate-600">{category}</span>
                <h2 className="mt-1 mb-2">{title}</h2>
                <span className="mt-auto font-bold text-blue-900">
                    {formatoPreco.format(Number(price))}
                </span>
                {quantidade !== undefined && <span className="mt-1 text-sm">Quantidade: {quantidade}</span>}
                <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                        href={`/produtos/${id}`}
                        aria-label={`Mais informação sobre ${title}`}
                        className="rounded-md bg-blue-900 px-3 py-2 font-semibold text-white hover:bg-blue-800"
                    >
                        +info
                    </Link>
                    {onAdicionar && (
                        <button type="button" onClick={onAdicionar} disabled={!podeAdicionar}
                            className="rounded-md bg-blue-900 px-3 py-2 font-semibold text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-600">
                            Adicionar ao carrinho
                        </button>
                    )}
                    {onRemover && (
                        <button type="button" onClick={onRemover}
                            className="rounded-md border border-red-800 px-3 py-2 font-semibold text-red-800 hover:bg-red-50">
                            Remover
                        </button>
                    )}
                </div>
            </div>
        </article>
    )
}
