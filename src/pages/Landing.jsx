import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTreatments, addTreatments, logoutThunk, clearAll, showToast } from "../store/treatmentSlice";
import HeaderBar from "../components/HeaderBar";
import AddTreatmentModal from "../components/AddTreatmentModal";
import TreatmentList from "../components/TreatmentList";
import Toast from "../components/Toast";
import { useNavigate } from "react-router-dom";

function Landing() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { items } = useSelector(s => s.treatments);
    const [open, setOpen] = useState(false);

    useEffect(() => { dispatch(fetchTreatments()); }, [dispatch]);

    const onSave = async () => {
        if (!items.length) {
            dispatch(showToast({ type: "info", message: "Nothing to save." }));
            return;
        }
        try { await dispatch(addTreatments(items)).unwrap(); }
        catch (e) { /* slice will show toast */ }
    };

    const onLogout = async () => {
        try { await dispatch(logoutThunk()).unwrap(); } finally {
            dispatch(clearAll());
            localStorage.removeItem("token");
            navigate("/login");
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900">
            <div className="max-w-3xl mx-auto pb-20">
                <HeaderBar onAddClick={() => setOpen(true)} onSaveClick={onSave} onLogout={onLogout} />
                <div className="px-4">
                    <TreatmentList />
                </div>
            </div>

            <AddTreatmentModal open={open} onClose={() => setOpen(false)} />
            <Toast />
        </div>
    )
}

export default Landing
