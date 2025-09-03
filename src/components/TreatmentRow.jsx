import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { removeTreatment } from '../store/treatmentSlice';

function TreatmentRow({ t }) {

    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const onRemove = async () => {
        if (loading) return;
        setLoading(true);
        try { await dispatch(removeTreatment(t.id)).unwrap(); }
        catch (e) { /* slice shows toast */ }
        finally { setLoading(false); }
    };

    return (
        <div className="grid grid-cols-[1fr_auto] items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border">
            <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-neutral-500">Code: {t.code || "—"}</div>
            </div>
            <button onClick={onRemove} disabled={loading} className="px-3 py-2 rounded-xl bg-rose-600 text-white text-sm">
                {loading ? "Removing…" : "Remove"}
            </button>
        </div>
    )
}

export default TreatmentRow
