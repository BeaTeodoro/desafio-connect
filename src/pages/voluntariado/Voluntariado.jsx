import aulaTech from "../../assets/imagens/aulaTech.png"
import esporteInclusao from "../../assets/imagens/esporteInclusao.png"
import reciclagem from "../../assets/imagens/reciclagem.png"
import InfoCard from "../../components/infoCard/InfoCard"
import s from "../Style.module.scss"

const Voluntariado = () => {
  return (
    <main className={s.main}>
      <h1>Voluntariado</h1>
      <section>
        <article>
          <InfoCard
            img={reciclagem}
            alt=""
            subtitulo="Mutirão de reciclagem"
            paragrafo="Coletar materiais recicláveis e orientar sobre descarte consciente."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>

        <article>
          <InfoCard
            img={aulaTech}
            alt=""
            subtitulo="Aulas de Tecnologia"
            paragrafo="Ensinar noções básicas de informática, internet segura e programação. Preparar jovens para o mercado de trabalho digital."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>

        <article>
          <InfoCard
            img={esporteInclusao}
            alt=""
            subtitulo="Esporte e Inclusão"
            paragrafo="Organizar treinos e jogos que incentivem a participação de todos. Promover disciplina, saúde e trabalho em equipe entre jovens."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>
      </section>
    </main>
  )
}

export default Voluntariado
