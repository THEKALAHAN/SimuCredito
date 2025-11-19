import React from 'react';
import "./../../styles/tabla.css";

export function TablaResultados() {
    return (
        <div className="table-container">
            <h2>Tabla de Resultados</h2>
            <table>
                <thead>
                    <th>No. Cuota</th>
                    <th>Fecha</th>
                    <th>Intereses</th>
                    <th>Abono Capital</th>
                    <th>Seguro</th>
                    <th>Total Cuota</th>
                    <th>Saldo</th>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>01/01/2024</td>
                        <td>$100,000</td>
                        <td>$200,000</td>
                        <td>$50,000</td>
                        <td>$350,000</td>
                        <td>$9,800,000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}