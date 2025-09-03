import { createSlice, createAsyncThunk, nanoid } from "@reduxjs/toolkit";

/* ------------------ API BASE ------------------
   Set API_BASE to your backend (e.g. 'https://api.example.com')
   If left empty (''), the code uses a localStorage mock.
*/
const API_BASE = ""; // <-- set your API URL here when ready

const API = {
    LIST: `${API_BASE}/api/treatments`,
    ADD: `${API_BASE}/api/treatments`,
    REMOVE: (id) => `${API_BASE}/api/treatments/${id}`,
    LOGOUT: `${API_BASE}/api/auth/logout`,
};

const useMock = !API_BASE; // if empty, use mock

/* ------------------ mock API (localStorage) ------------------ */
const mockKey = "treatments-demo";
const mockDelay = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const mockApi = {
    async list() {
        await mockDelay();
        const raw = localStorage.getItem(mockKey);
        return raw ? JSON.parse(raw) : [];
    },
    async add(payload) {
        await mockDelay();
        const cur = (await mockApi.list()) || [];
        const incoming = Array.isArray(payload) ? payload : [payload];
        const deduped = [...cur];
        for (const it of incoming) {
            if (!deduped.some((d) => d.name.toLowerCase() === it.name.toLowerCase())) {
                deduped.push({ id: it.id || nanoid(), ...it });
            }
        }
        localStorage.setItem(mockKey, JSON.stringify(deduped));
        return deduped;
    },
    async remove(id) {
        await mockDelay();
        const cur = (await mockApi.list()) || [];
        const next = cur.filter((t) => t.id !== id);
        localStorage.setItem(mockKey, JSON.stringify(next));
        return { ok: true };
    },
    async logout() {
        await mockDelay(150);
        return { ok: true };
    },
};

/* ------------------ thunks ------------------ */
export const fetchTreatments = createAsyncThunk("treatments/fetch", async (_, { rejectWithValue }) => {
    try {
        if (useMock) return await mockApi.list();
        const r = await fetch(API.LIST);
        if (!r.ok) throw new Error(`GET ${r.status}`);
        return await r.json();
    } catch (e) {
        return rejectWithValue(e.message);
    }
});

export const addTreatments = createAsyncThunk("treatments/add", async (payload, { rejectWithValue }) => {
    try {
        if (useMock) return await mockApi.add(payload);
        const r = await fetch(API.ADD, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        if (!r.ok) throw new Error(`POST ${r.status}`);
        return await r.json();
    } catch (e) {
        return rejectWithValue(e.message);
    }
});

export const removeTreatment = createAsyncThunk("treatments/remove", async (id, { rejectWithValue }) => {
    try {
        if (useMock) {
            await mockApi.remove(id);
            return id;
        }
        const r = await fetch(API.REMOVE(id), { method: "DELETE" });
        if (!r.ok) throw new Error(`DELETE ${r.status}`);
        return id;
    } catch (e) {
        return rejectWithValue(e.message);
    }
});

export const logoutThunk = createAsyncThunk("auth/logout", async () => {
    if (useMock) return mockApi.logout();
    const r = await fetch(API.LOGOUT, { method: "POST" });
    return { ok: r.ok };
});

/* ------------------ slice ------------------ */
const slice = createSlice({
    name: "treatments",
    initialState: {
        items: [],
        status: "idle",
        error: null,
        toast: null,
    },
    reducers: {
        clearAll(state) {
            state.items = [];
            state.status = "idle";
            state.error = null;
            state.toast = null;
        },
        showToast(state, action) {
            state.toast = action.payload;
        },
        hideToast(state) {
            state.toast = null;
        },
        addLocal: {
            reducer(state, action) {
                const exists = state.items.some((t) => t.name.toLowerCase() === action.payload.name.toLowerCase());
                if (exists) {
                    state.toast = { type: "error", message: `“${action.payload.name}” already added.` };
                } else {
                    state.items.push(action.payload);
                    state.toast = { type: "success", message: `Added “${action.payload.name}”.` };
                }
            },
            prepare(item) {
                return { payload: { id: item.id || nanoid(), ...item } };
            },
        },
    },
    extraReducers(builder) {
        builder
            .addCase(fetchTreatments.pending, (s) => { s.status = "loading"; s.error = null; })
            .addCase(fetchTreatments.fulfilled, (s, a) => { s.status = "succeeded"; s.items = a.payload || []; })
            .addCase(fetchTreatments.rejected, (s, a) => { s.status = "failed"; s.error = a.payload || a.error?.message; })
            .addCase(addTreatments.fulfilled, (s, a) => {
                const payload = a.payload;
                s.items = Array.isArray(payload) ? payload : (Array.isArray(s.items) ? [...s.items, payload] : [payload]);
                s.toast = { type: "success", message: "Treatments saved." };
            })
            .addCase(addTreatments.rejected, (s, a) => { s.toast = { type: "error", message: a.payload || a.error?.message || "Save failed" }; })
            .addCase(removeTreatment.fulfilled, (s, a) => {
                s.items = s.items.filter((t) => t.id !== a.payload);
                s.toast = { type: "success", message: "Treatment removed." };
            })
            .addCase(removeTreatment.rejected, (s, a) => { s.toast = { type: "error", message: a.payload || a.error?.message || "Delete failed" }; })
            .addCase(logoutThunk.fulfilled, (s) => {
                s.items = []; s.status = "idle"; s.error = null; s.toast = { type: "info", message: "Logged out." };
            });
    },
});

export const { clearAll, showToast, hideToast, addLocal } = slice.actions;
export default slice.reducer;
