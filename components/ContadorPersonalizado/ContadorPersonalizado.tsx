'use client'

import { useSyncExternalStore } from 'react'

const EVENTO_LIKES = 'lab10:likes'

function subscrever(atualizar: () => void) {
    window.addEventListener('storage', atualizar)
    window.addEventListener(EVENTO_LIKES, atualizar)

    return () => {
        window.removeEventListener('storage', atualizar)
        window.removeEventListener(EVENTO_LIKES, atualizar)
    }
}

function lerLikes(title: string) {
    const valor = Number(localStorage.getItem(title))
    return Number.isSafeInteger(valor) && valor >= 0 ? valor : 0
}

export default function ContadorPersonalizado({ title }: { title: string }) {
    const likes = useSyncExternalStore(subscrever, () => lerLikes(title), () => 0)

    function adicionarLike() {
        localStorage.setItem(title, String(lerLikes(title) + 1))
        window.dispatchEvent(new Event(EVENTO_LIKES))
    }

    return (
        <button type="button" onClick={adicionarLike}
            aria-label={`Dar like a ${title}. ${likes} likes`}
            className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 font-semibold text-rose-900 hover:bg-rose-100">
            <span aria-hidden="true">♥ </span>{likes}
        </button>
    )
}
