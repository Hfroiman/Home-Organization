import './NewUser.css'

const NewUser = () => {
    return (
        <div className='newuser-Body'>
            <section className="newuser-names">
                <div>
                    <input type="text" class="form-control" id="exampleFormControlInput" placeholder="Nombre">
                </div>
                <div>
                    <input type="text" class="form-control" id="exampleFormControlInput" placeholder="Segundo nombre">
                </div>
                <div>
                    <input type="text" class="form-control" id="exampleFormControlInput" placeholder="Apellido">
                </div>
            </section>

            <section className="newuser-numbers">
                <div>
                    <input type="text" class="form-control" id="exampleFormControlInput" placeholder="Edad">
                </div>
                <div>
                    <input type="text" class="form-control" id="exampleFormControlInput" placeholder="DNI">
                </div>
                <div>
                    <input type="text" class="form-control" id="exampleFormControlInput" placeholder="URL IMG">
                </div>
            </section>

            <section className="newuser-3">
                <div className="">
                    <input type="text" class="form-control" id="exampleFormControlInput" placeholder="Usuario">
                </div>
                <div className="">
                    <input type="password" class="form-control" id="exampleFormControlInput" placeholder="Contraseña">
                </div>
                <div class="input-group">
                    <input type="file" class="form-control" id="inputGroupFile04" aria-describedby="inputGroupFileAddon04" aria-label="Upload">
                    <button class="btn-outline theme-secondary input-group-btn" type="button" id="inputGroupFileAddon04">Button</button>
                </div>
            </section>

            <section className="newuser-btnes">
                <button className="">Cancelar</button>
                <button className="">Confirmar</button>
            </section>
        </div>
    )
}

export default NewUser