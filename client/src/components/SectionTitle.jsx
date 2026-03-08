import { motion } from 'framer-motion';
import { fadeUp } from '../utils/animations';

const Motion = motion;

function SectionTitle({ eyebrow, title, description }) {
  return (
    <Motion.div
      className="section-title"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </Motion.div>
  );
}

export default SectionTitle;
