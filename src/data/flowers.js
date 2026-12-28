const c = { red:'#d62f4b', pink:'#f28cab', white:'#fdfdfd', yellow:'#f8c630', purple:'#9563bd', orange:'#f2893a', blue:'#7f9fe0' }
// [name, emoji, category, colours, meaning, occasions]
const rows = [
  ['Rose','🌹','Romantic','red pink white yellow','Love and affection','Anniversary, Birthday'],
  ['Sunflower','🌻','Cheerful','yellow','Happiness and positivity','Friendship, Congratulations'],
  ['Tulip','🌷','Classic','pink red yellow purple white','Perfect love','Anniversary, Thank You'],
  ['Lily','⚜️','Elegant','white pink orange','Purity and elegance','Congratulations'],
  ['Daisy','🌼','Cheerful','white yellow pink','Innocence and friendship','Friendship, Just Because'],
  ['Orchid','🌺','Elegant','purple white pink','Beauty and strength','Congratulations, Birthday'],
  ['Peony','🏵️','Romantic','pink white red','Prosperity and romance','Anniversary'],
  ['Lavender','🪻','Elegant','purple blue','Calmness and devotion','Thank You, Get Well Soon'],
  ['Carnation','💮','Classic','red pink white','Admiration','Thank You, Birthday'],
  ['Hydrangea','💠','Classic','blue purple pink white','Gratitude','Thank You'],
  ['Lotus','🪷','Elegant','pink white','Fresh beginnings','Congratulations'],
  ["Baby's Breath",'❄️','Romantic','white pink','Everlasting love','Anniversary, Just Because'],
  ['Gerbera','🌞','Cheerful','orange red yellow pink','Joy','Birthday, Get Well Soon'],
  ['Cherry Blossom','🌸','Romantic','pink white','Renewal','Friendship, Just Because'],
]
export const colourHex = c
export const flowers = rows.map(([name, emoji, category, colours, meaning, occasions]) =>
  ({ id: name, name, emoji, category, colours: colours.split(' '), meaning, occasions }))
export const wraps = { 'Classic cream':'#f1e2c4', 'Pastel pink':'#f6c9d6', Lavender:'#d9cdf0', 'Sage green':'#a9bf9b', 'Butter yellow':'#fbe9a6', 'Kraft paper':'#c39b6c' }
export const ribbons = { 'Pink satin':'#e76f9b', 'Red satin':'#c4243c', 'White satin':'#ffffff', Gold:'#d4a934', Lavender:'#9c83cf', 'Sage green':'#6f8f62' }
export const styles = ['Classic Round','Romantic','Wildflower','Minimalist','Elegant']
