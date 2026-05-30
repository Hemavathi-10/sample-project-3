import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  const getStudents = async () => {
    const res = await axios.get(
      "http://localhost:5000/students"
    );

    setStudents(res.data);
  };

  const saveStudent = async () => {
    await axios.post(
      "http://localhost:5000/add",
      { name }
    );

    setName("");
    getStudents();
  };

  useEffect(() => {
    getStudents();
  }, []);

  return (
    <div>
      <h1>Student App</h1>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={saveStudent}>
        Save
      </button>

      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;