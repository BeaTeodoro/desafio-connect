import acompanhamento from "../../assets/imagens/acompanhamento.png"
import compartilheExperiencia from "../../assets/imagens/compartilheExperiencia.png"
import mentoria from "../../assets/imagens/mentoria.png"
import InfoCard from "../../components/infoCard/InfoCard"
import s from "../Style.module.scss"

const Mentoria = () => {
  return (
    <main className={s.main}>
      <h1>Mentoria</h1>
      <section>
        <article>
          <InfoCard
            img={mentoria}
            alt=""
            subtitulo="Mentoria de Carreira e Emprego"
            paragrafo="Orientação sobre currículo, entrevistas e primeiros passos no mercado de trabalho."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>

        <article>
          <InfoCard
            img={compartilheExperiencia}
            alt=""
            subtitulo="Compartilhe Experiência"
            paragrafo="Oriente jovens e profissionais iniciantes em sua área."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>

        <article>
          <InfoCard
            img={acompanhamento}
            alt=""
            subtitulo="Acompanhamento"
            paragrafo="Participe como guia em jornadas de aprendizado e desenvolvimento."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>
      </section>
    </main>
  )
}

export default Mentoria
