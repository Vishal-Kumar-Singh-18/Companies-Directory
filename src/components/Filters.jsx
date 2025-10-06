const Filters = ({
  search,
  setSearch,
  locationFilter,
  setLocationFilter,
  industryFilter,
  setIndustryFilter,
  sortBy,
  setSortBy,
  companies
}) => {
  const locations = [...new Set(companies.map(c => c.location))];
  const industries = [...new Set(companies.map(c => c.industry))];

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border px-4 py-2 rounded-md flex-1"
      />

      <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)} className="border px-4 py-2 rounded-md">
        <option value="">All Locations</option>
        {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
      </select>

      <select value={industryFilter} onChange={e => setIndustryFilter(e.target.value)} className="border px-4 py-2 rounded-md">
        <option value="">All Industries</option>
        {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
      </select>

      <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border px-4 py-2 rounded-md">
        <option value="name">Sort by Name</option>
        <option value="employees">Sort by Employees</option>
      </select>
    </div>
  );
};

export default Filters;
