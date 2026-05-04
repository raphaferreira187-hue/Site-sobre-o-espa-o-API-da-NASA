
import './App.css'
import BasicExample from './Componentes/Navbar'
import { useEffect,useState } from 'react'


function App() {
  const [count, setCount] = useState(0)
  const [nasa, setNasa] = useState(null) /* aqui definimos os espaços para armazenar os dados da API da NASA, imicialmente deixamos ele
  como null para indicar que ainda não temos os dados carregados quando o site é aberto.*/

  useEffect(() => {
 
    fetch('https://api.nasa.gov/planetary/apod?api_key=Gz32aXbxtHsDpTsGpbm3p3DQA4E2doKmq2WmYYUh')/* aqui damos o caminho da API junto com
    uma chave de acesso pessoal, para que pegamos a foto do dia da NASA.*/
      .then(res=> res.json())
      .then(data => setNasa(data))
      .catch(err => console.error(" erro ao buscar imagem da nasa", err));/* o de sempre, primeiro fazemos o code pegar os dados da API,
      deixando eles em um formato que o js consiga ler, depois armazenamos os dados no estado "setnasa" para que possamos usar eles no nosso site,
       e por fim, caso haja algum erro no site ou na API colocamos esta mensagem no lugar.*/
  }, []);

  return (
    <>
     <BasicExample/>
     <main className="container mt-5">
  {nasa ? (
    <div className="row">
      <div className="col-md-6">
        {nasa.media_type === 'video'?(
          
  
  nasa.url.includes('youtube.com') || nasa.url.includes('vimeo.com') ? (
 
    <div className="ratio ratio-16x9">
      <iframe
        src={nasa.url.replace("watch?v=", "embed/")}
        title={nasa.title}
        allowFullScreen
        className="rounded"
      ></iframe>
    </div>
  ) : (
   
    <video controls className="img-fluid rounded shadow" style={{ width: '100%' }}>
      <source src={nasa.url} type="video/mp4" />
      Seu navegador não suporta vídeos.
    </video>
  )

        
        ) : (
          <img src={nasa.url} className="img-fluid rounded" alt={nasa.title} />
        )}
        
      </div>
      <div className="col-md-6 text-white text-start">
        <h2>{nasa.title}</h2>
        <p>{nasa.explanation}</p>
      </div>
    </div>
  ) : (
    <p className="text-center text-white">Carregando o cosmos...</p>
  )}
</main>
    </>
  )
}
/* aqui é onde exibimos os dados da API, primeiro verificamos se os dados já foram carregados (nasa ?), se sim,
   mostramos a imagem do dia se não, mostramos uma mensagem "carregando o cosmo..." para indicar que os dados ainda estão sendo buscados.
    A imagem é exibida em um layout responsivo usando as classes do Bootstrap,
    e a explicação é mostrada embaixo da imagem para criar uma apresentação agradável e informativa sobre o cosmos.*/
export default App
