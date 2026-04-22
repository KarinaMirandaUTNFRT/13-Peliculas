import GridMovie from "./GridMovie";

const FormMovie = () => {
  return (
    <section>
      <form  className="border border-slate-300 dark:border-slate-700 p-8 rounded-lg bg-white dark:bg-slate-800 transition-colors">
        <div className="mb-4">
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">Nombre película</label>
          <input type="text" placeholder="Ej: Titanic" name="nombrePelicula"  className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80"/>
          <p className="text-sm text-red-600 mt-2">Un error posible</p>
        </div>
        <div>
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">Descripción</label>
          <textarea
            rows="3"
            placeholder="Resumen de la trama..."
            name="descripcion"
            className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80"
          />
          <p className="text-sm text-red-600 mt-2">Un error posible</p>
        </div>

        {/* Campo: Categoría */}
        <div>
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">Categoría</label>
          <select name="categoria" className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80">
            <option value="">Seleccione una categoría</option>
            <option value="aventura">Aventura</option>
            <option value="comedia">Comedia</option>
            <option value="romance">Romance</option>
            <option value="terror">Terror</option>
          </select>
          <p className="text-sm text-red-600 mt-2">Un error posible</p>
        </div>

        {/* Botón */}
        <button type="submit"  className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto cursor-pointer">Enviar Película</button>
      </form>
      <GridMovie></GridMovie>
    </section>
  );
};

export default FormMovie;
