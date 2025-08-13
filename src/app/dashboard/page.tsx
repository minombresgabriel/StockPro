'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Producto = {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
  imagen: string | null;
};

export default function Dashboard() {
  const [sessionChecked, setSessionChecked] = useState(false);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [form, setForm] = useState({ nombre: '', precio: 0, stock: 0 });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) window.location.href = '/auth';
      else {
        setSessionChecked(true);
        loadProductos();
      }
    });
  }, []);

  async function loadProductos() {
    const { data: u } = await supabase.auth.getUser();
    const userId = u.user?.id;
    const { data, error } = await supabase
      .from('productos')
      .select('id,nombre,precio,stock,imagen')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) alert(error.message);
    else setProductos(data as Producto[]);
  }

  async function addProducto() {
    const { data: u } = await supabase.auth.getUser();
    const userId = u.user?.id;
    const { error } = await supabase.from('productos').insert({
      user_id: userId,
      nombre: form.nombre,
      precio: form.precio,
      stock: form.stock,
    });
    if (error) alert(error.message);
    else {
      setForm({ nombre: '', precio: 0, stock: 0 });
      loadProductos();
    }
  }

  if (!sessionChecked) return null;

  return (
    <main className="p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <button
          className="px-4 py-2 rounded-xl border"
          onClick={async ()=>{ await supabase.auth.signOut(); window.location.href='/'; }}
        >Salir</button>
      </header>

      <section className="grid md:grid-cols-3 gap-4 items-start">
        <div className="border rounded-2xl p-4 space-y-3">
          <h2 className="font-medium">Nuevo producto</h2>
          <input className="w-full border rounded-xl p-2" placeholder="Nombre"
            value={form.nombre} onChange={e=>setForm({...form, nombre: e.target.value})}/>
          <input className="w-full border rounded-xl p-2" placeholder="Precio" type="number"
            value={form.precio} onChange={e=>setForm({...form, precio: Number(e.target.value)})}/>
          <input className="w-full border rounded-xl p-2" placeholder="Stock" type="number"
            value={form.stock} onChange={e=>setForm({...form, stock: Number(e.target.value)})}/>
          <button className="w-full bg-black text-white rounded-xl p-2" onClick={addProducto}>Agregar</button>
        </div>

        <div className="md:col-span-2 border rounded-2xl p-4">
          <h2 className="font-medium mb-3">Productos</h2>
          <ul className="space-y-2">
            {productos.map(p=>(
              <li key={p.id} className="flex items-center justify-between border rounded-xl p-3">
                <div>
                  <p className="font-medium">{p.nombre}</p>
                  <p className="text-sm text-gray-500">${p.precio} · Stock: {p.stock}</p>
                </div>
                {/* Edición/venta/Eliminar lo añadimos mañana */}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
