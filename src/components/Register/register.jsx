"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// import styles from "./styles.module.css";

const citiesPerRegion = {
    "madrid": ['madrid', 'las rozas', 'pozuelo', 'majadahonda'],
    "galicia": ['santiago', 'coruña', 'vigo', 'ourense'],
    "navarra": ['pamplona', 'tudela', 'estella', 'alsasua'],
    "valencia": ['valencia', 'paterna', 'torrent', 'sagunto'],
    "andalucia": ['sevilla', 'malaga', 'granada', 'cordoba'],
    "LaRioja": ['logroño', 'calahorra', 'lardero', 'haro'],
}


export default function FormRegister() {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [dateOfBirth, setDate] = useState("");
    const [city, setCity] = useState("");
    const [cities, setCities] = useState([]);
    const [region, setRegion] = useState("");
    const [street, setStreet] = useState("");
    const [code, setCode] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

  useEffect(() => {
    setCities(citiesPerRegion[region] || []);
    setCity("");
  });

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  const validatePassword = (password) => {
    const passwordRegex = /^.{8,}$/;
    return passwordRegex.test(password);
  }

  const router = useRouter(); // Hook que permite redirigir al usuario

  const handleRegistration = (e) => {
    e.preventDefault(); // para q no se recargue la pagina
    if (!validateEmail(email)) {
        alert("Correo electrónico no valido!");
        return
    }

    if (!validatePassword(password)) {
        alert("La contraseña debe tener al menos 8 dígitos");
        return
    }

    if
     (password !== passwordConfirm) {
        alert("Las contraseñas no coinciden!");
        return
    }

    alert("Usuario registrado correctamente!");

    router.push("/login"); // redirige al usuario a inicio sesión
  }


  return (
    <form onSubmit={handleRegistration} className={styles.form}>
        <label>Name</label>
        <input
            type="name"
            placeholder="Introduce tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
        />
        <label>Surname</label>
        <input
            type="surname"
            placeholder="Introduce tus apellidos"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            required
        />
        <label>DateOfBirth</label>
        <input
            type="date"
            placeholder="Introduce tu fecha de nacimiento"
            value={dateOfBirth}
            onChange={(e) => setDate(e.target.value)}
            required
        />
        <label>Region</label>
        <select value = {region} onChange = {(e) => setRegion(e.target.value)} required>
            <option value = "">Seleccion una región</option>
            {Object.keys(citiesPerRegion).map((region) => (
                <option key = {region} value = {region}>
                    {region}
                </option>
            ))}
        </select>
        <label>City</label>
        <select value = {city} onChange = {(e) => setCity(e.target.value)} required disabled = {!region}>
            <option value = "">Seleccion una ciudad</option>
            {cities.map((city) => (
                <option key = {city} value = {city}>
                    {city}
                </option>
            ))}

        </select>
        <input
            type="city"
            placeholder="Introduce tu ciudad"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
        />
        <label>Street</label>
        <input
            type="street"
            placeholder="Introduce tu calle"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            required
        />
        <label>Code</label>
        <input
            type="code"
            placeholder="Introduce tu código postal"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
        />
        <label>Email</label>
        <input
            type="email"
            placeholder="Introduce tu correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
        />
        <label>Password</label>
        <input
            type="password"
            placeholder="Introduce tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
        />
        <label>ConfirmPassword</label>
        <input
            type="password"
            placeholder="Introduce tu contraseña de nuevo"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            required
        />
        <button type="submit">Entrar</button>
    </form>
  );
}
