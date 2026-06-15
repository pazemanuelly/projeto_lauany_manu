import React from 'react';
import Link from 'next/link';

export default function QueroSaberMais() {
    return (
        <Link href="https://academiadelibras.com/">
            <div className="text-3xl font-bold text-pink-500 mb-6 border-b pb-2">
                Clique aqui!
                </div>
        </Link>
    );
}