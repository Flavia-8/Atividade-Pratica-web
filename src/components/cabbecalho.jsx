function Cabecalho(){
    return(
        <header className="container-fluid bg-primary text-white py-4 text-center shadow-sm" id="inicio">
            <h1 className="display-5 fw-bold">Barbie: Lago dos Cisnes</h1>
            <p className="lead">Um conto de magia, coragem e encantamento</p>

            <nav className="nav nav-pills justify-content-center gap-2 mt-3">
            <a className="nav-link active bg-white text-primary fw-bold" href="#inicio">Início</a>
            <a className="nav-link text-white" href="#historia">A História</a>
            <a className="nav-link text-white" href="#personagem">Odette</a>
            </nav>
        </header>

    );
}
export default Cabecalho; 


