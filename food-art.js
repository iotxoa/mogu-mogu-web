export const foodByDay = [
  ['pancakes', 'cheese', 'donburi', 'pumpkin'],
  ['eggSandwich', 'compote', 'donburi', 'pumpkin'],
  ['compote', 'compote', 'curry', 'spinachRice'],
  ['cheeseSandwich', 'pancakes', 'yakisoba', 'noodleSoup'],
  ['pancakes', 'pancakes', 'aubergine', 'okayu'],
  ['pancakes', 'yogurt', 'onigiri', 'chahan'],
  ['compote', 'cheese', 'curry', 'tofuSoup']
];

export function foodIllustration(name) {
  return '<img class="food-illustration airbrush" src="./artwork/' +
    name + '-airbrush.webp" width="960" height="720" alt="">';
}
