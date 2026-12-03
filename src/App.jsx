import "bootstrap/dist/css/bootstrap.min.css";
import Cabecalho from "./components/cabbecalho";
import CartaoPerfil from "./components/CartaoPerfil";
import Rodape from "./components/Rodape";

function App(){
  return(
      <div id="inicio">
        <Cabecalho/>

        <main className="container my-5">
          <h2 className="text-center mb-4">Conheça o Reino Encantado</h2>
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              <CartaoPerfil />
            </div>
          </div>
          <section id="historia" className="mt-5">
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="alert alert-info text-center shadow-sm" role="alert">
                  <h2 className="h4 alert-heading">A História de Odette</h2>
                  <p className="mb-0">Conheça a jornada da princesa Odette, uma jovem que precisa enfrentar desafios e descobrir a força da coragem, da amizade e do amor para quebrar um encantamento.</p>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Rodape />
      </div>
);
}
export default App;

