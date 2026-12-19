
import calcita from '../Imagens/calcita.jpeg';
import calcita1 from '../Imagens/primeira1.jpeg';
import praia from '../Imagens/pedrapraia.jpeg';
import praia1 from '../Imagens/praia2.jpeg';

function Pedras() {





return (

    <div>



<h1>Pedras</h1>

<div className="colecao">
<div className="imgpedra">
<img className="calcita" src={calcita}></img>
<img className="calcita" src={calcita1}></img>
</div>
<p>Livro Paracelso</p>
<p>Vou pesquizar o nome</p>
</div>

    





<div className="colecao">
<div className="imgpedra">
<img className="calcita" src={praia}></img>
<img className="calcita" src={praia1}></img>
</div>
<p>Pedra achada na praia</p>
<p>Vou pesquizar o nome</p>
</div>



    </div>
)

}

export default Pedras;