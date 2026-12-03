function Cabecalho(){
    return(
        <header className="cabecalho container-fluid py-4 text-center" id="inicio">
            <h1 className="display-5 fw-bold">Barbie: Lago dos Cisnes</h1>
            <p className="lead">Uma história de magia, coragem e encantamento!</p>
            <nav className="nav justify-content-center gap-2 mt-3 navegacao">
                <a className="nav-link active" href="#inicio">Início</a>
                <a className="nav-link" href="#historia">A História</a>
                <a className="nav-link" href="#personagem">Odette</a>
            </nav>
        </header>
    );
}
export default Cabecalho; 