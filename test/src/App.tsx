import { useEffect, useState } from "react";


const useTasks = ({ search }: { search: string }) => {
  const [tasks, setTasks] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      console.log("Fetching tasks");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
      );
      const todos = await response.json();

      setTasks(todos.map((todo: any) => todo.title));
    };

    fetchData();
  }, []);

  const data = tasks.filter((title) => title.includes(search));
  // console.log("Filtered tasks", { data });
  return { data };
};

export function App() {
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setQuery(draft), 800);
    return () => clearTimeout(id);
  }, [draft]);

  const { data } = useTasks({ search: query });


  return (
    <div className="container py-4">
    
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Filter tasks…"
        />

        <ul className="list-group mt-3">
          {data.map((title, index) => (
            <li className="list-group-item" key={index}>
              {title}
            </li>
          ))}
        </ul>
      
    </div>
  );
}
  


export default App;
