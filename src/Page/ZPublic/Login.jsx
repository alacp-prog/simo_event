import React, { useState, useEffect } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import logo from '../../assets/taxia.jpg'
import logomobile from '../../assets/logooff.jpg'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [animate, setAnimate] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100)
    setTimeout(() => setShowForm(true), 700)
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const res = await fetch('http://localhost/back-taxi819/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (res.ok) {
        // Stocker token ou user info si nécessaire
        localStorage.setItem('user', JSON.stringify(data))
        navigate('/dashboard') // redirection si succès
      } else {
        alert(data.message || 'Échec de connexion')
      }
    } catch (error) {
      console.error('Erreur de connexion:', error)
      alert('Une erreur est survenue')
    }
  }

  return (
    <div className="h-screen w-full font-poppins overflow-hidden bg-black flex flex-col md:flex-row">
      {/* Logo mobile */}
      <div
        className={`flex md:hidden w-full justify-center items-center p-4 transition-all duration-700 delay-200 ${
          showForm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <img
          src={logomobile}
          alt="Logo mobile"
          className="h-26 object-contain drop-shadow-lg transition-all duration-700 ease-out"
          style={{ maxWidth: 160 }}
        />
      </div>

      {/* Logo gauche desktop */}
      <div className="hidden md:flex w-1/3 h-full items-center justify-center bg-gradient-to-r from-black/70 to-transparent">
        <div className="w-full h-full bg-transparent rounded-3xl shadow-2xl backdrop-blur-md flex items-center justify-center">
          <img
            src={logo}
            alt="Logo gauche"
            className={`w-full h-full object-contain drop-shadow-lg transition-all duration-700 ease-out scale-x-[-1] ${
              animate ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
            }`}
          />
        </div>
      </div>

      {/* Formulaire */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/3 z-10">
        <div
          className={`w-full md:w-11/12 max-w-lg rounded-2xl bg-transparent backdrop-blur shadow-lg p-10 my-auto transition-all duration-700 delay-200 ${
            showForm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="mb-8 text-center">
            <p className="text-2xl text-white font-semibold tracking-widest uppercase font-poppins">
              Bienvenue chez nous
            </p>
          </div>

          <form className="w-full max-w-sm mx-auto" onSubmit={handleLogin}>
            <label className="block text-white font-semibold mb-2 uppercase tracking-wide text-base font-poppins">
              Email
            </label>
            <input
              type="email"
              placeholder="name@website.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-6 px-4 py-3 border-b-2 border-white bg-transparent text-white placeholder-gray-300 focus:outline-none font-semibold text-base tracking-wide rounded-full"
              required
            />

            <label className="block text-white font-semibold mb-2 uppercase tracking-wide text-base font-poppins">
              Mot de passe
            </label>
            <div className="relative mb-6">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-b-2 border-white bg-transparent text-white placeholder-gray-300 focus:outline-none font-semibold text-base tracking-wide rounded-full"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-[#112536] text-white rounded-full py-3 font-semibold text-lg mb-3 hover:bg-[#1a2e40] transition uppercase tracking-wide"
            >
              Log in
            </button>
          </form>

          <div className="mt-2 text-center">
            <button
              className="text-white underline text-sm font-medium hover:text-gray-300 uppercase bg-transparent border-none outline-none tracking-wide"
              style={{ cursor: 'pointer' }}
              type="button"
              onClick={() => navigate('/forgetpassword')}
            >
              Mot de passe oublié ? Cliquez ici
            </button>
          </div>
        </div>
      </div>

      {/* Logo droite desktop */}
      <div className="hidden md:flex w-1/3 h-full items-center justify-center bg-gradient-to-l from-black/70 to-transparent">
        <div className="w-full h-full bg-transparent rounded-3xl shadow-2xl backdrop-blur-md flex items-center justify-center">
          <img
            src={logo}
            alt="Logo droite"
            className={`w-full h-full object-contain drop-shadow-lg transition-all duration-700 ease-out ${
              animate ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
            }`}
          />
        </div>
      </div>
    </div>
  )
}

export default Login
