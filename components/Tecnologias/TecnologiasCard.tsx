import Link from 'next/link'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

export type Tecnologia = {
    title: string
    description: string
    rating: number
}

export default function TecnologiaCard({ tecnologia }: { tecnologia: Tecnologia }) {
    return (
        <article className="rounded-xl bg-white p-4 text-slate-900">
            <h2>
                <Link href={`/tecnologias/${encodeURIComponent(tecnologia.title)}`} className="underline">
                    {tecnologia.title}
                </Link>
            </h2>
            <p>{tecnologia.description}</p>
            <ContadorPersonalizado title={tecnologia.title} />
        </article>
    )
}
