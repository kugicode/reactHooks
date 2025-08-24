function Todo({ task }) {
  {
    /* Destructuring */
  }

  function deleteHandler() {
    console.log("Delete", task[0]);
  }
  return (
    <div className="todo-item">
      <h2>{task}</h2>
      <button onClick={() => deleteHandler()}>delete</button>
    </div>
  );
}

export default Todo;
