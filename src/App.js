import { useReducer } from "react";

const initialStudents = [
  { id: 1, name: "Alice", status: "absent" },
  { id: 2, name: "Bob", status: "absent" },
  { id: 3, name: "Charlie", status: "absent" }
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "present" } : s
      );

    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "absent" } : s
      );

    case "RESET":
      return state.map((s) => ({ ...s, status: "absent" }));

    default:
      return state;
  }
}

export default function AttendanceTracker() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Attendance Tracker</h2>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset Attendance
      </button>

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.status}</td>
              <td>
                <button
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", id: student.id })
                  }
                >
                  Present
                </button>

                <button
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", id: student.id })
                  }
                  style={{ marginLeft: "10px" }}
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
