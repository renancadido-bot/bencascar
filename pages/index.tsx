import Head from "next/head";
import BencasCarWebsite from "../components/BencasCarWebsite";

export default function Home() {
  return (
    <>
      <Head>
        <title>Benças Car - Compra e Venda de Veículos</title>
        <meta
          name="description"
          content="Benças Car - Compra, venda, troca e financiamento de veículos em Nova Iguaçu - RJ."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <BencasCarWebsite />
    </>
  );
}
