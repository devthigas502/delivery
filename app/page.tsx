import { client } from '@/lib/client'
import Link from 'next/link'
import React from 'react'

export default async function page() {
  const categorias = await client.categorias.findMany()

  return (
    <div className='grid grid-cols-3 p-5 gap-2'>
      {categorias.map((item, index) => (
        <div key={index} className='p-5 rounded-xs text-white' style={{background: item.color}}>
          <div>{item.nome}</div>
          <Link href={item.slug}>Ver mais</Link>
        </div>
      ))}
    </div>
  )
}
