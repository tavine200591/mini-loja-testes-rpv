import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CheckoutForm } from './CheckoutForm'

describe('CheckoutForm', () => {
  it('renderiza todos os campos do formulário', () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    // getByLabelText encontra o <input> associado à <label> pelo texto
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument()
    expect(screen.getByLabelText('CEP')).toBeInTheDocument()
  })

  it('exibe erro quando o nome está vazio ao tentar submeter', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    // Clicamos em "Finalizar Compra" sem preencher nenhum campo
    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    // O componente renderiza <span role="alert">Nome é obrigatório</span>
    expect(screen.getByText('Nome é obrigatório')).toBeInTheDocument()
  })

  it('exibe erro quando o e-mail é inválido', async () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    // Preenchemos o campo e-mail com um valor que não tem formato válido
    await userEvent.type(screen.getByLabelText('E-mail'), 'nao-e-email')
    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    expect(screen.getByText('E-mail inválido')).toBeInTheDocument()
  })

  it('exibe erro quando o CEP tem menos de 8 dígitos', async () => {
    render(<CheckoutForm onSubmit={jest.fn()} />)

    // "1234" tem menos de 8 dígitos numéricos
    await userEvent.type(screen.getByLabelText('CEP'), '1234')
    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    expect(screen.getByText('CEP deve ter 8 dígitos')).toBeInTheDocument()
  })

  it('chama onSubmit com os dados corretos quando o formulário é válido', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    // Preenchemos todos os campos com dados válidos
    await userEvent.type(screen.getByLabelText('Nome'), 'João Silva')
    await userEvent.type(screen.getByLabelText('E-mail'), 'joao@email.com')
    await userEvent.type(screen.getByLabelText('CEP'), '12345-678')

    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    // onSubmit deve ser chamado com o objeto { nome, email, cep }
    expect(onSubmit).toHaveBeenCalledWith({
      nome: 'João Silva',
      email: 'joao@email.com',
      cep: '12345-678',
    })
  })

  it('não chama onSubmit quando há erros de validação', async () => {
    const onSubmit = jest.fn()
    render(<CheckoutForm onSubmit={onSubmit} />)

    // Submetemos sem preencher nada — a validação vai falhar
    await userEvent.click(screen.getByRole('button', { name: /finalizar/i }))

    // onSubmit jamais deve ter sido invocado
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
