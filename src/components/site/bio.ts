/**
 * Manon's biography, in her own words (FR) with a faithful English version.
 * Shared by the desktop "À propos" section and the mobile home screen so the
 * two never drift apart. Non-breaking spaces ( ) keep French punctuation
 * (« », :) from wrapping onto its own line.
 */
export const BIO_PARAGRAPHS: { fr: string; en: string }[] = [
  {
    fr: "Je suis née aux Cèdres en 1965. Artiste peintre autodidacte, le dessin a toujours été ma première passion et demeure au cœur de mon processus de création.",
    en: "I was born in Les Cèdres in 1965. I am a self-taught painter, and drawing has always been my first passion; it remains at the heart of my creative process.",
  },
  {
    fr: "Après des études en arts plastiques, j'ai travaillé quelques années dans le domaine de l'imprimerie, plus particulièrement en sérigraphie sur différents supports : vêtements, articles promotionnels et même des planches à neige. Cette expérience m'a permis d'explorer différents médiums, mais c'est la peinture acrylique que je privilégie aujourd'hui.",
    en: "After studying visual arts, I spent a few years working in printing, mostly screen printing on all kinds of surfaces: clothing, promotional items and even snowboards. That experience let me explore many different mediums, but acrylic paint is the one I favour today.",
  },
  {
    fr: "Je nourris ma créativité à travers mes lectures, les gens qui m'entourent et certaines rencontres qui éveillent mon imagination.",
    en: "I feed my creativity through my reading, the people around me and certain encounters that awaken my imagination.",
  },
  {
    fr: "Le corps féminin occupe une place particulière dans mon univers artistique. Je suis fascinée par l'état d'âme du sujet, sa beauté, sa sensualité, sa force et sa vulnérabilité.",
    en: "The female body holds a special place in my artistic world. I am fascinated by the subject's state of mind, her beauty, her sensuality, her strength and her vulnerability.",
  },
];

export const BIO_QUOTE = {
  fr: "« Peindre dans ce monde bruyant, c'est s'offrir des moments de silence. »",
  en: "“To paint in this noisy world is to give yourself moments of silence.”",
};

/** Plain-text bio (FR), e.g. for the admin content preview. */
export const BIO_TEXT_FR = BIO_PARAGRAPHS.map((p) => p.fr).join("\n\n");
