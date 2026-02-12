import { FaGithub, FaLinkedin } from "react-icons/fa"
import s from './footer.module.scss'

const Footer = () => {
  return (
    <footer className={s.footer}>
      <p>
        © 2025 Vai na Web & Empower. Todos os direitos reservados.
        Projeto destinado exclusivamente a fins educativos.
      </p>

      <div className={s.social}>
        <a
          href="https://github.com/BeaTeodoro"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/beatrizateodoro/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
      </div>
    </footer>
  )
}

export default Footer
