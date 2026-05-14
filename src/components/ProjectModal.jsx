const MODAL_DATA = {
  ant: {
    title: 'Designing global payment ecosystems',
    subtitle: 'Ant International',
    challenge:
      'Expanding digital payment capabilities across diverse, complex international markets.',
    outcome:
      'Designed omnichannel payment integrations for leading digital wallets. By analyzing intricate API documentation and end-to-end flows, I enabled four new payment channels across Southeast Asia. Moving beyond technical execution, I assessed the African and Korean payment landscapes, turning regulatory findings into actionable channel prioritization strategies that directly shaped regional expansion roadmaps.',
  },
  angola: {
    title: 'Driving data transformation for impact',
    subtitle: 'Angola Hunger Relief · 180DC',
    challenge: 'An organization hindered by inefficient data collection and reporting workflows.',
    outcome:
      'Led the end-to-end delivery of a complete data transformation strategy. I diagnosed critical data gaps and implemented a cohesive Google Workspace solution that streamlined collection, management, and reporting, ultimately boosting data efficiency by 95%.',
  },
  mcs: {
    title: 'Scaling community from zero to 300+',
    subtitle: 'Monash Consulting Society',
    challenge:
      'A lack of structured pathways for university students wanting to break into the consulting industry.',
    outcome:
      "Founded and grew the university's first student-led consulting society. I secured seed funding, built a 20-person committee, and launched the inaugural Stratify Pro Bono Consulting Program, partnering with top-tier firms to create a thriving 300+ member ecosystem.",
  },
  juris: {
    title: 'Empowering FinTech solutions',
    subtitle: 'JurisTech',
    challenge:
      'Bridging the gap between diverse stakeholder needs and concrete software development for a mobile app.',
    outcome:
      'Spearheaded a feature enhancement project as the product owner. I consolidated requirements from over 10 stakeholders into actionable user stories and executed comprehensive SQL validation tests, identifying and resolving system discrepancies to achieve a 90% client satisfaction rate upon rollout.',
  },
};

export default function ProjectModal({ projectId, onClose }) {
  if (!projectId) return null;
  const data = MODAL_DATA[projectId];
  if (!data) return null;

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button type="button" className="close-modal" onClick={onClose} aria-label="Close">
          ×
        </button>
        <p className="modal__subtitle">{data.subtitle}</p>
        <h2 id="modal-title" className="modal__title">
          {data.title}
        </h2>
        <p className="modal__label">The challenge</p>
        <p className="modal__body">{data.challenge}</p>
        <p className="modal__label">The outcome</p>
        <p className="modal__body">{data.outcome}</p>
      </div>
    </div>
  );
}
