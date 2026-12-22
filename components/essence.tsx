import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento com leveza", detail: "Estratégia e acompanhamento para emagrecer sem terrorismo nutricional e sem viver de dieta em dieta.", Icon: MotionIcon },
  { title: "Rotina e vida real", detail: "Um plano que cabe na sua rotina, no seu prato e na sua vida real — não o contrário.", Icon: LeafIcon },
  { title: "Relação com a comida", detail: "Menos culpa e perfeição, mais constância: suas exceções não definem os seus resultados.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Sem culpa,<br />com <em>constância.</em></h2>
          <p className={styles.note} data-reveal>A proposta é uma alimentação que faz sentido para a sua rotina, sem culpa, sem terrorismo e sem abrir mão da vida para cuidar da saúde.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
