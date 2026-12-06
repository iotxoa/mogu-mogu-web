export const foodByDay = [
  ['pancakes', 'cheese', 'donburi', 'pumpkin'],
  ['eggSandwich', 'yogurt', 'spinachRice', 'noodleSoup'],
  ['compote', 'eggToast', 'curry', 'onigiri'],
  ['cheeseSandwich', 'porridge', 'yakisoba', 'nimono'],
  ['pancakes', 'cheese', 'aubergine', 'okayu'],
  ['pancakes', 'yogurt', 'chahan', 'okonomiyaki'],
  ['compote', 'cheese', 'curry', 'tofuSoup']
];

export function foodIllustration(name) {
  return '<img class="food-illustration airbrush" src="./artwork/' +
    name + '-airbrush.webp" width="960" height="720" alt="">';
}
