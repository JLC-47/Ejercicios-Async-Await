function getUser() {
    return new Promise((res, rej) => {
        setTimeout(() => {
            const number = Math.random() > 0.2;
            if (number) {
                res({ id: 101, name: "Janier", role: "Developer" });
            }else {
                rej("Error 404: El usuario no existe en la base de datos.");
            }

        }, 1500);
    });
}

function getTasksByUser(userId) {
    return new Promise((res) => {
        setTimeout(() => {
            const tasks = ["Aprender Async/Await", "Configurar Node.js", "Hacer ejercicio 2"];
            res(tasks);
        }, 1000);
    });
}

async function loadUserTasks() {
    try {
        console.log("Buscando usuario")

        const user = await getUser();
        console.log("Usuario encontrado: " + user.name);

        console.log("Cargando tareas para el id: " + user.id);

        const tasks = await getTasksByUser(user.id);

        console.log("Tareas de " + user.name + ": " + tasks);
    } catch (error) {
        console.log("Ocurrió un error en el flujo por lo siguiente: ", error)
    }

}
loadUserTasks();