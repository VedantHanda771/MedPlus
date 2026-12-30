import type { FC } from "react";
import { Stethoscope } from "lucide-react";

interface DoctorDetails {
  name: string;
  description: string;
  imageUrl: string;
  specialty: string;
}

const DoctorCard: FC<DoctorDetails> = ({ name, description, imageUrl, specialty }) => {
  return (
    <article className="doctor-card">
      <div className="doctor-card__media">
        <img src={imageUrl} alt={`Portrait of ${name}`} loading="lazy" decoding="async" />
        <span className="doctor-card__badge">
          <Stethoscope size={13} aria-hidden="true" />
          {specialty}
        </span>
      </div>

      <div className="doctor-card__body">
        <h3 className="doctor-card__name">{name}</h3>
        <p className="doctor-card__description">{description}</p>
      </div>
    </article>
  );
};

export default DoctorCard;
