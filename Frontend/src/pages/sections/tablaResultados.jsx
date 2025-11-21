import React from 'react';
import "./../../styles/tabla.css";

export function TablaResultados({ datos = [] }) {
    console.log('props.datos ->', datos);

    const currency = new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 2,
    });
    
    return (
        <div className="table-container">
            <h2>Tabla de Resultados</h2>
            <table>
                <thead>
                    <tr>
                        <th>No. Cuota</th>
                        <th>Fecha</th>
                        <th>Intereses</th>
                        <th>Abono Capital</th>
                        <th>Seguro</th>
                        <th>Total Cuota</th>
                        <th>Saldo</th>
                    </tr>
                </thead>
                <tbody>
                    {Array.isArray(datos) && datos.length > 0 ? (
                        datos.map((fila, index) => (
                        <tr key={index}>
                            <td>{fila.noCuota}</td>
                            <td>{fila.fecha}</td>
                            <td>{currency.format(Number(fila.intereses) || 0)}</td>
                            <td>{currency.format(Number(fila.abonoCapital) || 0)}</td>
                            <td>{currency.format(Number(fila.seguro) || 0)}</td>
                            <td>{currency.format(Number(fila.totalCuota) || 0)}</td>
                            <td>{currency.format(Number(fila.saldo) || 0)}</td>
                        </tr>
                        ))
                    ) : (
                        <tr>
                        <td colSpan="7" style={{ textAlign: "center" }}>
                            No hay datos aún
                        </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}