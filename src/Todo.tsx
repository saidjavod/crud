import { useEffect, useState } from "react";
import { onValue, ref, remove, set, update } from "firebase/database";
import { realDB } from "./firebest";

interface User {
  name: string;
  age: string;
  id?: string;
}

function Todo() {
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<User>({ name: "", age: "" });
  const [current, setCurrent] = useState<null | string>(null);

  useEffect(() => {
    getDatabase();
  }, []);

  function getDatabase() {
    const realRef = ref(realDB, "todo");

    onValue(realRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const arr = Object.entries(data).map(([id, value]) => ({
          id,
          ...value!,
        }));
        setUsers(arr);
      } else {
        setUsers([]);
      }
    });
  }

  function submitUser() {
    if (current === null) {
      const newId = !users.length
        ? 0
        : Number(users[users.length - 1].id) + 1;
      const a = ref(realDB, `todo/${newId}`);
      set(a, user);
    } else {
      update(ref(realDB, "todo/" + current), user);
      setCurrent(null);
    }
    setUser({ name: "", age: "" }); 
  }

  function delItem(id: string) {
    remove(ref(realDB, "todo/" + id));
  }

  function editItem(itm: User  ) {
    setCurrent(itm.id!);
    setUser({ name: itm.name, age: itm.age });
  }

  return (
    <div className="p-4">
      <h1>Todo</h1>
      <input
        placeholder="title"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
        className="w-25 form-control mb-2"
        type="text"
      />
      <input
        placeholder="completed"
        value={user.age}
        onChange={(e) => setUser({ ...user, age: e.target.value })}
        className="w-25 form-control mb-2"
        type="text"
      />

      
      <button className="btn btn-dark mb-3" onClick={submitUser}>
        SAVE
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>TITLE</th>
            <th>COMPLETED</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {users.map((itm) => (
            <tr key={itm.id}>
              <td>{itm.name}</td>
              <td>{itm.age}</td>
              <td>
                <button
                  onClick={() => delItem(itm.id!)}
                  className="btn btn-danger me-2"
                >
                  DELETE
                </button>

                <button
                  onClick={() => editItem(itm)}
                  className="btn btn-warning"
                >
                  EDIT
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Todo;
