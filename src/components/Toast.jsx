import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideToast } from '../store/treatmentSlice';

function Toast() {

    const dispatch = useDispatch();
    const toast = useSelector(s => s.treatments.toast);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => dispatch(hideToast()), 2500);
        return () => clearTimeout(t);
    }, [toast, dispatch]);

    if (!toast) return null;

    return (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-2xl shadow-lg text-sm ${toast.type === "error" ? "bg-red-600 text-white" : toast.type === "info" ? "bg-blue-600 text-white" : "bg-emerald-600 text-white"
            }`}>
            {toast.message}
        </div>
    )
}

export default Toast
