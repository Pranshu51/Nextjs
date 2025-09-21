import axios from "axios";


async function getBlogs() {
  const response = await axios.get("https://jsonplaceholder.typicode.com/todos/")
  return response.data;
}


export default async function Blogs() {
  const blog = await getBlogs();
  return <div>
      <h1>Learn recoil / redux from the best platform</h1>
      {blog.map((blog: ITodo )=> <Todo title={blog.title} completed={blog.completed} key={blog.id}/>)}
    </div>
  
}

interface ITodo {
  title: string;  
  completed: boolean;
}

function Todo ({title, completed}: ITodo){
  return <div>
    <h2>{title}</h2>
    <p>{completed ? "Completed" : "Not Completed"}</p>
  </div>
}