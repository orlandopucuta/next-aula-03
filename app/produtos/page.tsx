'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import useSWR from 'swr'
import ProdutoCard from '@/components/Produtos/ProdutoCard'
import type { Product } from '@/models/interfaces'

const compararNome = (a: Product, b: Product) => a.title.localeCompare(b.title, 'pt-PT')
const compararPreco = (a: Product, b: Product) => Number(a.price) - Number(b.price)

const comparadores: Partial<Record<string, (a: Product, b: Product) => number>> = {
    'nome-asc': compararNome,
    'nome-desc': (a, b) => compararNome(b, a),
    'preco-asc': compararPreco,
    'preco-desc': (a, b) => compararPreco(b, a),
}

type ItemCarrinho = {
    produto: Product
    quantidade: number
}

type RespostaCompra = {
    totalCost: string
    reference: string
    message: string
    error?: string
}

const CHAVE_CARRINHO = 'lab11-carrinho'
const formatoTotal = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })

const URL_PRODUTOS = 'https://deisishop.pw.deisi.ulusofona.pt/products'

async function fetcher(url: string): Promise<Product[]> {
    const resposta = await fetch(url)
    if (!resposta.ok) {
        throw new Error(`A DEISI Shop respondeu com o código ${resposta.status}.`)
    }

    return resposta.json()
}

export default function ProdutosPage() {
    const { data: produtos, error, isLoading, mutate } = useSWR<Product[], Error>(URL_PRODUTOS, fetcher)

    const [cart, setCart] = useState<ItemCarrinho[] | null>(null)
    const [estudante, setEstudante] = useState(false)
    const [cupao, setCupao] = useState('')
    const [aComprar, setAComprar] = useState(false)
    const [resultado, setResultado] = useState<RespostaCompra | null>(null)
    const [erroCompra, setErroCompra] = useState('')
    const compraEmCurso = useRef(false)
    const [search, setSearch] = useState('')
    const [ordenacao, setOrdenacao] = useState('')
    const [filteredData, setFilteredData] = useState<Product[] | undefined>(undefined)

    useEffect(() => {
        const pesquisa = search.trim().toLowerCase()
        // O enunciado pede que o resultado da pesquisa seja atualizado num efeito.
        setFilteredData(produtos?.filter(produto => produto.title.toLowerCase().includes(pesquisa)))
    }, [produtos, search])

    useEffect(() => {
        let carrinhoGuardado: ItemCarrinho[] = []

        try {
            const guardado = localStorage.getItem(CHAVE_CARRINHO)
            const dados: unknown = guardado ? JSON.parse(guardado) : []
            if (Array.isArray(dados)) carrinhoGuardado = dados
        } catch {
            // Um valor inválido no armazenamento deixa o carrinho vazio.
        }

        // O armazenamento do navegador só pode ser lido após a hidratação.
        setCart(carrinhoGuardado)
    }, [])

    useEffect(() => {
        if (cart !== null) {
            localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(cart))
        }
    }, [cart])

    function adicionarProduto(produto: Product) {
        setCart(anterior => {
            if (anterior === null) return anterior

            if (anterior.some(item => item.produto.id === produto.id)) {
                return anterior.map(item => item.produto.id === produto.id
                    ? { ...item, quantidade: item.quantidade + 1 }
                    : item)
            }

            return [...anterior, { produto, quantidade: 1 }]
        })