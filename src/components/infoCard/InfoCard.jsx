import Swal from 'sweetalert2';
import s from "./infoCard.module.scss";


const InfoCard = (props) => {
  const mostrarAlert = () => {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      }
    });

    let mensagem = "Ação realizada com sucesso";

    if (props.tipo === "doacao") {
      mensagem = "Doação realizada com sucesso";
    } else if (props.tipo === "inscricao") {
      mensagem = "Inscrição realizada com sucesso";
    }


    Toast.fire({
      icon: "success",
      title: mensagem
    });
  };

  return (
    <article className={s.article}>
      <img src={props.img} alt={props.alt} />
      <h2>{props.subtitulo}</h2>
      <p>{props.paragrafo}</p>
      <p>{props.segParagrafo}</p>
      <button onClick={mostrarAlert}>{props.textoBotao}</button>
    </article>
  )
}

export default InfoCard