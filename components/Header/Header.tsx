import Link from 'next/link'

export default function Header() {
    return (
        <header className="flex flex-col items-center">
            <h1>React ❤️ Next.js</h1>
            <nav className="flex flex-wrap justify-center gap-4">
                <Link href="/" className="hover:underline">Intro</Link>
                <Link href="/sobre" className="hover:underline">Sobre</Link>
                <Link href="/hooks" className="hover:underline">Hooks</Link>
                <Link href="/contador" className="hover:underline">Contador</Link>
                <Link href="/input" className="hover:underline">Input</Link>
                <Link href="/tecnologias" className="hover:underline">Tecnologias</Link>
                <Link href="/produtos">Produtos</Link>
            </nav>
        </header>
    )
}
