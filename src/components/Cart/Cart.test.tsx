import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Cart } from './Cart'
import { mockCartItems } from '../../data/products'

describe('Cart', () => {
  it('exibe a mensagem "Seu carrinho está vazio" quando não há itens', () => {
    // Carrinho vazio: passamos array vazio para items
    render(<Cart items={[]} onRemove={jest.fn()} />)

    const emptyMsg = screen.getByText(/seu carrinho está vazio/i)
    expect(emptyMsg).toBeInTheDocument()
  })

  it('renderiza todos os itens do carrinho', () => {
    // mockCartItems contém: Camiseta Básica (×2) e Tênis Esportivo (×1)
    render(<Cart items={mockCartItems} onRemove={jest.fn()} />)

    // Verificamos que ambos os nomes aparecem na tela
    expect(screen.getByText('Camiseta Básica')).toBeInTheDocument()
    expect(screen.getByText('Tênis Esportivo')).toBeInTheDocument()
  })

  it('exibe o total correto somando os itens', () => {
    // R$ 49,90 × 2 + R$ 199,90 × 1 = R$ 299,70
    render(<Cart items={mockCartItems} onRemove={jest.fn()} />)

    // O total está dentro do parágrafo "Total: R$ 299,70"
   const total = screen.getByText(/299,70/)
   expect(total).toBeInTheDocument()
  })

  it('chama onRemove com o id correto ao clicar em "Remover"', async () => {
    const onRemove = jest.fn()
    render(<Cart items={mockCartItems} onRemove={onRemove} />)

    // Existem dois botões "Remover" — um para cada item.
    // getAllByRole retorna array; [0] é o botão do primeiro item (Camiseta Básica, id=1)
    const removeButtons = screen.getAllByRole('button', { name: /remover/i })
    await userEvent.click(removeButtons[0])

    // Camiseta Básica tem id=1
    expect(onRemove).toHaveBeenCalledWith(1)
  })

  it('não exibe o total quando o carrinho está vazio', () => {
    render(<Cart items={[]} onRemove={jest.fn()} />)

    // Com items vazio o componente retorna apenas a mensagem de vazio,
    // sem a section com o total
    const total = screen.queryByText(/total:/i)
    expect(total).not.toBeInTheDocument()
  })
})
