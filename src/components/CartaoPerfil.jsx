import odette from "../assets/odette.jpg";
function CartaoPerfil(){
    return(
        <div className="card shadow-sm text-center cartao-perfil" id="personagem">
            <img src={odette} alt="Princesa Odette" className="card-img-top imagem-odette"/>
            <div className="card-body">
                <h2 className="card-title h4">Princesa Odette</h2>
                <p className="card-text">Odette é uma jovem que descobre um mundo mágico e precisa enfrentar desafios para proteger o Reino Encantado.</p>
                <a href="#historia" className="btn btn-primary botao-encantado">Conhecer sua histtória</a>
            </div>
        </div>
    );
}
export default CartaoPerfil;