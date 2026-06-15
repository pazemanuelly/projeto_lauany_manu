import Image from 'next/image';
import React from 'react';

export default function Equipe() {
  const integrantes = [
    {
      nome: "Emanuelly",
      curso: "Técnica em Desenvolvimento de Sistemas",
      foto: "https://github.com/pazemanuelly.png", // Link automático da foto do GitHub
    },
    {
      nome: "Lauany",
      curso: "Técnica em Desenvolvimento de Sistemas",
      foto: "https://github.com/lauanykaline3-hub.png",
    }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-10">
      {integrantes.map((pessoa, index) => (
        <div key={index} className="flex flex-col items-center group">
          {/* Foto */}
          <div className="w-48 h-48 overflow-hidden rounded-2xl shadow-lg mb-4 border-4 border-white group-hover:border-pink-500 transition-all">
            <img 
              src={pessoa.foto} 
              alt={pessoa.nome}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Nome e Curso */}
          <div className="text-center">
            <span className="text-xl font-bold text-pink-900">{pessoa.nome}</span>
            <span className="ml-2 text-lg text-pink-500">— {pessoa.curso}</span>
          </div>
        </div>
      ))}
    </div>
  );
}