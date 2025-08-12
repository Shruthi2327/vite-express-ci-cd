import { useEffect, useState } from "react";
import { getItems, createItem, updateItem, deleteItem } from "./api";
import "./App.css";

export default function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Fetch items on load
  useEffect(() => {
    loadItems();
  }, []);

  async function loadItems() {
    try {
      const data = await getItems();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleAdd() {
    if (!newItem.trim()) return;
    await createItem({ name: newItem });
    setNewItem("");
    loadItems();
  }

  async function handleUpdate(id) {
    if (!editText.trim()) return;
    await updateItem(id, { name: editText });
    setEditId(null);
    setEditText("");
    loadItems();
  }

  async function handleDelete(id) {
    await deleteItem(id);
    loadItems();
  }

  return (
    <div className="container">
      <h1>Items List hea re bhaiii</h1>

      {/* Add Item */}
      <div className="add-section">
        <input
          type="text"
          placeholder="Enter item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      {/* Items List */}
      <ul>
        {items.map((item) => (
          <li key={item._id}>
            {editId === item._id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleUpdate(item._id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {item.name}
                <button
                  onClick={() => {
                    setEditId(item._id);
                    setEditText(item.name);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(item._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
