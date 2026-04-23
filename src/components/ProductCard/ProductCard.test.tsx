import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from './ProductCard'
import { mockProduct, mockOutOfStockProduct } from '../../data/products'

describe('ProductCard', () => {
  it('renderiza o nome do produto', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    // Buscamos o nome do produto como heading (<h2> no componente)
    const productName = screen.getByRole('heading', { name: mockProduct.name })
    expect(productName).toBeInTheDocument()
  })

  it('renderiza o preço formatado em reais (R$)', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    // O preço é formatado com toLocaleString('pt-BR').
    // O separador entre "R$" e o número é um non-breaking space (\xa0).
    const price = screen.getByText(/R\$\s*49,90/)
    expect(price).toBeInTheDocument()
  })

  it('exibe o badge "Esgotado" quando o produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={jest.fn()} />)

    // O componente renderiza <span>Esgotado</span> quando inStock === false
    const badge = screen.getByText('Esgotado')
    expect(badge).toBeInTheDocument()
  })

  it('não exibe o badge "Esgotado" quando o produto está em estoque', () => {
    render(<ProductCard product={mockProduct} onAddToCart={jest.fn()} />)

    // queryByText retorna null se o elemento não existe (ao invés de lançar erro)
    const badge = screen.queryByText('Esgotado')
    expect(badge).not.toBeInTheDocument()
  })

  it('chama onAddToCart com o id correto ao clicar no botão', async () => {
    const onAddToCart = jest.fn()
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />)

    const button = screen.getByRole('button', { name: /adicionar ao carrinho/i })
    await userEvent.click(button)

    // O componente chama onAddToCart(product.id) — mockProduct.id = 1
    expect(onAddToCart).toHaveBeenCalledWith(mockProduct.id)
  })

  it('o botão fica desabilitado quando o produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={jest.fn()} />)

    const button = screen.getByRole('button', { name: /adicionar ao carrinho/i })
    expect(button).toBeDisabled()
  })
})
