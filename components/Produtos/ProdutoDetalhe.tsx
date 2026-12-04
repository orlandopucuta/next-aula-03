import Image from 'next/image'
import type { Product } from '@/models/interfaces'

const formatoPreco = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
})

export default function ProdutoDetalhe({ title, image, price, category, description, rating }: Product) {
    return (
        <article className="mt-4 rounded-xl bg-white p-5 text-slate-900">
            <div className="relative mx-auto aspect-square w-full max-w-80 rounded-lg bg-slate-50">
                <Image
                    src={new URL(image, 'https://deisishop.pw.deisi.ulusofona.pt').href}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 65vw, 320px"
                    className="object-contain p-3"
                />
            </div>
            <p className="mb-1 text-sm text-slate-600">{category}</p>
            <h1>{title}</h1>
            <p className="text-xl font-bold text-blue-900">{formatoPreco.format(Number(price))}</p>
            <p>{description}</p>
            <p>
                <strong>Avaliação</strong> {rating.rate.toLocaleString('pt-PT')}/5
                {' · '}{rating.count} avaliações
            </p>
        </article>
    )
}
