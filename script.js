

const tasList = document.getElementById("taskList")

function createTask(title) {

    const taskTemplate = `<li>
    <span>${title}</span>
    <div class="task-actions">
      <button>✅</button>
      <button>🗑</button>
    </div>
    </li>`

    return taskTemplate
}


const resp = fetch("https://jsonplaceholder.typicode.com/todos")
    .then((res) => res.json())
    .then((data) => {
     const todos = data;
    
     for (const todo of todos) {
        tasList.insertAdjacentHTML("beforeend",createTask(todo.title))
     }
    })

    console.log(resp);



  // const taskList = document.getElementById("taskList");

  // function createTask(title) {
  //   const taskTemplate = `
  //     <li>
  //       <span>${title}</span>
  //       <div class="task-actions">
  //         <button>✅</button>
  //         <button>🗑</button>
  //       </div>
  //     </li>
  //   `;
  //   return taskTemplate;
  // }

  // fetch("https://jsonplaceholder.typicode.com/todos")
  //   .then((res) => res.json())
  //   .then((data) => {
  //     for (const todo of data) {
  //       taskList.insertAdjacentHTML("beforeend", createTask(todo.title));
  //     }
  //   });

