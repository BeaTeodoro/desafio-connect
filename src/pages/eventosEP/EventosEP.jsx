import carreira from "../../assets/imagens/carreira.png"
import empoderamento from "../../assets/imagens/empoderandoJovens.png"
import techTransforma from "../../assets/imagens/techTranforma.png"
import InfoCard from "../../components/infoCard/InfoCard"
import s from "../Style.module.scss"

const EventosEP = () => {
  return (
    <main className={s.main}>
      <h1>Eventos & Palestras</h1>
      <section>
        <article>
          <InfoCard
            img={empoderamento}
            alt=""
            subtitulo="Empoderando Jovens para o Futuro"
            paragrafo="Atividade: Palestra motivacional sobre liderança jovem e transformação social."
            segParagrafo="Impacto: Inspirar adolescentes a se tornarem agentes de mudança em suas comunidades."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>

        <article>
          <InfoCard
            img={techTransforma}
            alt=""
            subtitulo="Tecnologia que Transforma"
            paragrafo="Atividade: Workshop de introdução à programação e inovação digital."
            segParagrafo="Impacto: Preparar jovens para o mercado de trabalho através da tecnologia."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>

        <article>
          <InfoCard
            img={carreira}
            alt=""
            subtitulo="Carreira e Primeiro Emprego"
            paragrafo="Atividade: Palestra com profissionais de RH sobre como preparar currículo, entrevistas e postura no mercado."
            segParagrafo="Impacto: Ajudar jovens a conquistar oportunidades de trabalho."
            textoBotao="Quero Participar"
            tipo="inscricao"
          />
        </article>
      </section>
    </main>
  )
}

export default EventosEP
