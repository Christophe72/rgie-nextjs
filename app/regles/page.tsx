'use client'

import { useEffect, useState } from 'react'

interface Regle {
  id: number
  domaine: string
  exigence: string
  valeur: string
  reference: string
}

export default function ReglesPage() {
  const [regles, setRegles] = useState<Regle[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState<Omit<Regle, 'id'>>({
    domaine: '',
    exigence: '',
    valeur: '',
    reference: ''
  })
  const [editingId, setEditingId] = useState<number | null>(null)

  useEffect(() => { fetchRegles() }, [])

  async function fetchRegles() {
    setLoading(true)
    const res = await fetch('/api/regles')
    const data = await res.json()
    setRegles(data)
    setLoading(false)
  }

  async function saveRegle() {
    if (editingId) {
      await fetch(`/api/regles/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
    } else {
      await fetch('/api/regles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
    }
    setForm({ domaine: '', exigence: '', valeur: '', reference: '' })
    setEditingId(null)
    fetchRegles()
  }

  async function deleteRegle(id: number) {
    if (confirm('Supprimer cette règle ?')) {
      await fetch(`/api/regles/${id}`, { method: 'DELETE' })
      fetchRegles()
    }
  }

  function editRegle(regle: Regle) {
    setForm({
      domaine: regle.domaine,
      exigence: regle.exigence,
      valeur: regle.valeur,
      reference: regle.reference
    })
    setEditingId(regle.id)
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Règles RGIE</h1>

      <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px', borderRadius: 6 }}>
        <h2>{editingId ? 'Modifier la règle' : 'Ajouter une règle'}</h2>
        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr' }}>
          <input placeholder="Domaine" value={form.domaine} onChange={(e) => setForm({ ...form, domaine: e.target.value })} />
          <input placeholder="Exigence" value={form.exigence} onChange={(e) => setForm({ ...form, exigence: e.target.value })} />
          <input placeholder="Valeur" value={form.valeur} onChange={(e) => setForm({ ...form, valeur: e.target.value })} />
          <input placeholder="Référence" value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} />
          <div>
            <button onClick={saveRegle} style={{ marginRight: 8 }}>{editingId ? 'Mettre à jour' : 'Ajouter'}</button>
            {editingId && <button onClick={() => { setEditingId(null); setForm({ domaine: '', exigence: '', valeur: '', reference: '' }) }}>Annuler</button>}
          </div>
        </div>
      </div>

      {loading ? <p>Chargement...</p> : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th style={{ border: '1px solid #ddd', padding: 8 }}>ID</th>
                <th style={{ border: '1px solid #ddd', padding: 8 }}>Domaine</th>
                <th style={{ border: '1px solid #ddd', padding: 8 }}>Exigence</th>
                <th style={{ border: '1px solid #ddd', padding: 8 }}>Valeur</th>
                <th style={{ border: '1px solid #ddd', padding: 8 }}>Référence</th>
                <th style={{ border: '1px solid #ddd', padding: 8 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {regles.map((r) => (
                <tr key={r.id}>
                  <td style={{ border: '1px solid #eee', padding: 8 }}>{r.id}</td>
                  <td style={{ border: '1px solid #eee', padding: 8 }}>{r.domaine}</td>
                  <td style={{ border: '1px solid #eee', padding: 8 }}>{r.exigence}</td>
                  <td style={{ border: '1px solid #eee', padding: 8 }}>{r.valeur}</td>
                  <td style={{ border: '1px solid #eee', padding: 8 }}>{r.reference}</td>
                  <td style={{ border: '1px solid #eee', padding: 8 }}>
                    <button onClick={() => editRegle(r)} style={{ marginRight: 8 }}>✏️</button>
                    <button onClick={() => deleteRegle(r.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
