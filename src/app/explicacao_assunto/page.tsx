import React from 'react';

export default function ExplicacaoPage() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md text-gray-800">
      <h1 className="text-3xl font-bold text-pink-500 mb-6 border-b pb-2">
        Explicando Nosso Projeto
      </h1>
      
      <p className="text-lg leading-relaxed mb-4">
        Seja bem-vindo ao nosso 𝘼𝙥𝙡𝙞𝙘𝙖𝙩𝙞𝙫𝙤 𝙙𝙚 𝙏𝙧𝙖𝙙𝙪𝙘̧𝙖̃𝙤 𝘼𝙪𝙩𝙤𝙢𝙖́𝙩𝙞𝙘𝙖 𝙥𝙖𝙧𝙖 𝙇𝙞𝙗𝙧𝙖𝙨. 
        Este sistema foi desenvolvido com o propósito de aproximar a comunicação 
        e promover a inclusão social por meio da tecnologia.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-3 text-pink-600">
         🌸 Como funciona? 🌸
      </h2>
      <p className="text-base leading-relaxed mb-4">
        O sistema ensina comandos básicos para o aprendizado em Libras, incluindo um vídeo sobre os comandos básicos para que haja melhor compreensão.
      </p>

      <div className="mt-8 bg-pink-50 p-4 rounded-xl border border-pink-100 text-sm text-pink-700">
        <strong>Status do Projeto:</strong> Concluído.
      </div>
    </div>
  );

}

