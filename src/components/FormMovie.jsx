import GridMovie from "./GridMovie";

const FormMovie = () => {
  return (
    <section>
      <form>
        <div>
          <label>Nombre película</label>
          <input type="text" placeholder="Ej: Titanic" name="nombrePelicula" />
          <p>Un error posible</p>
        </div>
        <div>
          <label>Descripción</label>
          <textarea
            rows="3"
            placeholder="Resumen de la trama..."
            name="descripcion"
          />
          <p>Un error posible</p>
        </div>

        {/* Campo: Categoría */}
        <div>
          <label>Categoría</label>
          <select name="categoria">
            <option value="">Seleccione una categoría</option>
            <option value="aventura">Aventura</option>
            <option value="comedia">Comedia</option>
            <option value="romance">Romance</option>
            <option value="terror">Terror</option>
          </select>
          <p>Un error posible</p>
        </div>

        {/* Botón */}
        <button type="submit">Enviar Película</button>
      </form>
      <GridMovie></GridMovie>
    </section>
  );
};

export default FormMovie;
