import { useEffect, useState } from "react"
import W_Mensaje from "./W_Mensaje"

function W_Listamsg({id_mio, id_contacto, nombre_contacto, img_contacto}) {
    const [lista, setLista] = useState([])

    // cargar mensajes de supabase cuando cambiamos de contacto
    useEffect(() => {
        fetch(`https://methddtqapplaqlcwukf.supabase.co/rest/v1/Mensajes?or=(emisor.eq.${id_mio},receptor.eq.${id_mio})`, {
            headers: {
                apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ldGhkZHRxYXBwbGFxbGN3dWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODQ1NDksImV4cCI6MjA5NDg2MDU0OX0.36qcxsVoy1dOX0nl0XdVQ1PglhMDUAmkZT3aHu7Qhgs"
            }
        })
            .then(res => res.json())
            .then(data => {
                // filtramos solo los mensajes de esta conversacion
                setLista(data.filter(m => m.emisor == id_contacto || m.receptor == id_contacto))
            })
    }, [id_contacto])

    // funcion para enviar un mensaje
    function enviar() {
        const input = document.getElementById("input-msg")
        const texto = input.value
        if (texto.trim() === "") return

        // hora actual
        const hora = new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})

        // añadir el mensaje a la lista local
        setLista([...lista, {msg: texto, emisor: id_mio, fecha: hora, estado: "enviado"}])

        // guardar en supabase
        fetch("https://methddtqapplaqlcwukf.supabase.co/rest/v1/Mensajes", {
            method: "POST",
            headers: {
                apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ldGhkZHRxYXBwbGFxbGN3dWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODQ1NDksImV4cCI6MjA5NDg2MDU0OX0.36qcxsVoy1dOX0nl0XdVQ1PglhMDUAmkZT3aHu7Qhgs",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({msg: texto, emisor: id_mio, receptor: id_contacto, estado: "enviado"})
        })

        // limpiar el input
        input.value = ""
    }

    return (
        <div className="flex flex-col h-full">
            {/* cabecera del chat */}
            <div className="bg-gray-200 p-3 flex items-center gap-3 border-b">
                <img
                    src={img_contacto ? img_contacto : "https://robohash.org/" + nombre_contacto}
                    className="w-10 h-10 rounded-full"
                />
                <div>
                    <p className="font-bold text-sm">{nombre_contacto}</p>
                    <p className="text-xs text-green-600">En línea</p>
                </div>
            </div>

            {/* mensajes */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
                {lista.map((e, i) => (
                    <W_Mensaje
                        key={i}
                        msg={e.msg}
                        emisor={e.emisor == id_mio ? "yo" : nombre_contacto}
                        fecha={e.fecha}
                        estado={e.estado}
                    />
                ))}
            </div>

            {/* input para escribir */}
            <div className="bg-gray-200 p-3 flex gap-2">
                <input
                    placeholder="Escribe un mensaje..."
                    id="input-msg"
                    className="flex-1 rounded-lg px-4 py-2 text-sm border border-gray-300"
                    onKeyDown={(e) => { if (e.key === "Enter") enviar() }}
                />
                <button
                    onClick={enviar}
                    className="bg-green-600 text-white rounded-lg px-5 py-2 text-sm font-bold hover:bg-green-700"
                >
                    Enviar
                </button>
            </div>
        </div>
    )
}

export default W_Listamsg