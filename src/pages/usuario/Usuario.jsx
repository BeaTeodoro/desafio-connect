import { FaCalendarAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import s from "./usuario.module.scss";

const Usuario = () => {
  return (
    <main className={s.main}>
      <section className={s.card}>
        <img
          src="https://avatars.githubusercontent.com/u/109802126?v=4"
          alt="Imagem do perfil do usuário"
        />

        <div className={s.content}>
          <h1>Beatriz Teodoro</h1>
          <h2>Voluntário Ativo</h2>

          <p>
            Sou alguém que acredita no impacto das pequenas ações e na força da
            colaboração. Busco contribuir com projetos sociais que promovam
            desenvolvimento, inclusão e oportunidades reais para as pessoas.
          </p>

          <ul className={s.infoList}>
            <li>
              <FaMapMarkerAlt />
              Rio de Janeiro, RJ
            </li>
            <li>
              <FaEnvelope />
              bea.teodoro@hotmail.com
            </li>
            <li>
              <FaCalendarAlt />
              Membro desde Janeiro 2022
            </li>
          </ul>

          <ul className={s.tags}>
            <li>Educação</li>
            <li>Meio Ambiente</li>
            <li>Assistência Social</li>
            <li>Design</li>
          </ul>
        </div>
      </section>
    </main>
  );
};

export default Usuario;
