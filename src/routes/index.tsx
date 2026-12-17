import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

// Enquanto o banco nao vai para o Supabase, a rota inicial abre a visao com os dados
// gravados no HTML (so leitura), em public/controle-insumos-visao/. A copia fiel do
// artefato continua em public/controle-insumos/.
const PAINEL = "/controle-insumos-visao/index.html";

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
