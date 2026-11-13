/**
 * [VIEW] ChatMessage
 *
 * O QUE FAZ: bolha de uma mensagem da conversa, com a avaliação da
 * resposta do assistente.
 *
 * COMO FARÁ: alinha à esquerda ou à direita conforme o autor, exibe o texto e o
 * horário e, quando a resposta traz sugestões, renderiza abaixo os
 * ProdutoCard recomendados. Nas respostas do assistente acrescenta os
 * botões "útil" e "não útil" (RNF0047): a escolha fica marcada na bolha e
 * pode ser trocada, porque quem muda de ideia precisa poder corrigir — o
 * que vale para o treinamento é a opinião final.
 *
 * A saudação não é avaliável: ela é texto de interface, não resposta do
 * modelo, e não existe interação gravada para ela (id 0).
 *
 * ATENDE: RNF0047
 */

'use client';

import { FiThumbsDown, FiThumbsUp } from 'react-icons/fi';

import ProdutoCard from '@/components/Cards/ProdutoCard';
import { Mensagem } from '@/types/chat/types';

import * as S from './styles';

interface ChatMessageProps {
  mensagem: Mensagem;
  onAvaliar: (id: number, util: boolean) => void;
}

const ChatMessage = ({ mensagem, onAvaliar }: ChatMessageProps) => {
  const doCliente = mensagem.autor === 'CLIENTE';

  // Só a resposta que veio do servidor tem interação gravada para avaliar.
  const avaliavel = !doCliente && mensagem.id > 0;

  const horario = new Date(mensagem.dataHora).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <S.Linha $doCliente={doCliente}>
      <S.Bolha $doCliente={doCliente}>{mensagem.texto}</S.Bolha>

      <S.Rodape>
        <S.Horario>{horario}</S.Horario>

        {/* RNF0047 item 3: o feedback que alimenta o treinamento. */}
        {avaliavel && (
          <S.Avaliacao>
            <S.Rotulo>Esta resposta ajudou?</S.Rotulo>

            <S.Botao
              type="button"
              $ativo={mensagem.util === true}
              aria-label="Resposta útil"
              aria-pressed={mensagem.util === true}
              onClick={() => onAvaliar(mensagem.id, true)}
            >
              <FiThumbsUp size={13} />
            </S.Botao>

            <S.Botao
              type="button"
              $ativo={mensagem.util === false}
              $negativo
              aria-label="Resposta não útil"
              aria-pressed={mensagem.util === false}
              onClick={() => onAvaliar(mensagem.id, false)}
            >
              <FiThumbsDown size={13} />
            </S.Botao>
          </S.Avaliacao>
        )}
      </S.Rodape>

      {/* RNF0047: as sugestões acompanham a resposta do assistente. */}
      {!!mensagem.produtosSugeridos?.length && (
        <S.Sugestoes>
          {mensagem.produtosSugeridos.map(produto => (
            <ProdutoCard key={produto.id} produto={produto} />
          ))}
        </S.Sugestoes>
      )}
    </S.Linha>
  );
};

export default ChatMessage;
