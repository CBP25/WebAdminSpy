import React, { useEffect, useState } from "react";
import { getPermissions, deletePermission } from "./api";
import { auth, loginWithGoogle, logout } from "./firebase"; // ✅ only from firebase.js
import { onAuthStateChanged } from "firebase/auth";
import PermissionCard from "./Permissioncard";
import "./App.scss";

function App() {
  const [permissions, setPermissions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (err) {
      alert(err.message);
    }
  };


  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchData = async () => {
    try {
      const { data } = await getPermissions();
      setPermissions(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePermission(id);
      setPermissions((prev) => prev.filter((p) => p._id !== id));
      alert("Permission deleted successfully");
      if (selected && selected._id === id) {
        setSelected(null);
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete permission");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // pagination logic
  const totalPages = Math.ceil(permissions.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentPermissions = permissions.slice(indexOfFirst, indexOfLast);

  if (!user) {
    return (
      <div className="login">
        <h1> Spy Dashboard</h1>
        <button onClick={handleLogin}>Login with Google</button>
      </div>
    );
  }

  return (
    <div className="app">
       <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-greeting">
          Hi! {user.displayName?.split(" ")[0] || "User"}
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </header>

      {/* If no row selected → show table */}
      {!selected ? (
        permissions.length === 0 ? (
          <p>No data found.</p>
        ) : (
          <div>
            <table className="permissions-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Latitude</th>
                  <th>Longitude</th>
                  <th>SMS Count</th>
                  <th>Call Logs</th>
                  <th>Gallery Images</th>
                </tr>
              </thead>
              <tbody>
                {currentPermissions.map((perm) => (
                  <tr
                    key={perm._id}
                    onClick={() => setSelected(perm)}
                    className="clickable-row"
                  >
                    <td>{new Date(perm.date).toLocaleString()}</td>
                    <td>{perm.location?.lat}</td>
                    <td>{perm.location?.lon}</td>
                    <td>{perm.smsList?.length || 0}</td>
                    <td>{perm.callLogs?.length || 0}</td>
                    <td>{perm.galleryImages?.length || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* pagination controls */}
            <div className="pagination">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
              >
                ⬅ Prev
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next ➡
              </button>
            </div>
          </div>
        )
      ) : (
        // If row clicked → show PermissionCard
        <div>
          <button className="back-btn" onClick={() => setSelected(null)}>
            ⬅ Back to List
          </button>
          <PermissionCard permission={selected} onDelete={handleDelete} />
        </div>
      )}
    </div>
  );
}

export default App;
