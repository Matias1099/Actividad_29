import React from 'react';
export default function Saludo({ nombre, children }) {
  return (
    <>
      <p>{children} {nombre}</p>
    </>
  );
}
