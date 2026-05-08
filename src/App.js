import './App.css';
import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");

  // 🔥 FORM STATE
  const [showForm, setShowForm] = useState(false);
  const [editingResource, setEditingResource] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    url: "",
    audience: "",
    createAt: "",
    category: { id: 1 }
  });

  // Fetch
  const fetchResources = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/v1/resources");
      const data = await res.json();
      setResources(data);
    } catch {
      toast.error("Failed to load resources");
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // 🔥 DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this resource?")) return;

    try {
      const res = await fetch(`http://localhost:8080/api/v1/resources/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error();

      setResources(prev => prev.filter(r => r.id !== id));
      toast.success("Deleted!");
    } catch {
      toast.error("Delete failed");
    }
  };

  // 🔥 OPEN CREATE
  const openCreate = () => {
    setEditingResource(null);
    setFormData({
      title: "",
      description: "",
      url: "",
      audience: "",
      createAt: new Date().toISOString().split("T")[0],
      category: { id: 1 }
    });
    setShowForm(true);
  };

  // 🔥 OPEN EDIT
  const openEdit = (resource) => {
    setEditingResource(resource);
    setFormData(resource);
    setShowForm(true);
  };

  // 🔥 HANDLE FORM CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "categoryId") {
      setFormData({
        ...formData,
        category: { id: Number(value) }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  // 🔥 SUBMIT (CREATE OR UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      if (editingResource) {
        // UPDATE
        res = await fetch(`http://localhost:8080/api/v1/resources/${editingResource.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
      } else {
        // CREATE
        res = await fetch(`http://localhost:8080/api/v1/resources`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
      }

      if (!res.ok) throw new Error();

      toast.success(editingResource ? "Updated!" : "Created!");
      setShowForm(false);
      fetchResources();

    } catch {
      toast.error("Save failed");
    }
  };

  // Filter + group
  const filteredResources = resources.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  const groupedResources = filteredResources.reduce((acc, r) => {
    const cat = r.category?.name || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(r);
    return acc;
  }, {});

  return (
    <div className="app-container">
      <h1 className="app-title">North Scott Resources</h1>

      {/* ➕ CREATE BUTTON */}
      <button className="create-btn" onClick={openCreate}>
        + Add Resource
      </button>

      <input
        className="search-bar"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {Object.keys(groupedResources).map(category => (
        <div key={category} className="category-section">
          <h2 className="category-title">{category}</h2>

          <div className="resources-grid">
            {groupedResources[category].map(r => (
              <div key={r.id} className="resource-card">

                {/* DELETE */}
                <button className="delete-btn" onClick={() => handleDelete(r.id)}>✕</button>

                {/* EDIT */}
                <button className="edit-btn" onClick={() => openEdit(r)}>✎</button>

                <div>
                  <div className="resource-title">{r.title}</div>
                  <div className="resource-description">{r.description}</div>
                  <div className="resource-meta">{r.audience}</div>
                </div>

                {r.url && r.url.trim() !== "" ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="resource-link"
                  >
                    Open Resource
                  </a>
                ) : (
                  <div className="no-link">No link available</div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* 🧾 FORM MODAL */}
      {showForm && (
        <div className="modal">
          <form className="modal-content" onSubmit={handleSubmit}>
            <h2>{editingResource ? "Edit Resource" : "Create Resource"}</h2>

            <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
            <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
            <input name="url" placeholder="URL" value={formData.url} onChange={handleChange} />
            <input name="audience" placeholder="Audience" value={formData.audience} onChange={handleChange} />

            <input type="number" name="categoryId" placeholder="Category ID" onChange={handleChange} />

            <div className="modal-actions">
              <button type="submit">Save</button>
              <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>

      )}

      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  );
}

export default App;