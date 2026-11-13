import styled, { css } from 'styled-components';

export const Linha = styled.div<{ $doCliente: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: ${({ $doCliente }) => ($doCliente ? 'flex-end' : 'flex-start')};
`;

export const Bolha = styled.div<{ $doCliente: boolean }>`
  max-width: min(85%, 34rem);
  padding: 0.75rem 1rem;
  border-radius: 14px;
  font-size: 0.92rem;
  line-height: 1.5;

  ${({ $doCliente, theme }) =>
    $doCliente
      ? css`
          color: ${theme.colors.white};
          background: ${theme.colors.primary};
          border-bottom-right-radius: 4px;
        `
      : css`
          color: ${theme.colors.gray4c};
          background: ${theme.colors.white};
          border: 1px solid ${theme.colors.graydf};
          border-bottom-left-radius: 4px;
        `}
`;

/** Horário à esquerda, avaliação à direita, na mesma linha sob a bolha. */
export const Rodape = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const Horario = styled.small`
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.grayb7};
`;

export const Avaliacao = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;

export const Rotulo = styled.small`
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.grayb7};
`;

/**
 * Enquanto não há escolha os dois botões ficam neutros; o escolhido ganha
 * cor e contorno, e continua clicável para a troca.
 */
export const Botao = styled.button<{ $ativo: boolean; $negativo?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.6rem;
  height: 1.6rem;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;

  ${({ $ativo, $negativo, theme }) => {
    const cor = $negativo ? theme.colors.error : theme.colors.success;

    return $ativo
      ? css`
          color: ${theme.colors.white};
          background: ${cor};
          border: 1px solid ${cor};
        `
      : css`
          color: ${theme.colors.grayb7};
          background: transparent;
          border: 1px solid ${theme.colors.graydf};

          &:hover {
            color: ${cor};
            border-color: ${cor};
          }
        `;
  }}
`;

export const Sugestoes = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  gap: 0.75rem;
  width: 100%;
  max-width: 40rem;
`;
