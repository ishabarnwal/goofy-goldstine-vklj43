import { useState, useEffect } from "react";
function ToDoList() {
  const [data, setData] = useState([]);
  const [selectedItem, setSelectedItem] = useState("");
  const url = "https://jsonplaceholder.typicode.com/posts";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url);
        const result = await res.json();
        setData(result.slice(0, 5));
      } catch (err) {
        console.log("Error is found", err);
      }
    };
    fetchData();
  }, []);

  const handleAdd = () => {
    const newItem = prompt("Enter new item");
    if (!newItem) return;
    setData([...data, newItem]);
    setSelectedItem("");
  };
  const handleUpdate = () => {
    if (!selectedItem) return;
    const updateList = prompt("Enter new item", selectedItem.title);
    setData(
      data.map((item) => (item.id === selectedItem.id ? updateList : item))
    );
    setSelectedItem("");
  };
  const handleDelete = () => {
    setData(data.filter((item) => item !== selectedItem));
    setSelectedItem("");
  };

  return (
    <div>
      <h2>To Do List</h2>
      <h2>Selected Item : {selectedItem ? selectedItem.title : "none"}</h2>
      <ul>
        {data.map((item) => {
          return (
            <li key={item.id} onClick={() => setSelectedItem(item)}>
              {item.title}
            </li>
          );
        })}
      </ul>
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
export default ToDoList;
