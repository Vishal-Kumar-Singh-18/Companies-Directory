const CompanyCard = ({ company }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{company.name}</h2>
      <p className="text-sm text-gray-600">📍 {company.location}</p>
      <p className="text-sm text-gray-600">🏭 {company.industry}</p>
      <p className="text-sm text-gray-600">👥 {company.employees} employees</p>
    </div>
  );
};

export default CompanyCard;
