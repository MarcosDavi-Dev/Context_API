// 3 - Alterando o valor do contexto
import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

// 4 - refatorando com hook
import { useCounterContext } from "../hooks/useCounterContext";

// 5 - contexto mais complexo
import { useTitleColorContext } from "../hooks/useTitleColorContext";

const Contact = () => {
  // const { counter } = useContext(CounterContext);

  const { color } = useTitleColorContext();

  const { counter } = useCounterContext();
  return (
    <div>
      <h1 style={{ color: color }}>Página de contato</h1>
      <p>Valor do counter: {counter}</p>
    </div>
  );
};

export default Contact;
