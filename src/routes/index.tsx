import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

// O painel Controle de Insumos é a cópia fiel do artefato (HTML + JS puro)
// e fica em public/controle-insumos/. A rota inicial só leva até ele.
const PAINEL = "/controle-insumos/index.html";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace(PAINEL);
  }, []);
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      Abrindo o Controle de Insumos… <a href={PAINEL}>Clique aqui se não abrir.</a>
    </div>
  );
}
