import type { FC } from "react";
import DoctorCard from "../Components/doctorCard";

type Doctor = {
  name: string;
  description: string;
  imageUrl: string;
  specialty: string;
};

const DocDetail: Doctor[] = [
  {
    name: "Dr. John Doe",
    description:
      "Expert cardiologist with over 15 years of experience in treating heart conditions",
    imageUrl:
      "https://cdn.prod.website-files.com/6759a39683657b8e1facb4b9/6759a39683657b8e1facb7c4_Team%20Image%206.webp",
    specialty: "Cardiology",
  },
  {
    name: "Dr. Jane Smith",
    description:
      "Specialized in treating skin conditions with advanced dermatological procedures",
    imageUrl:
      "https://cdn.prod.website-files.com/6759a39683657b8e1facb4b9/6759a39683657b8e1facb7b0_Team%20Image%203.webp",
    specialty: "Dermatology",
  },
  {
    name: "Dr. Emily Johnson",
    description:
      "Compassionate pediatrician dedicated to childrens health and development",
    imageUrl:
      "https://cdn.prod.website-files.com/6759a39683657b8e1facb4b9/6759a39683657b8e1facb7b1_Team%20Image%204.webp",
    specialty: "Pediatrics",
  },
];

const Doctors: FC = () => {
  return (
    <section className="doctors-page" aria-labelledby="doctors-page-title">
      <div className="mp-container">
        <div className="section-heading--center">
          <h1 id="doctors-page-title" className="section-title">
            Our Best Doctors
          </h1>
          <div className="section-ornament" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="doctors-grid">
          {DocDetail.map((doc) => (
            <DoctorCard
              key={doc.name}
              name={doc.name}
              description={doc.description}
              imageUrl={doc.imageUrl}
              specialty={doc.specialty}
            />
          ))}
        </div>

        <div className="doctors-page__more">
          <div className="section-ornament" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <h2>Other Doctors You May Like</h2>
        </div>
      </div>
    </section>
  );
};

export default Doctors;
