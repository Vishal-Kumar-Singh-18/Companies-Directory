import { useState, useEffect } from "react";
import CompanyCard from "./CompanyCard";
import Filters from "./Filters";
import Pagination from "./Pagination";
import MOCK_COMPANIES from "../data/mockCompanies";

const CompaniesDirectory = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const pageSize = 9;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/companies");
        if (!res.ok) throw new Error("API failed");
        const data = await res.json();
        setCompanies(data);
      } catch {
        setCompanies(MOCK_COMPANIES); // fallback to mock data
      }
    };
    fetchData();
  }, []);

  const filtered = companies
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    .filter(c => (locationFilter ? c.location === locationFilter : true))
    .filter(c => (industryFilter ? c.industry === industryFilter : true))
    .sort((a, b) =>
      sortBy === "name"
        ? a.name.localeCompare(b.name)
        : a.employees - b.employees
    );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
  <div className="min-h-screen flex flex-col p-4 max-w-6xl mx-auto">
    <h1 className="text-2xl font-bold mb-4">Companies Directory</h1>

    <Filters
      search={search}
      setSearch={setSearch}
      locationFilter={locationFilter}
      setLocationFilter={setLocationFilter}
      industryFilter={industryFilter}
      setIndustryFilter={setIndustryFilter}
      sortBy={sortBy}
      setSortBy={setSortBy}
      companies={companies}
    />

    <div className="flex-1">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map(c => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </div>
    </div>

    <div className="mt-1">
      <Pagination currentPage={page} totalPages={totalPages} setPage={setPage} />
    </div>
  </div>
);

};

export default CompaniesDirectory;
