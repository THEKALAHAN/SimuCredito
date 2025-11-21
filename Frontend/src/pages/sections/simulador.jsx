import React from "react";
import "./../../styles/simulador.css";
import { useState } from "react";
import { useEffect } from "react";
import { TablaResultados } from "./tablaResultados";

export function Simulador() {
  useEffect(() => {
    const span = document.querySelector(".spanWarning");
    if (span) {
      span.style.visibility = "hidden";
    }
  }, []);

  const currency = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 2,
  });

  // Estados de los inputs y de la advertencia
  const [showWarning, setShowWarning] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [numero, setNumero] = useState("");
  const [monto, setMonto] = useState(0);
  const [plazo, setPlazo] = useState(0);
  const [tablaDatos, setTablaDatos] = useState([]);
  const [TipoCredito, setTipoCredito] = useState();
  const [interesMensual, setInteresMensual] = useState(2.1);
  const [plazoMinMax, setPlazoMinMax] = useState([12, 60]);

  // Establece el interes y plazo segun el tipo de credito
  const tiposCredito = {
    personal: { interesMensual: 2.1, plazo: [12, 60] },
    vehicular: { interesMensual: 1.5, plazo: [12, 72] },
    hipotecario: { interesMensual: 0.9, plazo: [60, 360] },
    educativo: { interesMensual: 1.2, plazo: [6, 84] },
    inversion: { interesMensual: 2.3, plazo: [12, 72] },
  };

  const handleChangeTipoCredito = (e) => {
    const tipoCredito = e.target.value;
    setTipoCredito(tipoCredito);
    setInteresMensual(tiposCredito[tipoCredito].interesMensual);
    setPlazoMinMax(tiposCredito[tipoCredito].plazo);
  };

  // Aqui se cambia el formato atomaticamente al escribir
  const handleChange = (e) => {
    //Tomar solo los numeros
    const raw = e.target.value.replace(/\D/g, ""); // limpiar
    // Formatea el numero a moneda, en este caso a peso
    const formatted = new Intl.NumberFormat("es-CO").format(raw);
    // Le actualiza el estado del numero y monto, el monto numero formateado y el monto en numero si formato
    setNumero(formatted);
    setMonto(Number(raw) || 0);
  };

  // Maneja que el plazo no exceda el maximo y minimo de meses
  const handleInput = (e) => {
    const value = Number(e.target.value) || 0;
    setPlazo(value);
    if (value > plazoMinMax[1] || value < plazoMinMax[0]) {
      setShowWarning(true);
      document.getElementById("simularBtn").disabled = true;
    } else {
      document.getElementById("simularBtn").disabled = false;
      setShowWarning(false);
    }
  };

  const calculate = () => {
    //Verificar que los campos esten llenos
    if (monto === 0 || plazo === 0 || showWarning) {
      setShowTable(false)
      alert("Por favor, complete todos los campos correctamente.");
      return;
    }

    //Tasa de interes nominal anual
    const i = interesMensual / 12;
    //Monto del credito = monto (lo traemos del estado)
    const M = monto;
    //Plazo en meses = plazo (lo traemos del estado)
    const n = plazo;

    //Seguro mensual (1.5 por mil del monto solicitado)
    const seguro = M * 0.0015;

    //Sistema frances para calcular la mensualidad
    const cuota = (M * (i * Math.pow(1 + i, n))) / (Math.pow(1 + i, n) - 1);

    //Saldo es el monto inicial - abono al capital
    let saldo = M;

    const tabla = [];
    // Generar la tabla de amortización
    for (let k = 1; k <= n; k++) {
      const intereses = saldo * i;
      const abonoCapital = cuota - intereses;
      const totalCuota = cuota + seguro;
      const saldoRestante = saldo - abonoCapital;
      const Fecha = new Date();
      Fecha.setMonth(Fecha.getMonth() + k);

      tabla.push({
        noCuota: k,
        intereses: intereses,
        abonoCapital: abonoCapital,
        seguro: seguro,
        totalCuota: totalCuota,
        saldo: saldoRestante,
        fecha: Fecha.toLocaleDateString("es-CO"),
      });

      //Actualizar el saldo
      saldo = saldoRestante;
    }
    // Actualizar el estado de los datos de la tabla
    setShowTable(true);
    setTablaDatos(tabla);
  };

  return (
    <div className="simu">
      <h1>Simulador de Créditos Financieros</h1>
      <div className="form-container">
        <div className="input-group">
          <label htmlFor="">Linea de Crédito</label>
          <select onChange={handleChangeTipoCredito} name="" id="" className="inputOne">
            <option value="personal">Crédito Personal</option>
            <option value="vehicular">Crédito Vehicular</option>
            <option value="hipotecario">Crédito Hipotecario</option>
            <option value="educativo">Crédito Educativo</option>
            <option value="inversion">Crédito Libre Inversión</option>
          </select>
        </div>
        <div className="input-group">
          <label htmlFor="">Fecha de Inicio</label>
          <input className="inputOne" type="date" />
        </div>
        <div className="input-group">
          <label htmlFor="">Monto a Solicitar</label>
          <input className="inputOne monto" type="text" value={numero} onChange={handleChange} placeholder="$0.00" />
        </div>
        <div className="input-group">
          <label htmlFor="">
            Plazo en Meses{" "}
            <span>
              (Máximo {plazoMinMax[1]}, minimo {plazoMinMax[0]})
            </span>
          </label>
          <input className="inputOne plazo" onChange={handleInput} type="number" placeholder="36" min={12} max={72} />
          <span className="spanWarning" style={{ display: showWarning ? "block" : "none", color: "red" }}>
            El máximo son {plazoMinMax[1]} meses y el mínimo son {plazoMinMax[1]}.
          </span>
        </div>
      </div>
      <hr />
      <button className="btn-simular" id="simularBtn" onClick={calculate}>
        Simular
      </button>
      <div className="tablaResumen" style={{ display: showTable ? "block" : "none" }}>
        <h1>Resultado Simulació del Crédito</h1>
        <br />
        <div className="resumenItems">
          <div className="items">
            <h4>Fecha de Inicio</h4>
            <p>{tablaDatos[0] ? tablaDatos[0]["fecha"] : ""}</p>
          </div>
          <div className="items">
            <h4>Valor Cuotas</h4>
            <p>{tablaDatos[0] ? currency.format(Number(tablaDatos[0]["totalCuota"])) : ""}</p>
          </div>
          <div className="items">
            <h4>Interés</h4>
            <p>{interesMensual ? interesMensual : ""}%</p>
          </div>
          <div className="items">
            <h4>Valor Solicitado</h4>
            <p>{monto ? currency.format(Number(monto)) : ""}</p>
          </div>
          <div className="items">
            <h4>Plazo</h4>
            <p>{plazo ? plazo : ""} Mes(es)</p>
          </div>
        </div>
      </div>

      <div className="tableResultados" style={{ display: showTable ? "block" : "none" }}>
        <TablaResultados datos={tablaDatos} />
      </div>
    </div>
  );
}
