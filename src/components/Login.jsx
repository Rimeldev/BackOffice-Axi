import React from "react";
import abstract from "../assets/images/abstract_bg.png";
import frame1 from "../assets/images/frame1.png";
import logo from "../assets/logo/Axi_logo.png";
import ios from "../assets/logo/ios.png";
import google from "../assets/logo/google.png";
import { Eye, EyeOff } from "lucide-react";
import Button from "../components/ui/Button";
import AuthLayout from "../components/AuthLayout";
import { login, getProfile } from '../services/authService';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = React.useState(false);
   const [credential, setCredential] = React.useState('');
   const [password, setPassword] = React.useState('');
   const [loading, setLoading] = React.useState(false);
   const navigate = useNavigate();

   const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log('Tentative de connexion...');
    
    try {
      // 1️⃣ Connexion
      const data = await login(credential, password);
      console.log('Résultat de login:', data);

      // 2️⃣ Vérifier si c'est une 2FA ou connexion directe
      const token = data?.data?.access_token;

      if (token) {
        // ✅ CAS 1: Token reçu directement (pas de 2FA)
        localStorage.setItem("token", token);
        localStorage.setItem("email", credential);

        // Récupération du profil
        const profile = await getProfile();
        const user = profile.data;

        // Redirection conditionnelle
        if (!user.is_verified) {
          navigate("/check-account");
        } else if (!user.is_password_set || user.temporal_password_in_use) {
          navigate("/new-password");
        } else {
          navigate("/dashboard");
          toast.success("Connexion réussie ✅");
        }

      } else {
        // ✅ CAS 2: 2FA requis (code par email)
        console.log('2FA requis - Redirection vers vérification');
        
        // Sauvegarder l'email pour la page de vérification
        localStorage.setItem("pending_email", credential);
        
        // Rediriger vers la page de vérification du code
        navigate("/check-account", { 
          state: { 
            email: credential,
            message: data.message 
          } 
        });
        
        toast.success("Un code de vérification a été envoyé par email");
      }

    } catch (err) {
      console.error('Erreur de connexion:', err);
      
      // Messages d'erreur personnalisés
      if (err.message?.includes('401')) {
        toast.error('Email ou mot de passe incorrect');
      } else if (err.message?.includes('network')) {
        toast.error('Erreur de connexion au serveur');
      } else {
        toast.error('Une erreur est survenue. Réessayez.');
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <AuthLayout
      leftImage={frame1}
      backgroundImage={abstract}
      logo={logo}
      title="Connectez-vous à Axi"
    >
      {/* Formulaire */}
      <form onSubmit={handleLogin}>
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            value={credential}
            onChange={(e) => setCredential(e.target.value)}
            required
            className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
        <div className="mb-4 relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Mot de passe"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
          {/* Icône œil */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-black"
          >
            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>

        <div className="mb-6 flex items-center justify-between text-xs">
          <div className="flex gap-2 items-center">
            <input
              type="checkbox"
              defaultChecked
              className="toggle toggle-xs"
            />

            <label className="text-black">Se souvenir de moi</label>
          </div>
          <div>
            <button onClick={() => navigate("/forget-password")} className="hover:underline text-blue-500">
              Mot de passe oublié
            </button>
          </div>
        </div>
        {/* Bouton */}
        <Button title={ loading ? "Connexion..." : "Se connecter"} disabled={loading}/>

        {/* Séparateur "ou" */}
        <div className="flex gap-3 items-center justify-center mt-5">
          <div className="w-20 h-px bg-black" />
          <p className="text-black text-sm">ou</p>
          <div className="w-20 h-px bg-black" />
        </div>

        {/* Boutons sociaux en bas */}
        <div className="flex justify-center gap-4 mt-2">
          <button
            type="button"
            className="p-2"
            aria-label="Connexion avec Google"
          >
            <img src={google} alt="Google" className="w-8 h-8" />
          </button>
          <button
            type="button"
            className="p-2"
            aria-label="Connexion avec Apple"
          >
            <img src={ios} alt="Apple" className="w-8 h-8" />
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
