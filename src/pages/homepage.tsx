import { FC } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  HeartPulse,
  Layers,
  MousePointer2,
  Plus,
  Stethoscope,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import DnaViewer from "../Components/dna";
import MilestoneBox from "../Components/box";
import DoctorCard from "../Components/doctorCard";
import ReviewCard from "../Components/reviewCard";

interface Milestone {
  value: string;
  name: string;
  icon: LucideIcon;
}

const milestones: Milestone[] = [
  { value: "95%", name: "Client Satisfaction", icon: HeartPulse },
  { value: "1000+", name: "Patients Served", icon: Users },
  { value: "500+", name: "Doctors Onboarded", icon: Stethoscope },
  { value: "10+", name: "Specialties Covered", icon: Layers },
];

const DocDetail = [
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

const reviews = [
  {
    name: "John Doe",
    review:
      "The service was excellent! Dr. Sarah Wilson was very professional and attentive.",
    rating: 5,
    doctor: "Dr. Sarah Wilson",
  },
  {
    name: "Jane Smith",
    review:
      "I had a great experience. Dr. Michael Chen was friendly and the process was smooth.",
    rating: 4,
    doctor: "Dr. Michael Chen",
  },
  {
    name: "Emily Johnson",
    review:
      "The consultation with Dr. James Anderson was informative and helpful. I would definitely recommend it.",
    rating: 5,
    doctor: "Dr. James Anderson",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      ease: "easeOut",
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut",
    },
  },
};

const Homepage: FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero" aria-labelledby="hero-title">
        <span className="hero__grid" aria-hidden="true" />
        <span className="hero__glow hero__glow--one" aria-hidden="true" />
        <span className="hero__glow hero__glow--two" aria-hidden="true" />

        <div className="mp-container hero__inner">
          <motion.div
            className="hero__copy"
            variants={containerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="show"
          >
            <motion.span className="hero__eyebrow" variants={textVariants}>
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              Your Health, Our Priority
            </motion.span>

            <motion.h1 id="hero-title" className="hero__title" variants={textVariants}>
              <span className="hero__title-intro">Welcome to</span>
              <span className="hero__title-brand">
                <span className="hero__title-mark" aria-hidden="true">
                  <Plus className="hero__title-plus" strokeWidth={3.2} />
                </span>
                MedPlus
              </span>
            </motion.h1>

            <motion.p className="hero__lead" variants={textVariants}>
              Connecting Patients and Doctors
            </motion.p>
            <motion.p className="hero__text" variants={textVariants}>
              Book Appointments, Access Medical Records, and More!
            </motion.p>

            <motion.div className="hero__actions" variants={textVariants}>
              <Link to="/doctors" className="mp-btn mp-btn--light">
                Find a Doctor
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/signup" className="mp-btn mp-btn--ghost">
                Join MedPlus
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          >
            <div className="hero__stage">
              <DnaViewer />
              <span className="hero__hint">
                <MousePointer2 size={14} aria-hidden="true" />
                <span className="hero__hint-desktop">Drag to explore</span>
                <span className="hero__hint-touch">Interactive 3D preview</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MILESTONES SECTION */}
      <section id="milestones" className="milestones" aria-labelledby="milestones-title">
        <div className="mp-container">
          <h2 id="milestones-title" className="section-title">
            Milestones That Define Us.
          </h2>
          <div className="milestones__grid">
            {milestones.map((milestone) => (
              <MilestoneBox
                key={milestone.name}
                value={milestone.value}
                name={milestone.name}
                icon={milestone.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS SECTION */}
      <section className="doctors" aria-labelledby="doctors-title">
        <div className="mp-container">
          <div className="section-heading--center">
            <h2 id="doctors-title" className="section-title">
              Top Rated Doctors
            </h2>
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

          <div className="doctors__cta">
            <Link to="/doctors" className="mp-btn mp-btn--primary">
              View All Doctors
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="reviews" aria-labelledby="reviews-title">
        <div className="mp-container">
          <h2 id="reviews-title" className="section-title">
            What Our Patients Say
          </h2>
          <div className="section-ornament" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="reviews__viewport">
          <div className="reviews__track">
            {[0, 1, 2].map((groupIndex) => (
              <div
                className="reviews__group"
                key={groupIndex}
                aria-hidden={groupIndex > 0 ? true : undefined}
              >
                {reviews.map((review) => (
                  <div className="review-item" key={`${groupIndex}-${review.name}`}>
                    <ReviewCard
                      name={review.name}
                      review={review.review}
                      rating={review.rating}
                      doctor={review.doctor}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
