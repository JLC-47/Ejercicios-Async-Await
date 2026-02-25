function login(email, password) {
  return new Promise((resolve, reject) => {
    console.log("Validando credenciales");
    
    setTimeout(() => {
      const validEmail = "admin@correo.com";
      const validPassword = "12345";

      if (email === validEmail && password === validPassword) {
        resolve("¡Bienvenido al sistema! Admin"); 
      } else {
        reject("Credenciales incorrectas. Intenta de nuevo. (Quien ere tu)");
      }
    }, 2000);
  });
}

async function startLogin(userEmail, userPass) {
  try {
    const mensaje = await login(userEmail, userPass);
    
    console.log("Login exitoso:", mensaje);
  } catch (error) {
    console.error("Error:", error);
  }
}

startLogin("admin@correo.com", "12345");

//startLogin("mal@correo.com", "0000");
