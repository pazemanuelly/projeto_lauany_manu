import React from 'react';

export default function ExplicacaoPage() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-md text-gray-800 my-6">
      {/* Título Principal */}
      <h1 className="text-2xl sm:text-3xl font-extrabold text-pink-500 mb-6 border-b pb-2 flex items-center gap-2">
        Português <span className="text-pink-400">➔</span> Libras
      </h1>
      
      {/* Texto Introdutório */}
      <p className="text-base sm:text-lg leading-relaxed mb-6 text-gray-700">
        A portabilidade e a arquitetura modular da nossa plataforma garantem uma implementação ágil em sistemas legados, 
        transformando dados complexos em conexões humanas legítimas. 
        Viabilizar a comunicação espaço-visual é chancelar a maturidade tecnológica e ética de uma organização.
      </p>

      {/* Subtítulo */}
      <h2 className="text-lg sm:text-xl font-semibold mt-6 mb-3 text-pink-600 flex items-center gap-2">
        🌸 Como pode ser executado? 🌸
      </h2>
      
      <p className="text-sm sm:text-base leading-relaxed mb-6 text-gray-600">
        Inicialmente, será mostrado um vídeo informativo, e em seguida, uma imagem sobre o alfabeto em libras.
      </p>

      {/* Container Responsivo do Vídeo */}
      <div className="mt-8 bg-pink-50 p-3 sm:p-4 rounded-xl border border-pink-100 shadow-inner">
        <div className="w-full aspect-video rounded-lg overflow-hidden">
          <iframe 
            className="w-full h-full"
            src="https://www.youtube.com/embed/udWSfcwMgH4?si=oHC5UqqHHoH5WTRX" 
            title="YouTube video player" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Seção da Imagem do Alfabeto em Libras */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-pink-600 mb-3">
          Alfabeto em Libras
        </h3>
        <div className="bg-gray-50 p-2 sm:p-4 rounded-xl border border-gray-200 shadow-sm flex justify-center">
          <img 
            src="https://static.escolakids.uol.com.br/2026/02/alfabeto-libras.jpg" 
            alt="Alfabeto ilustrado da Língua Brasileira de Sinais (Libras)" 
            className="w-full max-w-2xl h-auto rounded-lg shadow-sm object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}