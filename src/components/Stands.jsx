import DataTable from "../components/DataTable";
import { Eye, Edit, Trash2, Plus} from "lucide-react";
import { StatusBadge } from "../components/ui/Button";
import { useNavigate } from "react-router-dom";



export default function Stands() {
  const navigate = useNavigate();
  const columns = [
    {
      header: "Stands",
      accessor: "name",
      render: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.name}</div>
          <div className="text-sm text-gray-500">{row.email}</div>
        </div>
      ),
    },
    {
      header: "Statuts",
      accessor: "status",
      render: (row) => (
        <StatusBadge status={row.status} colorClass={row.statusColor} />
      ),
    },
    {
      header: "Emplacement",
      accessor: "location",
      render: (row) => (
        <span className="text-sm text-gray-700">{row.location}</span>
      ),
    },
     {
      header: "Revenue",
      accessor: "revenue",
      render: (row) => (
        <span className="text-sm text-gray-500">{row.revenue}</span>
      ),
    },
    {
      header: "Date d'inscription",
      accessor: "date",
      render: (row) => (
        <span className="text-sm text-gray-500">{row.date}</span>
      ),
    },
  ];


  const data = [
    {
      name: "Café Chez bobo",
      email: "jean@declic.com",
      status: "Actif",
      location: "Cotonou",
      statusColor: "bg-green-100 text-green-700",
      revenue: "$2,450",
      date: "2024-01-16",
    },
    {
      name: "Mama Ngozi Kitche",
      email: "ngozi@kitchen.com",
      status: "Validé",
      statusColor: "bg-purple-100 text-purple-700",
      location: "Cotonou",
        revenue: "$1,230",
      date: "2024-01-30",
    },
    {
      name: "Sandra Aflan",
      email: "sandra@declic.com",
      status: "En attente de validation",
      statusColor: "bg-blue-100 text-blue-700",
      location: "Cotonou",
      revenue: "$1,500",
      date: "2024-01-20",
    },
    {
      name: "Aris Jaden",
      email: "aris@declic.com",
      status: "Suspendu",
      statusColor: "bg-red-100 text-red-700",
      revenue: "$2,450",
      date: "2024-01-19",
    },
  ];

  const actions = [
     {
      icon: Edit,
      label: "Validé",
      variant: "view",
      onClick: () => navigate("/stands-valid"),
      customColor: "text-white"
    },
    {
      icon: Eye,
      label: "Activité",
      variant: "edit",
      onClick: () => navigate("/stands-details"),
    },
    {
      icon: Trash2,
      label: "",
      variant: "delete",
      onClick: (row) => console.log("Supprimer", row),
    },
  ];

  return (
    <div>
      <div className="flex justify-end mb-6">
      </div>
      <DataTable
        title="Stands récents"
        columns={columns}
        data={data}
        actions={actions}
        onFilter={() => console.log("Filtrer")}
      />
    </div>
  );
}
