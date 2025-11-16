import { useState } from "react";
import styled from "styled-components";

// =====================
// ESTILOS DO COMPONENTE
// =====================

// Container principal do card
const CardContainer = styled.div`
  width: 280px;
  background: #fff;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: Arial;
`;

// Nome do produto
const NomeProduto = styled.h2`
  font-size: 20px;
  margin: 0;
`;

// Preço
const PrecoProduto = styled.p`
  font-size: 18px;
  margin: 0;
  color: #333;
`;

// Botão com estilo dinâmico baseado na prop "adicionado"
const BotaoCarrinho = styled.button`
  padding: 10px;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 16px;

  /* ESTILO DINÂMICO */
  background-color: ${(props) => 
    props.adicionado ? "#198754" : "#6c757d"};

  transition: 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

// =====================
// COMPONENTE PRINCIPAL
// =====================

export default function CardProduto() {
  const [adicionado, setAdicionado] = useState(false);

  function handleClick() {
    setAdicionado(!adicionado);
  }

  return (
    <CardContainer>
      <NomeProduto>Mouse Gamer RGB</NomeProduto>
      <PrecoProduto>R$ 99,90</PrecoProduto>

      <BotaoCarrinho adicionado={adicionado} onClick={handleClick}>
        {adicionado ? "Adicionado!" : "Adicionar ao carrinho"}
      </BotaoCarrinho>
    </CardContainer>
  );
}
