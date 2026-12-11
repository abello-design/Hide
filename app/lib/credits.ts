// HIDE end credits, from the list Adam pasted on Dec 11, 2026 (the film's own end credits).
// Notes for approval:
//  - "An PERPETUAL MOTION pictured" in the source read as "A Perpetual Motion picture" (as on the old site).
//  - "Title Design" is blank in the source, so it is left out.
//  - The old site listed "Post-Production Sound Mixer: Diego Candelma"; he is not in the end credits, so he is left out.
//  - "Kalet Ponce de Leon" in the source; the site's cast data spells it "León". Kept "León" for consistency.

export type Credit = { role: string; names: string[] };

export const TOP_BILLING: Credit[] = [
  { role: "Written and directed by", names: ["Alexander Bello"] },
  { role: "Producers", names: ["Alexa Swinton", "Saskia Sommer", "Alexander Bello"] },
  { role: "Executive Producer", names: ["Shaun Seneviratne"] },
  { role: "Executive Producer", names: ["Marla Evans"] },
  { role: "Director of Photography", names: ["Grant Bennett"] },
  { role: "Edited by", names: ["Alexander Bello"] },
  { role: "Music by", names: ["Ziv Bard"] },
  { role: "SFX Designer and Wardrobe Stylist", names: ["Simoné Chariell"] },
];

export const STARRING = ["Carla R Stewart", "Kamiré", "Ari Brand", "John Paul Berry", "Taylor Nicole Kaplan", "Kalet Ponce de León"];

export const CAST_CREDITS: Credit[] = [
  { role: "Aja Henry", names: ["Carla R Stewart"] },
  { role: "Sol Henry", names: ["Kamiré"] },
  { role: "Francis Hughes", names: ["Ari Brand"] },
  { role: "Patrick", names: ["John Paul Berry"] },
  { role: "Isla", names: ["Taylor Nicole Kaplan"] },
  { role: "Reid", names: ["Kalet Ponce de León"] },
  { role: "Waiter", names: ["Jonah Kim"] },
];

export const CREW: Credit[] = [
  { role: "Unit Production Manager", names: ["Saskia Sommer"] },
  { role: "Assistant Director", names: ["Alexa Swinton"] },
  { role: "Key SFX Makeup Artist", names: ["Simoné Chariell"] },
  { role: "Assistant Makeup Artists", names: ["Alexa Swinton", "Lila Fox"] },
  { role: "Food Stylist", names: ["Jonah Kim"] },
  { role: "Set Decorators", names: ["Perry Garon", "Marla Evans"] },
  { role: "Assistant Camera", names: ["Ari Dubner", "Jshaun Batt"] },
  { role: "Camera Operators", names: ["Ari Dubner", "Grant Bennett", "Christian Martins da Silva", "Alexander Bello"] },
  { role: "Key Grip", names: ["Gus Morgan"] },
  { role: "Production Sound Mixer", names: ["Sojourner Brown"] },
  { role: "Sound Assistants", names: ["Christian Martins da Silva", "Ryan Smith", "Jshaun Batt"] },
  { role: "Boom Operators", names: ["Sojourner Brown", "Christian Martins da Silva"] },
  { role: "Associate Producer", names: ["Lila Klinenberg"] },
  { role: "Production Assistant", names: ["Lila Fox"] },
  { role: "Pre-Production Associates", names: ["Will Stout", "Christian Conner"] },
];

export const SPECIAL_THANKS = [
  "Marla Evans", "Akil Bello", "Chloe Sommer", "Kirk Sommer", "Inna Swinton", "Rolfe Swinton", "Colette Bennett",
  "Daniel Bennett", "Victoria Kress and Osbrink Agency", "John Mara Jr and Mara Entertainment", "Anjali Moorthy",
  "Jennie Fleming", "Samantha Williams", "Shahadi Wright Joseph", "Christopher Jackson", "Pam Gold", "Scarlett Koons",
  "Juliet Lipman", "Todd and Tracey Dubner", "Whitman’s East Village",
];

export const KICKSTARTER: { tier: string; names: string[] }[] = [
  { tier: "The CEO", names: ["Jordan E Cooper", "Chloe Sommer"] },
  { tier: "The Manager", names: ["Jiming Liang", "Paula McDermott", "Latoya Allen", "Anne McCune", "Marjorie Troob", "Sdotello", "Caitlin Zaloom", "John Mara Jr.", "Sojo Brown", "Bree Sheahan"] },
  { tier: "The Intern", names: ["Jennifer Cannon", "Rona Talcott", "Akil Bello", "Rolfe Swinton", "Juliet Lipman"] },
  { tier: "The Cow", names: [
    "Darleen Gibbons", "Debi Cornwall", "Daniel O’Mahoney-Schwartz", "Gabby", "Ellen Maniatty", "Carolyn C Grey", "Emma Poslusny",
    "Abby Lindsay", "Helena Stark", "Danielle Klinenberg", "Farah Salem", "Carrie Blank", "Adam Bello", "Leon Kokorev", "Lilah Glassman",
    "Erin Rudes", "Aarav Dalal", "Horror Bricks", "TJ Norris", "Hudson Rabatin", "Shyli Ginor", "Annie", "James", "Lulu", "Lyla",
  ] },
];
