import React from "react";
import { useNavigate } from "react-router-dom";
import { resendCode, verifyAccount } from "../services/authService";
import abstract from "../assets/images/abstract_bg.png";
import frame1 from "../assets/images/frame1.png";
import logo from "../assets/logo/Axi_logo.png";
import Button from "../components/ui/Button";
import AuthLayout from "../components/AuthLayout";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

export default function CheckAccount() {
  const navigate = useNavigate();
  const [otp_code, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [email, setEmail] = useState("");

  // 🧩 Récupérer l'email du user depuis plusieurs sources
  useEffect(() => {
    // Essayer depuis pending_email (2FA) puis email normal
    const userEmail = localStorage.getItem("pending_email") || localStorage.getItem("email");
    
    if (userEmail) {
      setEmail(userEmail);
    } else {
      // Si aucun email trouvé, rediriger vers login
      toast.error("Session expirée. Veuillez vous reconnecter.");
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Vérification du code
  const handleVerify = async (e) => {
    e.preventDefault();
    
    // Validation du code
    if (!otp_code || otp_code.length < 4) {
      toast.error("Veuillez entrer un code valide (minimum 4 chiffres)");
      return;
    }

    // Vérifier que l'email existe
    if (!email) {
      toast.error("Email manquant. Reconnectez-vous.");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      const response = await verifyAccount(email, otp_code);
      toast.success("Compte vérifié avec succès 🎉");
      
      // Sauvegarder le code
      localStorage.setItem('otp_code', otp_code);
      
      // Sauvegarder le token si l'API le retourne
      const token = response?.data?.access_token;
      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("email", email);
      }
      
      // Nettoyer pending_email
      localStorage.removeItem("pending_email");

      // ✅ Toujours rediriger vers new-password (première connexion)
      navigate("/new-password");
      
    } catch (err) {
      console.error("Erreur vérification:", err);
      
      // Messages d'erreur personnalisés selon le code
      if (err.message?.includes('400')) {
        toast.error("Code invalide ❌");
      } else if (err.message?.includes('404')) {
        toast.error("Code expiré. Demandez-en un nouveau ❌");
      } else {
        toast.error("Erreur lors de la vérification ❌");
      }
    } finally {
      setLoading(false);
    }
  };

  // 🔁 Renvoyer le code
  const handleResendCode = async () => {
    if (!email) {
      toast.error("Email manquant");
      return;
    }

    setResending(true);
    try {
      await resendCode(email);
      toast.success("Code renvoyé avec succès 📩");
      setOtp(""); // Réinitialiser le champ
    } catch (err) {
      console.error("Erreur renvoi code:", err);
      toast.error("Erreur lors de l'envoi du code ❌");
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      leftImage={frame1}
      backgroundImage={abstract}
      logo={logo}
      title="Protégez votre compte"
    >
      <p className="text-center text-black text-xs mb-6">
        Vous êtes connecté(e) en tant que <strong>{email}</strong>. <br />
        Un code de vérification vous a été envoyé à votre adresse email.
      </p>

      <form onSubmit={handleVerify}>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Code de vérification"
            value={otp_code}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} // Seulement des chiffres
            maxLength={6} // Maximum 6 caractères
            className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>

        <div className="mb-4">
          <button
            type="button"
            onClick={handleResendCode}
            disabled={resending}
            className="hover:underline text-blue-500 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {resending ? "Envoi en cours..." : "Renvoyer le code"}
          </button>
        </div>

        {/* Bouton de validation */}
        <Button 
          title={loading ? "Vérification..." : "Vérifier le code"} 
          disabled={loading || !otp_code || otp_code.length < 4}
        />
      </form>
    </AuthLayout>
  );
}