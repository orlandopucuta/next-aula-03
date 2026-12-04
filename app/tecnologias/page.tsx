import tecnologias from '@/data/tecnologias.json'
import TecnologiaCard from '@/components/Tecnologias/TecnologiasCard'

export default function TecnologiasPage() {
    return (
        <section className="text-slate-900">
            <h1>Tecnologias</h1>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {tecnologias.map(tecnologia => (
                    <TecnologiaCard key={tecnologia.title} tecnologia={tecnologia} />
                ))}
            </div>
        </section>
    )
}
