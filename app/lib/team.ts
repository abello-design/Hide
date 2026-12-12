/*
 * The Team section (before the Credits). Roles are from the end credits.
 * Bios: as written in Alex's "Hide Info" doc ("wokr" typo in Alexander's fixed to "work").
 * Separate paragraphs with a blank line (\n\n).
 * Photos: drop a portrait into public/team/ named after the slug (alexander-bello.jpg, alexa-swinton.jpg,
 * saskia-sommer.jpg; .jpg, .png or .webp) and it appears automatically.
 */
export type TeamMember = { slug: string; name: string; roles: string; bio: string };

export const TEAM: TeamMember[] = [
  {
    slug: "alexander-bello",
    name: "Alexander Bello",
    roles: "Writer · Director · Editor · Producer",
    bio: "Alexander Bello is a filmmaker and actor known for his work on both screen and stage. His work includes performances in the films Theater Camp, John Mulaney and the Sack Lunch Bunch, and television series And Just Like That... and Dexter: Resurrection, as well as his numerous Broadway appearances. In 2023, Bello won the Sundance Film Festival U.S. Dramatic Award for Best Ensemble Cast alongside his co-stars in Theater Camp. Hide marks Bello’s debut as an independent short filmmaker.",
  },
  {
    slug: "alexa-swinton",
    name: "Alexa Swinton",
    roles: "Producer · Assistant Director",
    bio: "Alexa Swinton is an actress and producer known for her work in film and television across the past decade. Swinton’s television include roles on And Just Like That…, Billions, and Emergence, while her film credits include Bradley Cooper’s Maestro, Marvel’s Thunderbolts*, and most recently Tony Gilroy’s Behemoth!, for which she was nominated for the Critics Choice Award for Performance by a Young Actor/Actress. Hide marks Swinton’s producerial debut, as she and Bello have been close personal friends since meeting on the set of And Just Like That… season one.",
  },
  {
    slug: "saskia-sommer",
    name: "Saskia Sommer",
    roles: "Producer · Unit Production Manager",
    bio: "Saskia Sommer is a writer and filmmaker originally from Los Angeles and later New York City. Her writing has appeared in national anthologies and her films at Fieldston Film at Lincoln Center. From serving in mayoral and senate offices to presenting policy to state department officials, Saskia is deeply interested in how best to enact positive change. Filmmaking, and the stories contained within, helps her understand who we are as humans, what we owe each other, and how we can collectively influence the world. Saskia presently resides in Providence, Rhode Island where she produces for Brown Motion Pictures.",
  },
];
