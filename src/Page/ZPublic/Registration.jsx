import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/amallogob.jpg';

const Registration = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    tel: '',
    email: '',
    password: '',
    confirmPassword: '',
    typeuser: 0,
    statut: 1,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Ajout

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      console.log('Submitting form:', form);
      const response = await fetch('http://localhost/back-taxi819/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: form.nom,
          prenom: form.prenom,
          tel: form.tel,
          email: form.email,
          password: form.password,
          typeuser: form.typeuser,
          statut: form.statut,
        }),
      });
      const data = await response.json();
      if (data.message) {
        setSuccess('Account created successfully!');
        // navigate('/login');
      } else {a
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('Server error');
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen w-full">
      {/* Left side: Logo */}
      <div className="w-full md:w-1/2 bg-[#162534] flex flex-col justify-center items-center p-0 m-0 min-h-[200px] md:min-h-screen">
        <img src={logo} alt="AMAL HOPE" className="w-2/3 md:w-full h-auto md:h-full object-contain" />
      </div>
      {/* Right side: Form */}
      <div className="w-full md:w-1/2 bg-white flex flex-col justify-center items-center px-4 md:px-12 py-8 md:py-0 min-h-[200px] md:min-h-screen">
        <div className="flex gap-2 md:gap-4 mb-6">
          <button
            className="bg-[#162534] text-white px-4 md:px-8 py-2 rounded-full text-base md:text-lg font-semibold focus:outline-none"
            onClick={() => navigate('/registration')}
          >
            Sign up
          </button>
          <button
            className="border-2 border-[#162534] text-[#162534] px-4 md:px-8 py-2 rounded-full text-base md:text-lg font-semibold focus:outline-none"
            onClick={() => navigate('/login')}
          >
            Log in
          </button>
        </div>
        <h2 className="text-[#162534] text-base md:text-xl mb-4 md:mb-8 text-center font-medium">
          To keep connecting with us please login with your personal info !
        </h2>
        <form className="w-full max-w-md flex flex-col gap-4 md:gap-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[#162534] font-semibold mb-1">Nom</label>
            <input
              type="text"
              name="nom"
              value={form.nom}
              onChange={handleChange}
              placeholder="Votre nom"
              className="w-full border-b-2 border-gray-300 focus:border-[#162534] outline-none py-2 text-[#162534] placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="block text-[#162534] font-semibold mb-1">Prénom</label>
            <input
              type="text"
              name="prenom"
              value={form.prenom}
              onChange={handleChange}
              placeholder="Votre prénom"
              className="w-full border-b-2 border-gray-300 focus:border-[#162534] outline-none py-2 text-[#162534] placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="block text-[#162534] font-semibold mb-1">Téléphone</label>
            <input
              type="text"
              name="tel"
              value={form.tel}
              onChange={handleChange}
              placeholder="Votre téléphone"
              className="w-full border-b-2 border-gray-300 focus:border-[#162534] outline-none py-2 text-[#162534] placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="block text-[#162534] font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@website.com"
              className="w-full border-b-2 border-gray-300 focus:border-[#162534] outline-none py-2 text-[#162534] placeholder-gray-400"
              required
            />
          </div>
          <div className="relative">
            <label className="block text-[#162534] font-semibold mb-1">Mot de passe</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="********"
              className="w-full border-b-2 border-gray-300 focus:border-[#162534] outline-none py-2 text-[#162534] placeholder-gray-400 pr-10"
              required
            />
          </div>
          <div className="relative">
            <label className="block text-[#162534] font-semibold mb-1">Confirmer mot de passe</label>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="********"
              className="w-full border-b-2 border-gray-300 focus:border-[#162534] outline-none py-2 text-[#162534] placeholder-gray-400 pr-10"
              required
            />
          </div>
          <div className="flex items-center mb-2">
            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
              className="mr-2"
            />
            <label htmlFor="showPassword" className="text-xs text-[#162534] cursor-pointer">
              Afficher le mot de passe
            </label>
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">{success}</div>}
          <button
            type="submit"
            className="w-full bg-[#162534] text-white py-3 rounded-full text-base md:text-lg font-semibold mt-2 md:mt-4"
          >
            Send Request
          </button>
          <div className="flex items-center mt-2">
            <input type="checkbox" className="mr-2" required />
            <span className="text-xs text-[#162534]">
              Creating an account means you're okay with our terms of service and our privacy policy
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
