export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-4xl font-bold">Controla tu inventario en minutos</h1>
        <p className="text-gray-500">Agrega productos, controla stock y registra ventas. Simple.</p>
        <a href="/auth" className="inline-block px-6 py-3 rounded-xl bg-black text-white">
          Prueba Gratis 14 Días
        </a>
      </div>
    </main>
  );
}
