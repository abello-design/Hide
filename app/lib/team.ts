/*
 * The Team section (after the Credits). Roles are from the end credits.
 * Bios: Alexander's is his own, from the production notes. Alexa's and Saskia's are still needed:
 * paste them in as written by them (leave "" until then and nothing shows).
 * Photos: drop a portrait into public/team/ named after the slug (alexander-bello.jpg, alexa-swinton.jpg,
 * saskia-sommer.jpg; .jpg, .png or .webp) and it appears automatically.
 */
export type TeamMember = { slug: string; name: string; roles: string; bio: string };

export const TEAM: TeamMember[] = [
  {
    slug: "alexander-bello",
    name: "Alexander Bello",
    roles: "Writer · Director · Editor · Producer",
    bio: "Alexander Bello is an American filmmaker and actor, best known for his work on Broadway, TV, and film. He has been profiled in The New York Times and won a Sundance Award in 2023 alongside the cast of “Theater Camp”. “Hide” is his directorial debut as an independent filmmaker, and he is honored to be joining the new wave of Gen Z voices in horror.",
  },
  { slug: "alexa-swinton", name: "Alexa Swinton", roles: "Producer · Assistant Director", bio: "" },
  { slug: "saskia-sommer", name: "Saskia Sommer", roles: "Producer · Unit Production Manager", bio: "" },
];
