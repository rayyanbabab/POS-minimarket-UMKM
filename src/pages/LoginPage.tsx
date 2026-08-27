import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import toast from 'react-hot-toast'
import { ShoppingCart } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const signIn = useAuthStore(state => state.signIn)
  const navigate = useNavigate()
  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      await signIn(email, password)
      toast.success('Login berhasil!')
      navigate('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <ShoppingCart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">POS Minimarket</h1>
          <p className="text-gray-600 mt-1">Sistem Kasir Modern</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="email@example.com"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-md">
          <p className="text-sm font-medium text-gray-700 text-center mb-3">
            Contoh akun demo (buat di Supabase Dashboard):
          </p>
          <div className="grid gap-3 text-sm text-gray-700">
            <div className="grid grid-cols-3 gap-2 px-3 py-2 bg-white rounded-md shadow-sm">
              <span className="font-semibold">Role</span>
              <span className="font-semibold">Email</span>
              <span className="font-semibold">Password</span>
            </div>
            <div className="grid grid-cols-3 gap-2 px-3 py-2 bg-slate-50 rounded-md">
              <span>Admin</span>
              <span>admin@example.com</span>
              <span>password123</span>
            </div>
            <div className="grid grid-cols-3 gap-2 px-3 py-2 bg-slate-50 rounded-md">
              <span>Kasir</span>
              <span>kasir@example.com</span>
              <span>password123</span>
            </div>
            <div className="grid grid-cols-3 gap-2 px-3 py-2 bg-slate-50 rounded-md">
              <span>Manajer</span>
              <span>manajer@example.com</span>
              <span>password123</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-4">
            Catatan: Buat akun ini di Supabase Auth dan tambahkan data pengguna di tabel `users` dengan role yang sesuai.
          </p>
        </div>
      </div>
    </div>
  )
}