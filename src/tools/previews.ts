/** How each tool is pictured in the tool lists: its own lettering, on its own kind of ground. */
export interface Preview {
  id: string;
  font?: string;
  uni?: string;
  left?: string;
  right?: string;
}
export const previews: Record<string, Preview> = {
  'cursive-tattoo-font-generator': { id: 'tattoo', font: 'Alex Brush' },
  'beautiful-cursive-font-generator': { id: 'beautiful', font: 'Pinyon Script' },
  'fancy-cursive-font-generator': { id: 'fancy', uni: 'bold', left: '꧁ ', right: ' ꧂' },
  'cursive-font-copy-and-paste': { id: 'copypaste', uni: 'bold' },
  'cursive-calligraphy-font-generator': { id: 'calligraphy', font: 'Tangerine' },
  'cursive-handwriting-font-generator': { id: 'handwriting', font: 'Homemade Apple' },
  'gangster-cursive-font-generator': { id: 'gangster', font: 'Lobster' },
  'instagram-cursive-font-generator': { id: 'instagram', uni: 'bold' },
  'cute-cursive-font-generator': { id: 'cute', font: 'Pacifico' },
  'cursive-tattoo-font-generator/feminine': { id: 'feminine', font: 'Allura' },
  'cursive-tattoo-font-generator/thin': { id: 'thin', font: 'Sacramento' },
  'cursive-fonts-for-tiktok': { id: 'tiktok', uni: 'bold' },
  'cursive-fonts-for-discord': { id: 'discord', uni: 'bold', left: '🌸│' },
  'cursive-fonts-for-whatsapp': { id: 'whatsapp', uni: 'bold' },
  'cursive-fonts-for-pinterest': { id: 'pinterest', font: 'Parisienne' },
  'cursive-fonts-for-facebook': { id: 'facebook', uni: 'bold' },
  'cursive-fonts-for-reddit': { id: 'reddit', uni: 'bold' },
  'cursive-fonts-for-roblox': { id: 'roblox', font: 'Lobster' },
  'cursive-fonts-for-pubg': { id: 'pubg', uni: 'bold', left: '乡', right: 'ツ' },
  'cursive-fonts-for-free-fire': { id: 'freefire', uni: 'bold', left: '亗' },
  'cursive-fonts-for-minecraft': { id: 'minecraft', font: 'VT323' },
  'card-generator': { id: 'cards', font: 'Great Vibes' },
  'birthday-card-generator': { id: 'birthday', font: 'Pacifico' },
  'wedding-card-generator': { id: 'wedding', font: 'Pinyon Script', right: ' & James' },
  'anniversary-card-generator': { id: 'anniversary', font: 'Great Vibes' },
  'new-year-card-generator': { id: 'newyear', font: 'Yellowtail' },
  'eid-card-generator': { id: 'eid', font: 'Alex Brush' },
  'christmas-card-generator': { id: 'christmas', font: 'Lobster' },
  'valentine-card-generator': { id: 'valentine', font: 'Dancing Script' },
  'thank-you-card-generator': { id: 'thankyou', font: 'Parisienne' },
  'invitation-card-generator': { id: 'invitation', font: 'Italianno' },
};
