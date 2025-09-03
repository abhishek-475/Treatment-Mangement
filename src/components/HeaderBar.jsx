import React from 'react'

function HeaderBar({ onAddClick, onSaveClick, onLogout }) {
    return (
        <div className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center rounded-2xl bg-black/5 font-semibold w-9 h-9">TM</span>
                <h1 className="text-xl sm:text-2xl font-semibold">Treatment List</h1>
            </div>
            <div className="flex items-center gap-2">
                <button onClick={onAddClick} className="px-4 py-2 rounded-2xl bg-black text-white">+ Add</button>
                <button onClick={onSaveClick} className="px-4 py-2 rounded-2xl bg-emerald-600 text-white">Save</button>
                <button onClick={onLogout} className="px-4 py-2 rounded-2xl bg-gray-200">Logout</button>
            </div>
        </div>
    )
}

export default HeaderBar
