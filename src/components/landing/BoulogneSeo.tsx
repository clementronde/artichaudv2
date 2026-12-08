// Bloc local de la landing Boulogne-Billancourt, rendu dans MetierLanding (même mise en page que VilleSeo) :
// studio à distance, référencement local à Boulogne et FAQ. Le studio n'est plus à Boulogne : rien ici ne doit
// laisser croire à une adresse sur place.

export const boulogneFaq = [
  {
    q: "Combien coûte un site internet pour une entreprise de Boulogne-Billancourt ?",
    a: "Le site web est à 1 500 € et le pack complet (logo, mini-charte et site vitrine) à 2 000 €, à prix fixe et en ligne en 7 jours ouvrés. L'identité graphique seule est à 1 000 €.",
  },
  {
    q: "Combien de temps faut-il pour créer mon site ?",
    a: "7 jours ouvrés pour le site web et le pack complet, de l'appel découverte à la mise en ligne.",
  },
  {
    q: "Mon site sera-t-il visible sur Google à Boulogne ?",
    a: "C'est la priorité. Chaque site est structuré pour le référencement (titres, vitesse, données structurées), avec le nom de la ville et le code postal là où Google les attend. On vous aide aussi à soigner votre fiche Google Business Profile, qui fait ressortir les recherches « votre métier + Boulogne ».",
  },
  {
    q: "Où est situé le studio ?",
    a: "Artichaud Studio a été installé rue d'Aguesseau, à Boulogne-Billancourt. Il est aujourd'hui à La Baule-Escoublac, en Loire-Atlantique, et travaille à distance avec des entreprises de toute la France, en visio et par téléphone.",
  },
  {
    q: "Comment se passe un projet à distance ?",
    a: "Un appel découverte de 30 minutes, gratuit et sans engagement, puis la maquette présentée en visio, vos retours, et la mise en ligne. Une prise en main est incluse pour que vous puissiez modifier le site vous-même.",
  },
  {
    q: "Dois-je payer un abonnement ?",
    a: "Non, vous payez le site une fois, au prix annoncé. La maintenance et le suivi du référencement sont proposés en option, au mois, si vous le souhaitez.",
  },
];

const localSeo = [
  {
    title: "Votre fiche Google",
    text: "Sur « restaurant Boulogne » ou « plombier 92100 », Google affiche d'abord une carte : c'est votre fiche Google qui y apparaît. On aligne le site sur elle : même adresse, même téléphone, mêmes horaires.",
  },
  {
    title: "Boulogne, Boulogne-Billancourt, 92100",
    text: "Vos clients tapent les trois. On les place dans les titres, les textes et le pied de page, pour que Google ne vous confonde pas avec Boulogne-sur-Mer.",
  },
  {
    title: "Les communes voisines",
    text: "Vous travaillez aussi à Issy-les-Moulineaux, Sèvres, Saint-Cloud ou dans le 16e ? Présentez votre zone d'intervention sur une vraie page, plutôt qu'en liste de villes dans le pied de page.",
  },
  {
    title: "Les avis",
    text: "Les avis comptent dans le classement de la carte. Demandez-en un à chaque client satisfait, et répondez à tous.",
  },
];

export default function BoulogneSeo() {
  return (
    <div className="flex flex-col gap-24 md:gap-[150px] text-[#30041b]">
      {/* STUDIO À DISTANCE */}
      <section data-reveal-group className="grid grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-5 md:px-10">
        <div data-reveal="up" className="flex flex-col gap-[14px] md:col-span-4">
          <p className="text-[16px]">Boulogne-Billancourt · 92</p>
          <h2 className="text-[32px] md:text-[40px] leading-[1.2]">Votre site internet à Boulogne-Billancourt</h2>
        </div>
        <div className="flex flex-col gap-6 text-[18px] md:col-span-7 md:col-start-6 md:text-[22px] leading-[1.4]">
          <p data-reveal="up">
            Artichaud Studio a été installé à Boulogne-Billancourt. Il travaille aujourd&apos;hui à distance : appel découverte, maquette et mise en ligne se font en visio, avec les mêmes interlocuteurs du début à la fin.
          </p>
          <p data-reveal="up">
            Pour votre référencement, ça ne change rien : être trouvé à Boulogne dépend de votre site et de votre fiche Google, pas de l&apos;adresse de votre prestataire.
          </p>
        </div>
      </section>

      {/* RÉFÉRENCEMENT LOCAL */}
      <section data-reveal-group className="flex flex-col gap-[50px] px-6 md:px-10">
        <div data-reveal="up" className="flex max-w-[760px] flex-col gap-[14px]">
          <p className="text-[16px]">Référencement local</p>
          <h2 className="text-[32px] md:text-[40px] leading-[1.2]">Être trouvé sur Google à Boulogne</h2>
        </div>
        <div className="grid grid-cols-1 gap-[5px] md:grid-cols-2">
          {localSeo.map((item, i) => (
            <div
              key={item.title}
              data-reveal="card"
              className={`flex flex-col gap-4 px-[36px] py-[32px] ${i === 1 || i === 2 ? "bg-[#30041b] text-white" : "bg-[#f2f2f2]"}`}
            >
              <h3 className="text-[22px] font-medium">{item.title}</h3>
              <p className="text-[16px] leading-[1.5]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section data-reveal-group className="grid grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-5 md:px-10">
        <div data-reveal="up" className="flex flex-col gap-[14px] md:col-span-4">
          <p className="text-[16px]">Questions fréquentes</p>
          <h2 className="text-[32px] md:text-[40px] leading-[1.2]">Votre site à Boulogne en questions</h2>
        </div>
        <div className="flex flex-col md:col-span-7 md:col-start-6">
          {boulogneFaq.map((item) => (
            <details key={item.q} data-reveal="up" className="group border-b border-[#30041b]/20 py-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] md:text-[22px]">
                <h3>{item.q}</h3>
                <span aria-hidden className="text-[28px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="pt-4 text-[16px] leading-[1.5] text-[#30041b]/75">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
