function getUser() {
    return new Promise ((res, rej) => {
        setTimeout(() => {
            const probability = Math.random();

            if (probability > 0.30) {
                res(["Ana", "Pedro", "Lucia"]);              
            } else {
                rej("Error de conexión: El servidor no responde");
            }
        }, 2000)
    })
}


async function loadUsers() {
    console.log("Cargando usuarios");
    try {
        const data = await getUser();
        console.log("Usuarios encontrados: ", data);
    } catch (error) {
        console.error("Hubo un problema:", error);
    }
}

loadUsers();