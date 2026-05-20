import W_Contactos from "./W_Contactos"
import W_Listamsg from "./W_Listamsg"
import W_Login from "./W_Login"
import { useState, useEffect } from "react"

function W_Listacontactos() {
    // usuario que ha iniciado sesion (null = no logueado)
    const [usuario, setUsuario] = useState(null)
    // contacto seleccionado para chatear
    const [contacto, setContacto] = useState(0)
    // lista de contactos
    const [arr, setArr] = useState([])
    // texto del nuevo contacto a añadir
    const [nuevoContacto, setNuevoContacto] = useState("")

    // funcion para cargar contactos de supabase
    function cargarContactos() {
        fetch("https://methddtqapplaqlcwukf.supabase.co/rest/v1/Contactos", {
            headers: {
                apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ldGhkZHRxYXBwbGFxbGN3dWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODQ1NDksImV4cCI6MjA5NDg2MDU0OX0.36qcxsVoy1dOX0nl0XdVQ1PglhMDUAmkZT3aHu7Qhgs"
            }
        })
            .then(res => res.json())
            .then(data => {
                // quitamos al usuario actual de la lista para que no se vea a si mismo
                setArr(data.filter(c => c.id !== usuario.id))
            })
    }

    // cuando el usuario inicia sesion, cargamos los contactos
    useEffect(() => {
        if (!usuario) return
        cargarContactos()
    }, [usuario])

    // funcion para añadir un contacto a supabase
    function añadirContacto() {
        if (nuevoContacto.trim() === "") return

        fetch("https://methddtqapplaqlcwukf.supabase.co/rest/v1/Contactos", {
            method: "POST",
            headers: {
                apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ldGhkZHRxYXBwbGFxbGN3dWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODQ1NDksImV4cCI6MjA5NDg2MDU0OX0.36qcxsVoy1dOX0nl0XdVQ1PglhMDUAmkZT3aHu7Qhgs",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nombre: nuevoContacto })
        }).then(() => {
            // recargar la lista de contactos para que aparezca el nuevo
            cargarContactos()
            // vaciar el input
            setNuevoContacto("")
        })
    }

    // si no hay usuario logueado, mostramos el login
    if (!usuario) {
        return <W_Login onLogin={setUsuario} />
    }

    return (
        <div className="flex h-screen">
            {/* barra lateral con los contactos */}
            <div className="w-[30%] bg-white border-r border-gray-300 flex flex-col">
                {/* cabecera con el nombre del usuario y boton para salir */}
                <div className="bg-gray-200 p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img
                            src={usuario.img ? usuario.img : "https://robohash.org/" + usuario.nombre}
                            className="w-10 h-10 rounded-full"
                        />
                        <p className="font-bold text-sm">{usuario.nombre} (Tú)</p>
                    </div>
                    <button
                        onClick={() => { setUsuario(null); setContacto(0) }}
                        className="text-sm text-red-500 hover:underline"
                    >
                        Salir
                    </button>
                </div>

                {/* formulario simple para añadir contacto */}
                <div className="bg-gray-100 p-3 flex gap-2 border-b">
                    <input
                        type="text"
                        placeholder="Añadir nuevo contacto..."
                        className="flex-1 rounded px-3 py-1.5 text-sm border border-gray-300 outline-none"
                        value={nuevoContacto}
                        onChange={(e) => setNuevoContacto(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") añadirContacto() }}
                    />
                    <button
                        onClick={añadirContacto}
                        className="bg-green-600 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-green-700"
                    >
                        Añadir
                    </button>
                </div>

                {/* lista de contactos */}
                <div className="flex-1 overflow-y-auto">
                    {arr.map(e => (
                        <W_Contactos
                            key={e.id}
                            id={e.id}
                            nombre={e.nombre}
                            img={e.img}
                            fn={setContacto}
                            activo={contacto === e.id}
                        />
                    ))}
                </div>
            </div>

            {/* zona del chat */}
            <div className="flex-1 flex flex-col bg-[#efeae2]">
                {contacto === 0 ? (
                    <div className="flex-1 flex items-center justify-center text-gray-500">
                        <p>Selecciona un contacto para chatear</p>
                    </div>
                ) : (
                    <W_Listamsg
                        id_mio={usuario.id}
                        id_contacto={contacto}
                        nombre_contacto={arr.find(c => c.id === contacto)?.nombre}
                        img_contacto={arr.find(c => c.id === contacto)?.img}
                    />
                )}
            </div>
        </div>
    )
}

export default W_Listacontactos