export type CastMember = {
  slug: string;
  character: string;
  actor: string;
  photo: string;
  frame: string; // the character in the film (3:2 still)
  bio?: string;
};

export const CAST: CastMember[] = [
  {
    slug: "carla-r-stewart",
    character: "Aja Henry",
    actor: "Carla R Stewart",
    frame: "/cast-frames/aja.jpg", photo: "/cast/carla-r-stewart.png",
    // Bio as written in Alex's "Hide Info" doc.
    bio: "Carla R Stewart is a proud native of Chicago, Illinois. She’s an AMDA NY graduate. Stewart has Original Broadway Cast credits for Tina, the Tina Turner Musical and The Color Purple revival, awarded a Tony for Best Revival, a Grammy, and an Emmy Award for Best Performance on a Daytime Television Show. Other credits include 1st national tours: Ghost-Oda Mae Brown, The Color Purple - Shug Avery, and Tina, The Tina Turner Musical - Gran Georgeanna. Television appearances: FBI, Wu Tang: An American Saga, Run The World, and Raising Kanan.",
  },
  {
    slug: "kamire",
    character: "Sol Henry",
    actor: "Kamiré",
    frame: "/cast-frames/sol.jpg",
    photo: "/cast/kamire.png",
    // Bio as written in Alex's "Hide Info" doc.
    bio: "Born in Texas and raised in Nairobi, Kenya, Kamiré is a Kenyan-American actor based in New York City, working across film, television, and theatre. He earned a B.A. in Theatre from Fordham University and has appeared in NBC’s Law & Order, the upcoming A24 series Superfakes, and several independent films.\n\nKamiré discovered acting in middle school after his English teacher, who also taught drama, encouraged him to pursue performing. In addition to acting, he has modeled for i-D magazine, boutique jewelry designers, and independent fashion brands featured in British GQ. Outside of his creative work, he enjoys playing soccer, cooking new recipes, and spending far too much time at the movies as an AMC A-List member.",
  },
  {
    slug: "ari-brand",
    character: "Francis Hughes",
    actor: "Ari Brand",
    frame: "/cast-frames/francis.jpg", photo: "/cast/ari-brand.png",
    // DRAFT BIO: written from his public credits (Geffen Playhouse, BroadwayWorld, IMDb). Needs Ari's or Adam's approval.
    bio: "Ari Brand is an actor, musician, and writer from New York City. His stage work includes Broadway's Neil Simon plays under director David Cromer, Prayer for the French Republic, and the title role in My Name Is Asher Lev Off-Broadway. On screen, he has appeared in Fosse/Verdon, The Marvelous Mrs. Maisel, The Other Two, Blue Bloods, and FBI: International.",
  },
  {
    slug: "john-paul-berry",
    character: "Patrick",
    actor: "John Paul Berry",
    frame: "/cast-frames/patrick.jpg", photo: "/cast/john-paul-berry.jpeg",
    // Bio as written in Alex's "Hide Info" doc.
    bio: "John Paul Berry is an actor, director and writer based out of New York City. A recent graduate of Carnegie Mellon University’s Drama School, he is excited to be a part of productions that tell stories of resistance and bold new futures. You can find him in the upcoming film Between Us and the River.",
  },
  {
    slug: "taylor-nicole-kaplan",
    character: "Isla",
    actor: "Taylor Nicole Kaplan",
    frame: "/cast-frames/isla.jpg", photo: "/cast/taylor-nicole-kaplan.png",
    // DRAFT BIO: written from her public credits (IMDb, TMDB). Needs Taylor's or Adam's approval.
    bio: "Taylor Nicole Kaplan is an actor, singer, and dancer. She voiced Molly in seasons five and six of Nickelodeon's Bubble Guppies, performed in Annie alongside Andrea McArdle, and appeared in a Capital One commercial with Taylor Swift. On screen, she can also be seen in Echo Valley, and she has worked extensively in regional theatre and dance.",
  },
  {
    slug: "kalet-ponce-de-leon",
    character: "Reid",
    actor: "Kalet Ponce de León",
    frame: "/cast-frames/reid.jpg", photo: "/cast/kalet-ponce-de-leon.png",
    // Bio as written in Alex's "Hide Info" doc.
    bio: "Kalet Ponce de León is a first-generation Mexican-American actor based in Brooklyn, New York. Currently training at the William Esper Studio, Kalet is committed to pursuing truthful, emotionally grounded work that explores what it means to be human. His curiosity extends beyond acting into writing, music, and visual storytelling, each enriching the way he approaches a role. Believing that great stories help us better understand ourselves and one another, Kalet brings empathy and quiet intensity to every project. He hopes to spend a lifetime telling stories that resonate across cultures and generations.",
  },
];
