import computadores from "../../assets/imagens/computadores.png"
import igFamilia from "../../assets/imagens/igFamilia.png"
import livros from "../../assets/imagens/livros.png"
import InfoCard from "../../components/infoCard/InfoCard"
import s from "../Style.module.scss"

const Doacao = () => {
  return (
    <main className={s.main}>
      <h1>Doação</h1>
      <section>
        <article>
          <InfoCard
            img={igFamilia}
            alt="Imagem de uma pessoa carregando uma caixa de alimentos para doação"
            subtitulo="Instituto grande familia"
            paragrafo="Contribua com alimentos não perecíveis e ajude famílias em situação de vulnerabilidade."
            textoBotao="Quero Doar"
            tipo="doacao"
          />
        </article>
        <article>
          <InfoCard
            img={livros}
            alt="Imagem de um livro vermelho principal e alguns livros ao fundo"
            subtitulo="Projeto Futuro na Escola"
            paragrafo="Doe livros, cadernos, lápis, mochilas e canetas para ajudar jovens a continuarem seus estudos com mais estrutura."
            textoBotao="Quero Doar"
            tipo="doacao"
          />
        </article>
        <article>
          <InfoCard
            img={computadores}
            alt="Imagem de uma pessoa negra mechendo em um computador e outra pessoa branca com casaco amarelo fechando a lateral de outro computador"
            subtitulo="Instituto Conecta Jovem"
            paragrafo="Doe computadores usados, tablets ou celulares em bom estado para permitir que jovens tenham acesso ao mundo digital e novas oportunidades."
            textoBotao="Quero Doar"
            tipo="doacao"
          />
        </article>
      </section>
    </main>
  )
}

export default Doacao
