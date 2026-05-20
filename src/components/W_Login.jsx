import { useEffect, useState } from "react"

function W_Login({ onLogin }) {
  const [usuarios, setUsuarios] = useState([])

  // al cargar el componente, traemos los contactos de supabase
  useEffect(() => {
    fetch("https://methddtqapplaqlcwukf.supabase.co/rest/v1/Contactos", {
      headers: {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ldGhkZHRxYXBwbGFxbGN3dWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODQ1NDksImV4cCI6MjA5NDg2MDU0OX0.36qcxsVoy1dOX0nl0XdVQ1PglhMDUAmkZT3aHu7Qhgs"
      }
    })
      .then(res => res.json())
      .then(data => setUsuarios(data))
  }, [])

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#f0f2f5]">
      {/* titulo */}
      <h1 className="text-2xl font-bold mb-2 text-gray-800">WhatsApp Web</h1>
      <p className="text-gray-500 mb-6">Elige tu usuario</p>

      {/* lista de usuarios para elegir */}
      <div className="bg-white rounded-lg shadow p-4 w-80">
        {usuarios.map(u => (
          <div
            key={u.id}
            onClick={() => onLogin(u)}
            className="flex items-center gap-3 p-3 rounded cursor-pointer hover:bg-gray-100"
          >
            <img
              src={u.img ? u.img : "https://robohash.org/" + u.nombre}
              className="w-10 h-10 rounded-full"
            />
            <p className="font-bold text-sm text-gray-800">{u.nombre}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default W_Login
