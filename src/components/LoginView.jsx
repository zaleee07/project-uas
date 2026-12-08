import React, { useState } from 'react';
import { 
  Ship, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  AlertTriangle, 
  UserCheck, 
  Building2, 
  Sparkles,
  KeyRound,
  User,
  Sun,
  Moon
} from 'lucide-react';
import { DEFAULT_USERS, authenticate, registerNewUser } from '../data/authUsers';
import { getAppProfile } from '../data/firebaseRepository';
import { firebaseAuth } from '../lib/firebase';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';

export default function LoginView({ onLoginSuccess, theme = 'light', onToggleTheme, firebaseMode = false }) {
  const [tab, setTab] = useState('login'); // 'login' or 'register'
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState(firebaseMode ? '' : 'operator@cargotrace.com');
  const [loginPassword, setLoginPassword] = useState(firebaseMode ? '' : 'operator123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  
  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regRole, setRegRole] = useState('customer');
  const [regCompany, setRegCompany] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Status & feedback
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  // Quick fill demo user credentials
  const handleSelectDemoUser = (user, autoSubmit = false) => {
    if (firebaseMode) return;
    setTab('login');
    setLoginEmail(user.email);
    setLoginPassword(user.password);
    setErrorMessage('');

    if (autoSubmit) {
      setIsLoading(true);
      setTimeout(() => {
        const res = authenticate(user.email, user.password);
        setIsLoading(false);
        if (res.success) {
          onLoginSuccess(res.user, rememberMe);
        } else {
          setErrorMessage(res.message);
        }
      }, 300);
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMessage('Harap isi email dan password dengan benar.');
      return;
    }

    if (firebaseMode) {
      setIsLoading(true);
      (async () => {
        try {
          const credential = await signInWithEmailAndPassword(
            firebaseAuth,
            loginEmail.trim(),
            loginPassword
          );
          const profile = await getAppProfile(credential.user);
          onLoginSuccess(profile, rememberMe);
        } catch (error) {
          setErrorMessage(error.message || 'Login gagal. Periksa email, password, dan konfigurasi Firebase.');
        } finally {
          setIsLoading(false);
        }
      })();
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = authenticate(loginEmail, loginPassword);
      setIsLoading(false);
      
      if (res.success) {
        onLoginSuccess(res.user, rememberMe);
      } else {
        setErrorMessage(res.message);
      }
    }, 350);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setErrorMessage('Semua field wajib diisi.');
      return;
    }

    if (regPassword.length < 6) {
      setErrorMessage('Password minimal terdiri dari 6 karakter.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMessage('Konfirmasi password tidak cocok.');
      return;
    }

    if (firebaseMode) {
      setIsLoading(true);
      (async () => {
        try {
          const credential = await createUserWithEmailAndPassword(
            firebaseAuth,
            regEmail.trim(),
            regPassword
          );
          await updateProfile(credential.user, { displayName: regName.trim() });
          const profile = await getAppProfile(credential.user, {
            name: regName.trim(),
            companyName: regCompany.trim() || 'PT Agromakmur Sentosa',
            requestedRole: regRole
          });
          onLoginSuccess(profile, rememberMe);
        } catch (error) {
          setErrorMessage(error.message || 'Pendaftaran gagal. Periksa konfigurasi Firebase.');
        } finally {
          setIsLoading(false);
        }
      })();
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = registerNewUser({
        name: regName,
        email: regEmail,
        password: regPassword,
        role: regRole,
        company_name: regCompany || (regRole === 'customer' ? 'PT Agromakmur Sentosa' : 'CargoTrace Global')
      });
      setIsLoading(false);

      if (res.success) {
        onLoginSuccess(res.user, rememberMe);
      } else {
        setErrorMessage(res.message);
      }
    }, 400);
  };

  const handleForgotPassword = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    if (!firebaseMode) {
      setForgotPasswordOpen(true);
      return;
    }
    if (!loginEmail.trim()) {
      setErrorMessage('Masukkan email akun terlebih dahulu untuk menerima tautan reset.');
      return;
    }

    setIsLoading(true);
    try {
      await sendPasswordResetEmail(firebaseAuth, loginEmail.trim(), {
        url: `${window.location.origin}${window.location.pathname}`
      });
      setSuccessMessage('Jika email terdaftar, tautan reset password akan dikirim. Periksa inbox dan folder spam.');
    } catch (error) {
      setErrorMessage(error.message || 'Tautan reset password gagal dikirim.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans selection:bg-cyan-600 selection:text-white ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      
      {/* Floating Theme Toggle (Light / Dark) */}
      {onToggleTheme && (
        <button
          type="button"
          onClick={onToggleTheme}
          className="absolute top-5 right-5 z-30 px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer shadow-md bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
          title={theme === 'light' ? 'Beralih ke Mode Gelap' : 'Beralih ke Mode Putih'}
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-3.5 h-3.5 text-indigo-500" />
              <span>Mode Gelap</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>Mode Putih</span>
            </>
          )}
        </button>
      )}

      {/* Background Maritime Aura Gradients */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-900/40 radial-gradient pointer-events-none" />

      {/* Corridor Header Pill */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-[11px] font-mono text-cyan-400 mb-4 shadow-lg shadow-cyan-950/40">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>CARGOTRACE MARITIME PORTAL • UAS WEB 2</span>
        </div>
        
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-cyan-500/25 border border-cyan-400/30">
            <Ship className="w-6 h-6 animate-pulse" />
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              CargoTrace
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-1.5 py-0.5 rounded font-mono font-bold">
                AUTH v2.0
              </span>
            </h1>
            <p className="text-xs text-slate-400">Global Shipment Visibility & Tracking Platform</p>
          </div>
        </div>
      </div>

      {/* Main Card Container */}
      <div className="sm:mx-auto sm:w-full sm:max-w-lg relative z-10 px-4">
        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 space-y-6">
          
          {firebaseMode && (
            <div className="rounded-xl border border-cyan-800 bg-cyan-950/40 p-3 text-xs text-cyan-100">
              Akun demo lokal tidak digunakan saat mode database aktif. Daftar akun atau masuk dengan akun Firebase.
            </div>
          )}

          {/* Quick Demo Credentials Bar */}
          {!firebaseMode && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Pilihan Akun Demo (1-Klik Login Langsung)
              </span>
              <span className="text-[10px] text-slate-500 font-mono">UAS Review Ready</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {DEFAULT_USERS.map((u) => {
                const isSelected = loginEmail === u.email;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleSelectDemoUser(u, true)}
                    className={`p-2.5 rounded-xl border text-left transition relative flex flex-col justify-between group cursor-pointer ${
                      u.role === 'admin'
                        ? 'border-purple-800/60 bg-purple-950/30 hover:bg-purple-900/50 hover:border-purple-600'
                        : u.role === 'operator'
                        ? 'border-blue-800/60 bg-blue-950/30 hover:bg-blue-900/50 hover:border-blue-600'
                        : 'border-emerald-800/60 bg-emerald-950/30 hover:bg-emerald-900/50 hover:border-emerald-600'
                    } ${isSelected ? 'ring-2 ring-cyan-500 ring-offset-2 ring-offset-slate-950' : ''}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.2 rounded font-mono ${
                          u.role === 'admin' ? 'bg-purple-900/80 text-purple-200' :
                          u.role === 'operator' ? 'bg-blue-900/80 text-blue-200' :
                          'bg-emerald-900/80 text-emerald-200'
                        }`}>
                          {u.role}
                        </span>
                        <span className="text-[9px] text-slate-400 group-hover:text-cyan-400 font-mono">⚡ Masuk</span>
                      </div>
                      <p className="text-xs font-bold text-white truncate">{u.name.split(' ')[0]}</p>
                      <p className="text-[10px] text-slate-400 truncate">{u.email}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          )}

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-800"></div>
            <span className="flex-shrink mx-3 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
              atau login manual
            </span>
            <div className="flex-grow border-t border-slate-800"></div>
          </div>

          {/* Form Tabs: Login vs Register */}
          <div className="flex bg-slate-950/70 p-1 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => { setTab('login'); setErrorMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
                tab === 'login'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Masuk (Sign In)</span>
            </button>
            <button
              type="button"
              onClick={() => { setTab('register'); setErrorMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
                tab === 'register'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Daftar Akun Baru (Register)</span>
            </button>
          </div>

          {/* Error Message Alert */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-950/70 border border-red-800/80 text-red-200 text-xs flex items-center gap-2 animate-in fade-in duration-200">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
          {successMessage && (
            <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-800/80 text-emerald-200 text-xs flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* TAB 1: LOGIN FORM */}
          {tab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Email Address / Identitas Akun
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="nama@cargotrace.com"
                    className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-300">
                    Kata Sandi (Password)
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[11px] text-cyan-400 hover:text-cyan-300 hover:underline"
                  >
                    Lupa password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Masukkan password Anda"
                    className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                    title={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me & Security info */}
              <div className="flex items-center justify-between text-xs pt-1">
                {firebaseMode ? (
                  <span className="text-slate-300">Sesi dikelola oleh Firebase Auth</span>
                ) : (
                  <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-slate-950 border-slate-700 text-cyan-600 focus:ring-cyan-500"
                    />
                    <span>Simpan Sesi (Keep Session Active)</span>
                  </label>
                )}
                <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                {firebaseMode ? 'Firebase Auth' : 'Demo Mode'}
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Memverifikasi Kredensial...</span>
                  </div>
                ) : (
                  <>
                    <span>Masuk ke Dashboard CargoTrace</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          )}

          {/* TAB 2: REGISTER FORM */}
          {tab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              
              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">
                  Email Perusahaan / Pribadi
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="budi@agromakmur.co.id"
                    className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>

              {/* Company & Role Selector */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">
                    Entitas Perusahaan
                  </label>
                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={regCompany}
                      onChange={(e) => setRegCompany(e.target.value)}
                      placeholder="PT Agromakmur Sentosa"
                      className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">
                    {firebaseMode ? 'Peran Akun' : 'Peran Pengguna (Role)'}
                  </label>
                  {firebaseMode ? (
                    <>
                      <select
                        value={regRole}
                        onChange={(e) => setRegRole(e.target.value)}
                        className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      >
                        <option value="customer">Customer / Consignee</option>
                        <option value="operator">Logistics Operator (perlu persetujuan)</option>
                        <option value="admin">Administrator (perlu persetujuan)</option>
                      </select>
                      <p className="text-[10px] leading-relaxed text-amber-300">
                        Akun tetap berperan Customer sampai administrator menyetujui peran staf.
                      </p>
                    </>
                  ) : (
                    <select
                      value={regRole}
                      onChange={(e) => setRegRole(e.target.value)}
                      className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="customer">Customer / Consignee</option>
                      <option value="operator">Logistics Operator</option>
                      <option value="admin">Administrator</option>
                    </select>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">
                  Password (Minimal 6 karakter)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Buat password aman"
                    className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-10 pr-10 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    required
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Ulangi password"
                    className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>

              {/* Submit Register Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition disabled:opacity-50 mt-2 cursor-pointer"
              >
                {isLoading ? (
                  <span>Mendaftarkan Pengguna...</span>
                ) : (
                  <>
                    <UserCheck className="w-4 h-4" />
                    <span>Daftarkan Akun & Masuk</span>
                  </>
                )}
              </button>

            </form>
          )}

          {/* Footer Security Badges */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              {firebaseMode ? 'Password dikelola Firebase Auth' : 'Demo Authentication'}
            </span>
            <span className="font-mono text-slate-400">
              Slide 11-13 Spec Compliant
            </span>
          </div>

        </div>
      </div>

      {/* Forgot Password Modal Dialog */}
      {forgotPasswordOpen && !firebaseMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-sm w-full p-6 text-slate-100 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Reset Kata Sandi Akun</h4>
                <p className="text-[11px] text-slate-400">Prosedur Pemulihan Keamanan</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>Untuk kebutuhan presentasi & demo UAS, Anda dapat langsung menggunakan kredensial default yang telah terdaftar:</p>
              <ul className="list-disc pl-4 space-y-1 font-mono text-[11px] text-cyan-300">
                <li>Admin: <strong>admin@cargotrace.com</strong> (admin123)</li>
                <li>Operator: <strong>operator@cargotrace.com</strong> (operator123)</li>
                <li>Customer: <strong>customer@agromakmur.com</strong> (customer123)</li>
              </ul>
              <p className="text-[11px] text-slate-400">
                Atau klik salah satu tombol akun demo cepat di bagian atas form login.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setForgotPasswordOpen(false)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 rounded-xl text-xs transition cursor-pointer"
            >
              Tutup & Kembali ke Login
            </button>
          </div>
        </div>
      )}

      {/* Corridor Disclaimer Footnote */}
      <div className="text-center mt-6 text-xs text-slate-400">
        <p>CargoTrace Maritime Visibility Network • Group C Corridor (Southeast Asia ➔ Australia)</p>
      </div>

    </div>
  );
}
