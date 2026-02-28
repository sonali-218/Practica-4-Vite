import { useContext, useState } from "react";
import { BudgetDispatchContext } from "../context/BudgetContext";

export const BudgetForm = () => {
    // 1. Iniciamos con un string vacío para que no estorbe el "0"
    const [budget, setBudget] = useState(""); 

    // 2. Validación: el botón se habilita solo si es un número mayor a 0
    const isInvalid = isNaN(Number(budget)) || Number(budget) <= 0;

    const handleChange = (e) => {
        const val = e.target.value;
        // 3. Si está vacío (al borrar), lo dejamos como string vacío
        // Si no, lo convertimos a número
        setBudget(val === "" ? "" : Number(val));
    };

    const dispatch = useContext(BudgetDispatchContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch({
            type: "add-budget",
            payload: { budget: Number(budget) } // Aseguramos que viaje como número
        });
    };

    return (
        <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="flex flex-col space-y-5">
                <label
                    htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
                    Definir presupuesto
                </label>
            </div>
            <input
                type="number"
                id="budget"
                name="budget"
                placeholder="Define tu presupuesto"
                className="w-full bg-white border border-gray-200 p-2"
                // 4. Usamos el estado directamente
                value={budget} 
                onChange={handleChange}
            />
            <input 
                type="submit"
                value="Definir presupuesto"
                disabled={isInvalid}
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-black uppercase disabled:opacity-40"
            />
        </form>
    );
};