import Link from 'next/link'
import { notFound } from 'next/navigation'
import tecnologias from '@/data/tecnologias.json'
import TecnologiaDetailsCard from '@/components/Tecnologias/TecnologiaDetailsCard'

export default async function TecnologiaPage({ params }: { params: Promise<{ title: string }> }) {
    const { title } = await params
    const tecnologia = tecnologias.find(item => item.title === title)

    if (!tecnologia) notFound()

    return (
        <>
            <Link href="/tecnologias" className="mb-4 inline-block text-blue-900 underline">
                Voltar às tecnologias
            </Link>
            <TecnologiaDetailsCard tecnologia={tecnologia} />
        </>
    )
}
