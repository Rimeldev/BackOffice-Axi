// Bouton principal
export default function Button({ title, disabled }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="w-full items-center rounded-lg border border-[#AAAAAA] bg-[#E8B51E] py-2 font-bold text-black hover:bg-[#E8B51E]/90 transition-colors"
    >
      <span>{title}</span>
    </button>
  );
}

// Bouton d'action (ex : voir, modifier, supprimer)
export const ActionButton = ({ icon: Icon, label, variant = 'default', onClick , customColor }) => {
  const variants = {
    view: 'bg-[#059669] hover:bg-[#047857]',
    edit: 'bg-[#E8B51E] hover:bg-[#E8B51E]/90',
    delete: 'bg-[#DC2626] hover:bg-[#DC2626]/90',
    default: 'bg-[gray-500] hover:bg-gray-600',
  };

  // Si pas de label, bouton icon seulement (centré)
  if (!label) {
    return (
      <button
        onClick={onClick}
       className={`flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm font-medium ${customColor ? customColor : 'text-white'} ${variants[variant]} transition-colors shadow-xl`}
    >
        <Icon size={16} />
      </button>
    );
  }

  // Avec label
  return (
    <button
      onClick={onClick}
     className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-medium ${customColor ? customColor : 'text-black'} ${variants[variant]} transition-colors shadow-xl`}
    >
      <Icon size={16} />
      {label}
    </button>
  );
};

// Badge de statut (ex : "Actif", "En attente", etc.)
export const StatusBadge = ({ status, colorClass }) => {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium ${colorClass}`}
    >
      {status}
    </span>
  );
};
