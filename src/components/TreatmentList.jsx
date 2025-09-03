import React from 'react'
import { useSelector } from "react-redux";
import TreatmentRow from './TreatmentRow';

function TreatmentList() {

    const { items, status } = useSelector((s) => s.treatments);

    if (status === "loading") return <div className="p-6 text-sm text-neutral-500">Loading treatments…</div>;
    if (!items.length) return <div className="p-6 text-sm text-neutral-500">No treatments yet. Click <span className="font-medium">Add</span>.</div>;

    return (
        <div className="grid gap-3 p-4">
            {items.map(t => <TreatmentRow key={t.id} t={t} />)}
        </div>

    )
}

export default TreatmentList
