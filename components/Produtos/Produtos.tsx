import Image from 'next/image'
import type { Product } from '@/models/interfaces'

const formatoPreco = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
})

export default function ProdutoCard({ title, image, price, category }: Product) {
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
            </div>
        </article>
    )
}
