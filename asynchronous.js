function runSynchronousExample() {
    console.log("Synchronous 1");
    console.log("Synchronous 2");
    console.log("Synchronous 3");
    console.log("Synchronous 4");
    console.log("Synchronous 5");
}
runSynchronousExample()

function runBlockingExample() {
    console.log("Start");

    for (let i = 0; i < 10000000000000; i++) {
        // doing nothing, for a very long time
    }

    console.log("End");
}

//asynchronous APIs

function runNonBlockingExample() {
    console.log("Start");

    setTimeout(() => {
        console.log("This runs later");
    }, 2000); // 2000ms = 2 seconds

    console.log("End");
}

runNonBlockingExample();

async function fetchTodoExampleAsync() {
    console.log("Start");

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        console.log("Data:", data);

    } catch (error) {
        console.error("Error:", error.message);
    }

    console.log("End");
}

fetchTodoExampleAsync();

const fetchTodoExampleAsync2 = async () => {
    console.log("Start");
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }
        const data = await response.json();
        console.log("Data:", data);
    } catch (error) {
        console.error("Error:", error.message);
    }
    console.log("End");
};

//CRUD Operations with Fetch

const createTodoAsync = async () => {
    const newTodo = {
        title: "Buy groceries",
        completed: false,
        userId: 1
    };

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTodo)
        });

        if (!response.ok) {
            throw new Error(`Failed to create: ${response.status}`);
        }

        const data = await response.json();
        console.log("Created!", data);

    } catch (error) {
        console.error("Error:", error.message);
    }
};

const updateTodoAsync = async (id) => {
    const updatedData = {
        title: "Updated task name",
        completed: true
    };

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedData)
        });

        if (!response.ok) throw new Error(`Failed: ${response.status}`);

        const data = await response.json();
        console.log("Updated!", data);

    } catch (error) {
        console.error("Error:", error.message);
    }
};

updateTodoAsync(1);

const deleteTodoAsync = async (id) => {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error(`Failed: ${response.status}`);

        console.log(`Todo ${id} deleted!`);

    } catch (error) {
        console.error("Error:", error.message);
    }
};

deleteTodoAsync(1);

