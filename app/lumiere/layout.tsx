import React from 'react'

export default function LightLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* Capa negra fija: tapa toda la ventana para que ningún hueco muestre el fondo blanco del body */}
      <div
        className="fixed inset-0 bg-black -z-10"
        aria-hidden
      />
      {children}
    </>
  )
}
