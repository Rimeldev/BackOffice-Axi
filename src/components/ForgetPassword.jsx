import React from "react";
import abstract from "../assets/images/abstract_bg.png";
import frame1 from "../assets/images/frame1.png";
import logo from "../assets/logo/Axi_logo.png";
import Button from "../components/ui/Button";
import AuthLayout from "../components/AuthLayout";
import { requestPasswordReset } from "../services/authService";
import toast from "react-hot-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";




export default function CheckAccount() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      await requestPasswordReset(email);
      toast.success("Un code de réinitialisation a été envoyé à votre email");
      localStorage.setItem("email", email);
      navigate("/check-account");
    } catch (error) {
      toast.error("Erreur lors de la demande de réinitialisation du mot de passe");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout
      leftImage={frame1}
      backgroundImage={abstract}
      logo={logo}
      title="Mot de passe oublié"
    >
      <p className="text-center text-black text-xs mb-6">
      Entrez votre mail, un code d’identification unique sera envoyé.
      </p>
      {/* Formulaire */}
      <form onSubmit={handleSubmit}>
        <div className="mb-8">
          <input
            type="text"
            placeholder="Email"
            className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Bouton */}
        <Button title={loading ? "Envoi en cours..." : "Envoyer"} disabled={loading} />
      </form>
    </AuthLayout>
  );
}
