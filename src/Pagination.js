import { useEffect, useState } from "react";

const API_URL =
  "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json";

export default function Pagination() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error("failed to fetch data", error));
  }, []);

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;

  const currentEmployees = employees.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(employees.length / rowsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Employee Data Table</h1>

      <table border="1" cellPadding={10} cellSpacing={0} width="100%">
        <thead style={{ backgroundColor: "#009879", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {currentEmployees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <button
          style={{
            backgroundColor: "#009879",
            color: "white",
            border:"none",
            padding:"8px 15px",
            cursor:"pointer"
          }}
          onClick={prevPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <button style={{
            backgroundColor: "#009879",
            color: "white",
            border:"none",
            padding:"8px 15px",
            cursor:"pointer"
          }}>{currentPage}</button>
        <button
          style={{ backgroundColor: "#009879",
            color:"white",
            border:"none",
            padding:"8px 15px",
            cursor:"pointer"
           }}
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
