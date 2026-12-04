import InputEcho from '@/components/InputEcho/InputEcho'
import SeletorTecno from '@/components/SeletorTecno/SeletorTecno'
import Tarefas from '@/components/Tarefas/Tarefas'

export default function InputPage() {
    return (
        <div className="text-slate-900">
            <h1>Input</h1>
            <InputEcho />
            <SeletorTecno />
            <Tarefas />
        </div>
    )
}
