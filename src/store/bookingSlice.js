import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/api'

export const submitBooking = createAsyncThunk(
  'booking/submit',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/bookings/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data || { detail: 'Submission failed.' })
    }
  }
)

export const PLAN_PRICES = { '30min': 8000, '60min': 16000, premium: 28000 }
export const PLAN_LABELS = {
  '30min': 'Quick Consult — 30 Minutes',
  '60min': 'Standard — 60 Minutes',
  premium: 'Premium — 60 Minutes + Extras',
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    selectedPlan: null,
    form: { fullName: '', email: '', phone: '' },
    paymentSlip: null,
    status: 'idle',
    error: null,
    booking: null,
  },
  reducers: {
    selectPlan: (state, action) => { state.selectedPlan = action.payload },
    updateField: (state, action) => { state.form[action.payload.name] = action.payload.value },
    setPaymentSlip: (state, action) => { state.paymentSlip = action.payload },
    resetBooking: (state) => { state.status = 'idle'; state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitBooking.pending, (s) => { s.status = 'loading'; s.error = null })
      .addCase(submitBooking.fulfilled, (s, a) => { s.status = 'succeeded'; s.booking = a.payload })
      .addCase(submitBooking.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload })
  },
})

export const { selectPlan, updateField, setPaymentSlip, resetBooking } = bookingSlice.actions
export default bookingSlice.reducer
