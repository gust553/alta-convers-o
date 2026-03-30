"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TELEGRAM = "https://t.me/+lDPzzGePx99kMDE9";

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(1873);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
    const interval = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="animate-pulse text-yellow-400 text-lg">
          Verificando acesso...
        </p>
      </div>
    );
  }

  return (
    <main className="px-4 text-center">
      <section className="h-screen flex flex-col justify-center items-center">
        <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} className="text-4xl font-bold mb-4">
          Acesso restrito liberado
        </motion.h1>

        <p className="text-gray-400 mb-6">
          Entre agora e descubra o que poucos estão vendo
        </p>

        <motion.a whileHover={{scale:1.08}} href={TELEGRAM}
          className="px-8 py-4 bg-yellow-400 text-black rounded-xl font-bold glow">
          ENTRAR NO GRUPO
        </motion.a>
      </section>

      <section className="my-10">
        <p className="text-yellow-400 font-semibold text-lg">
          +{count} pessoas acessando agora
        </p>
      </section>

      <section className="my-10 space-y-4">
        <div>✔ Conteúdo exclusivo</div>
        <div>✔ Acesso imediato</div>
        <div>✔ Atualizações frequentes</div>
        <div>✔ Comunidade ativa</div>
      </section>

      <section className="my-10">
        <p className="text-red-500 font-semibold">
          Acesso pode ser fechado a qualquer momento
        </p>
      </section>

      <section className="my-12">
        <motion.a whileHover={{scale:1.1}} href={TELEGRAM}
          className="px-10 py-5 bg-red-500 rounded-xl font-bold glow">
          GARANTIR ACESSO
        </motion.a>
      </section>
    </main>
  );
}