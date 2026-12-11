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
    // DRAFT BIO: written from her public credits (Alliance Theatre, IBDB, IMDb). Needs Carla's or Adam's approval.
    bio: "Carla R. Stewart is a Chicago-born actor and singer. On Broadway she was part of the original companies of the 2015 revival of The Color Purple and Tina: The Tina Turner Musical, and on tour she played Shug Avery in The Color Purple and Gran Georgeanna in Tina. On screen, she has appeared in FBI, Run the World, and Power Book III: Raising Kanan.",
  },
  { slug: "kamire",               character: "Sol Henry",        actor: "Kamiré",               frame: "/cast-frames/sol.jpg", photo: "/cast/kamire.png"               },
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
    bio: "John Paul Berry is an actor, director, and writer based in New York City. A recent graduate of Carnegie Mellon University's School of Drama, he is drawn to productions that tell stories of resistance and imagine bold new futures. He can next be seen in the upcoming film Between Us and the River.",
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
    bio: "Kalet Ponce de León is a first-generation Mexican-American actor based in Brooklyn, New York. Currently training at the William Esper Studio, he pursues work that is truthful, emotionally grounded, and deeply curious about what it means to be human. That curiosity extends into writing, music, and visual storytelling — each discipline informing the way he inhabits a role. Kalet brings empathy and quiet intensity to every project, with the hope of spending a career telling stories that resonate across cultures and generations.",
  },
];
