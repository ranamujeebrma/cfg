import { beautiful } from './beautiful';
import { calligraphy } from './calligraphy';
import { copyPaste } from './copy-paste';
import { cute } from './cute';
import { fancy } from './fancy';
import { feminine } from './feminine';
import { gangster } from './gangster';
import { handwriting } from './handwriting';
import { instagram } from './instagram';
import { tattoo } from './tattoo';
import { thin } from './thin';
import { discord } from './discord';
import { facebook } from './facebook';
import { freeFire } from './free-fire';
import { minecraft } from './minecraft';
import { pinterest } from './pinterest';
import { pubg } from './pubg';
import { reddit } from './reddit';
import { roblox } from './roblox';
import { tiktok } from './tiktok';
import { whatsapp } from './whatsapp';
import { cards } from './cards';
import { birthday } from './birthday-card';
import { wedding } from './wedding-card';
import { anniversary } from './anniversary-card';
import { newYear } from './new-year-card';
import { eid } from './eid-card';
import { christmas } from './christmas-card';
import { valentine } from './valentine-card';
import { thankYou } from './thank-you-card';
import { invitation } from './invitation-card';
import type { Group, Tool } from './types';

/** Every tool, in the order the tool lists show them. */
export const tools: Tool[] = [
  tattoo,
  beautiful,
  fancy,
  copyPaste,
  calligraphy,
  handwriting,
  gangster,
  cute,
  feminine,
  thin,
  cards,
  birthday,
  wedding,
  anniversary,
  newYear,
  eid,
  christmas,
  valentine,
  thankYou,
  invitation,
  instagram,
  tiktok,
  discord,
  whatsapp,
  pinterest,
  facebook,
  reddit,
  roblox,
  pubg,
  freeFire,
  minecraft,
];
export const toolAt = (path: string) => tools.find((tool) => tool.path === path)!;
export const toolUrl = (path: string) => `/${path}/`;
/** The tools of each group, in the order of the list above. */
export const groups = (['style', 'card', 'social', 'game'] as Group[]).map((id) => ({
  id,
  tools: tools.filter(({ group }) => group === id),
}));
