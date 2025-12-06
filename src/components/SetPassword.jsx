import React from 'react'
import abstract from "../assets/images/abstract_bg.png";
import frame1 from "../assets/images/frame1.png"; 
import logo from "../assets/logo/Axi_logo.png"; 
import Button from "../components/ui/Button";
import AuthLayout from '../components/AuthLayout';
import { resetPassword } from "../services/authService";
import { Eye, EyeOff } from 'lucide-react';
import toast from "react-hot-toast";
import { useState } from 'react';

export default function CheckAccount() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

     const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    const email = localStorage.getItem("email");
    const otp_code = localStorage.getItem("otp_code");

    try {
      const res = await resetPassword.resetPassword({
        email,
        otp_code,
        new_password: newPassword,
        confirm_new_password: confirmPassword,
      });

      if (res.success) {
        toast.success("Mot de passe défini avec succès !");
        // tu peux rediriger vers /login
      }
    } catch (error) {
      toast.error("Échec de la mise à jour du mot de passe");
    }
  };

  return (
  <AuthLayout
       leftImage={frame1}
       backgroundImage={abstract}
       logo={logo}
       title="Définissez votre mot de passe"
     >
       <p className="text-center text-black text-xs mb-6">
         Pour des raisons de sécurité, vous devez définir un nouveau mot de passe avant de continuer.
       </p>

           {/* Formulaire */}
           <form onSubmit={handleSubmit}>
        {/* Mot de passe */}
            <div className="mb-4 relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Nouveau mot de passe"
                className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                 value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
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


        {/* Confirmer Mot de passe */}
             <div className="mb-8 relative">
              <input
                type={showPasswordConfirm ? "text" : "password"}
                placeholder="Confirmer le nouveau mot de passe"
                className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {/* Icône œil */}
      <button
        type="button"
        onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
        className="absolute inset-y-0 right-3 flex items-center text-black"
      >
      {showPasswordConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
            </div>
            
{/* Bouton */}
        <Button title="Définir" />
</form>
   
    </AuthLayout>
  )
}
