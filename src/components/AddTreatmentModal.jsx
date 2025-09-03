import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addLocal, showToast } from '../store/treatmentSlice';


const TREATMENT_CATALOG = [
  { code: "CONSULT", label: "Consultation" },
  { code: "XRAY", label: "X-Ray" },
  { code: "ROOT_CANAL", label: "Root Canal" },
  { code: "FILLING", label: "Tooth Filling" },
  { code: "CLEANING", label: "Dental Cleaning" },
  { code: "BRACES", label: "Braces" },
];

function AddTreatmentModal({ open, onClose }) {

  const dispatch = useDispatch();
  const items = useSelector(s => s.treatments.items);
  const [selected, setSelected] = useState("");
  const options = useMemo(() => TREATMENT_CATALOG, []);

  useEffect(() => { if (!open) setSelected(""); }, [open]);

  const onAdd = () => {
    if (!selected) {
      dispatch(showToast({ type: "info", message: "Pick a treatment first." }));
      return;
    }
    const exists = items.some(t => t.name.toLowerCase() === selected.toLowerCase());
    if (exists) {
      dispatch(showToast({ type: "error", message: `“${selected}” already added.` }));
      return;
    }
    const code = options.find(o => o.label === selected)?.code;
    dispatch(addLocal({ name: selected, code }));
    onClose();
  };

  if (!open) return null;


  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-xl border">
        <div className="p-5 border-b">
          <h3 className="text-lg font-semibold">Add Treatment</h3>
          <p className="text-xs text-neutral-500 mt-1">Select a treatment from the list below.</p>
        </div>
        <div className="p-5 grid gap-4">
          <select value={selected} onChange={(e) => setSelected(e.target.value)} className="w-full rounded-2xl border px-3 py-2">
            <option value="">— Select —</option>
            {options.map(o => <option key={o.code} value={o.label}>{o.label}</option>)}
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={onClose} className="px-4 py-2 rounded-2xl bg-gray-200">Cancel</button>
            <button onClick={onAdd} className="px-4 py-2 rounded-2xl bg-black text-white">Add</button>
          </div>
        </div>
      </div>
    </div>

  )
}

export default AddTreatmentModal
