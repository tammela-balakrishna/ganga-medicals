import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createProduct, fetchProduct, updateProduct } from '../../services/api'

export default function ProductForm(){
  const { id } = useParams()
  const editing = !!id
  const [form, setForm] = useState({
    name: '',
    category: 'human',
    brand: '',
    description: '',
    price: 0,
    stock: 0,
    expiry_date: '',
    batch_number: '',
    image: '',
    requires_prescription: false,
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(()=>{
    let mounted = true
    if (editing){
      (async ()=>{
        try{
          const res = await fetchProduct(id)
          if(mounted) {
            setForm({
              ...res.data,
              category: res.data.category || 'human',
              brand: res.data.brand || '',
              description: res.data.description || '',
              expiry_date: res.data.expiry_date || '',
              batch_number: res.data.batch_number || '',
              image: res.data.image || '',
              requires_prescription: Boolean(res.data.requires_prescription),
            })
          }
        }catch(e){ console.error(e) }
      })()
    }
    return ()=> mounted = false
  },[id, editing])

  const submit = async (e) =>{
    e.preventDefault()
    setLoading(true)
    try{
      if (editing) await updateProduct(id, form)
      else await createProduct(form)
      navigate('/admin/products')
    }catch(e){ console.error(e); alert('Save failed') }
    finally{ setLoading(false) }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">{editing ? 'Edit' : 'Create'} Product</h2>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="block text-sm">Name</label>
          <input required value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Description</label>
          <textarea value={form.description} onChange={e=>setForm({...form, description: e.target.value})} className="w-full p-2 border rounded" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm">Category</label>
            <select value={form.category} onChange={e=>setForm({...form, category: e.target.value})} className="w-full p-2 border rounded">
              <option value="human">Human</option>
              <option value="veterinary">Veterinary</option>
              <option value="otc">OTC</option>
            </select>
          </div>
          <div>
            <label className="block text-sm">Brand</label>
            <input value={form.brand} onChange={e=>setForm({...form, brand: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-sm">Price</label>
            <input type="number" value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm">Stock</label>
            <input type="number" value={form.stock} onChange={e=>setForm({...form, stock: Number(e.target.value)})} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm">Requires Rx</label>
            <select value={String(form.requires_prescription)} onChange={e=>setForm({...form, requires_prescription: e.target.value==='true'})} className="w-full p-2 border rounded">
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm">Expiry Date</label>
            <input type="date" value={form.expiry_date} onChange={e=>setForm({...form, expiry_date: e.target.value})} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm">Batch Number</label>
            <input value={form.batch_number} onChange={e=>setForm({...form, batch_number: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        </div>
        <div>
          <label className="block text-sm">Image URL</label>
          <input type="url" value={form.image} onChange={e=>setForm({...form, image: e.target.value})} className="w-full p-2 border rounded" />
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
          <button type="button" className="text-gray-600" onClick={()=>navigate(-1)}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
