import "./login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const formulario = (e) => {
    e.preventDefault();
    const user = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;
    const UsuarioCorrecto = BuscarUserApi(user, password);
    if(UsuarioCorrecto)navigate("/Home");
    console.log("error de ingreso")
  }

  async function BuscarUserApi(datos) {
    try {
      const respuesta = await fetch('localhost:8080/Users/login', {
        method: "GET",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(datos),
      })
      if (!respuesta.ok) {
        throw new Error("Error en la petición");
      }
      const resultado = await respuesta.json();
      console.log("Respuesta del servidor:", resultado);

      return resultado;
    } catch (error) {
      console.error("Error al enviar:", error);
    }
  }

  return (
    <div className="login-form">
      <h2>Iniciar sesión</h2>
      <form onSubmit={formulario}>
        <div className="form-group">
          <label htmlFor="usuario">Usuario</label>
          <input type="text" id="usuario" name="usuario" required />
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input type="password" id="password" name="password" required />
        </div>

        <div className="form-links">
          <a>¿Olvidaste tu contraseña?</a>
          <a>¿Olvidaste tu usuario?</a>
        </div>

        <button type="submit" className="btn-login">Ingresar</button>
      </form>

      <button className="btn-login-new">Solicitar nuevo usuario</button>
    </div>
  )
}

export default Login