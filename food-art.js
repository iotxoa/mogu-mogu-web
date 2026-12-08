export const foodByDay = [
  ['pancakes', 'cheese', 'donburi', 'pumpkin'],
  ['eggSandwich', 'compote', 'spinachRice', 'noodleSoup'],
  ['compote', 'compote', 'curry', 'onigiri'],
  ['cheeseSandwich', 'pancakes', 'yakisoba', 'nimono'],
  ['pancakes', 'pancakes', 'aubergine', 'okayu'],
  ['pancakes', 'yogurt', 'chahan', 'okonomiyaki'],
  ['compote', 'cheese', 'curry', 'tofuSoup']
];

export function foodIllustration(name) {
  return '<img class="food-illustration airbrush" src="./artwork/' +
    name + '-airbrush.webp" width="960" height="720" alt="">';
}
