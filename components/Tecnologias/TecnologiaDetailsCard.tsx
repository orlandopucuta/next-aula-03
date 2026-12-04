import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'
import type { Tecnologia } from './TecnologiasCard'

export default function TecnologiaDetailsCard({ tecnologia }: { tecnologia: Tecnologia }) {
    return (
        <article className="rounded-xl bg-white p-4 text-slate-900">
            <h1>{tecnologia.title}</h1>
            <p>{tecnologia.description}</p>
            <p>Nota {tecnologia.rating}/5</p>
            <ContadorPersonalizado title={tecnologia.title} />
        </article>
    )
}
