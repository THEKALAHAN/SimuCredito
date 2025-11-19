import React from "react";
import "./../../styles/simulador.css";
import { useState } from "react";
import { useEffect } from "react";
import { TablaResultados } from "./tablaResultados";


export function Simulador() {
    
    useEffect(() => {
        const span = document.querySelector('.spanWarning');
        if (span) {
            span.style.visibility = 'hidden';
        }
    }, []);

  const [showWarning, setShowWarning] = useState(false);
  const [numero, setNumero] = useState("");



  const handleChange = (e) => {
    const raw = e.target.value.replace(/\D/g, ""); // limpiar
    const formatted = new Intl.NumberFormat("es-CO").format(raw);
    setNumero(formatted);
  };

  const handleInput = (e) => {
    if (e.target.value > 72) {
        // e.target.value = 72;
        setShowWarning(true);
        document.querySelector('.spanWarning').style.display = 'block';
    } else if (e.target.value < 12) {
        // e.target.value = 12;
        setShowWarning(true);
        document.querySelector('.spanWarning').style.display = 'block';
    }
    else {
        setShowWarning(false);
        document.querySelector('.spanWarning').style.display = 'hidden';
    }
  };

  return (
    <div className="simu">
      <h1>Simulador de Créditos Financieros</h1>
      <div className="form-container">
        <div className="input-group">
          <label htmlFor="">Linea de Crédito</label>
            <select name="" id="" className="inputOne">
                <option value="personal">Crédito Personal</option>
                <option value="vehicular">Crédito Vehicular</option>
                <option value="hipotecario">Crédito Hipotecario</option>
                <option value="educativo">Crédito Educativo</option>
            </select>
        </div>
        <div className="input-group">
          <label htmlFor="">Fecha de Inicio</label>
          <input className="inputOne" type="date" />
        </div>
        <div className="input-group">
          <label htmlFor="">Monto a Solicitar</label>
          <input className="inputOne" type="text" value={numero} onChange={handleChange} placeholder="$0.00" />
        </div>
        <div className="input-group">
          <label htmlFor="">
            Plazo en Meses <span>(Máximo 72)</span>
          </label>
          <input className="inputOne" onChange={handleInput}  type="number" placeholder="36" min={12} max={72} />
          <span className="spanWarning" style={{ display: showWarning ? 'block' : 'none' }}>El máximo son 72 meses y el mínimo son 12.</span>  
        </div>
      </div>
      <hr />
        <button className="btn-simular">Simular</button>

        <TablaResultados />

    </div>
  );
}
