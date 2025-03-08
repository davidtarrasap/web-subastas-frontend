"use client";
// usar FormData y subscribirme al evento submit
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

const citiesPerRegion = {
  madrid: ["madrid", "las rozas", "pozuelo", "majadahonda"],
  galicia: ["santiago", "coruña", "vigo", "ourense"],
  navarra: ["pamplona", "tudela", "estella", "alsasua"],
  valencia: ["valencia", "paterna", "torrent", "sagunto"],
  andalucia: ["sevilla", "malaga", "granada", "cordoba"],
  LaRioja: ["logroño", "calahorra", "lardero", "haro"],
};

export default function FormRegister() {
  const [cities, setCities] = useState([]);
  const [region, setRegion] = useState("");
  const router = useRouter(); // Hook que permite redirigir al usuario

  useEffect(() => {
    setCities(citiesPerRegion[region] || []);
  }, [region]);

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex = /^.{8,}$/;
    return passwordRegex.test(password);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData); // fromEntries: Returns an object created by key-value entries for properties and methods
    if (!validateEmail(data.email)) {
      alert("Correo electrónico no valido!");
      return;
    }

    if (!validatePassword(data.password)) {
      alert("La contraseña debe tener al menos 8 dígitos");
      return;
    }

    if (data.password !== data.passwordConfirm) {
      alert("Las contraseñas no coinciden!");
      return;
    }

    alert("Usuario registrado correctamente!");

    router.push("/login"); // redirige al usuario a inicio sesión
  };

  return (
    <div className={styles.page}>
      <div className={styles.leftColumn}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input name="name" placeholder="Introduce tu nombre" required />
          <input
            name="surname"
            placeholder="Introduce tus apellidos"
            required
          />
          <input name="dataOfBirth" type="date" required />
          <select
            name="region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            required
          >
            <option value="">Seleccion una región</option>
            {Object.keys(citiesPerRegion).map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          <select name="city" required disabled={!region}>
            <option value="">Seleccion una ciudad</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <input name="street" placeholder="Introduce tu calle" required />
          <input
            name="code"
            placeholder="Introduce tu código postal"
            required
          />
          <input name="email" placeholder="Introduce tu correo" required />
          <input
            name="password"
            type="password"
            placeholder="Introduce tu contraseña"
            required
          />
          <input
            name="passwordConfirm"
            type="password"
            placeholder="Introduce tu contraseña de nuevo"
            required
          />
          <button type="submit" className={styles.button}>
            Submit
          </button>
        </form>
      </div>
      {/* <div className={styles.rightColumn}>
        <video className={styles.video} autoPlay loop muted>
          <source src="./public/fondo1.mp4" type="video/mp4" />
        </video>
      </div> */}
    </div>
  );
}
