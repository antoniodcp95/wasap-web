function W_Contactos({id, img, nombre, fn, activo}) {
    return (
        <div
            onClick={() => fn(id)}
            className={`flex items-center gap-3 p-3 border-b cursor-pointer ${activo ? "bg-gray-200" : "hover:bg-gray-100"}`}
        >
            <img
                src={img ? img : "https://robohash.org/" + nombre}
                className="w-11 h-11 rounded-full"
            />
            <p className="font-bold text-sm text-gray-800">{nombre}</p>
        </div>
    )
}

export default W_Contactos