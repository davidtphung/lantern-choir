export const seasons = [
  {
    name: 'Hope',
    night: '#050920',
    haze: '#465d9b',
    light: '#ffc582',
    pitches: [146.83, 220, 293.66, 329.63, 440],
    prayers: [
      'Come, Emmanuel. Keep a small light burning in me while I wait.',
      'God of the long night, stay with those who have no news yet.',
      'Jesus, give me courage for the next small thing, even when I cannot see the road.',
      'Lord, let the kindness I have received become a shelter for someone else.',
      'God of dawn, help me trust what is growing beyond my sight.',
    ],
    questions: [
      'What are you waiting for that you rarely say aloud?',
      'Remember a time when someone waited with you. What did they do?',
      'What small beginning needs your care today?',
      'Who could use a word of encouragement before the day ends?',
      'Where have you noticed light returning?',
    ],
  },
  {
    name: 'Peace',
    night: '#041217',
    haze: '#347376',
    light: '#beffed',
    pitches: [98, 146.83, 196, 293.66, 392],
    prayers: [
      'Prince of Peace, quiet the argument I keep rehearsing.',
      'Christ, guard those who lie awake tonight. Give them a place of rest.',
      'God, soften my first answer. Help me listen a moment longer.',
      'Lord, bring safety to those who have had to leave home.',
      'Jesus, teach me how to begin again after a hard conversation.',
    ],
    questions: [
      'What could you put down for the length of one breath?',
      'Where in your body are you still carrying the day?',
      'Whose voice is hardest for you to hear right now?',
      'What would it mean to make the first move toward peace?',
      'Recall a place where you felt safe. What sounds were there?',
    ],
  },
  {
    name: 'Joy',
    night: '#1b091b',
    haze: '#9c536e',
    light: '#ffe1bd',
    pitches: [130.81, 196, 261.63, 329.63, 392],
    prayers: [
      'Lord, open my eyes to the gifts hidden in an ordinary day.',
      'Christ, make room in me for laughter, even beside sorrow.',
      'God of Mary’s song, help me rejoice in another person’s good news.',
      'Jesus, let gratitude take shape in something I do today.',
      'God of the shepherds, meet me in the middle of my work.',
    ],
    questions: [
      'What brought a smile to your face before you thought about it?',
      'Whose good news could you celebrate today?',
      'What familiar sound would you miss if it disappeared?',
      'Which ordinary moment would you like to linger in?',
      'What is one gift you could share without spending anything?',
    ],
  },
  {
    name: 'Love',
    night: '#190d09',
    haze: '#985b36',
    light: '#ffe5a0',
    pitches: [110, 164.81, 220, 293.66, 440],
    prayers: [
      'Jesus, born among strangers, help me make room at my table.',
      'God, hold the person I miss. Let them know they are loved.',
      'Emmanuel, help me notice the person at the edge of the room.',
      'Christ, teach me to receive care as freely as I offer it.',
      'Lord, give my hands one quiet act of kindness to do.',
    ],
    questions: [
      'Who made room for you when it cost them something?',
      'Whose name comes to mind in this silence?',
      'Who might be alone this Advent?',
      'What care have you been reluctant to accept?',
      'Where could you offer your time without asking for anything back?',
    ],
  },
] as const

export const columns = 40,
  rows = 25,
  count = columns * rows
export const wrap = (n: number, size: number) => ((n % size) + size) % size
// Number each ten-column region consecutively; on the ground, edges join both ways.
export function coordinates(id: number) {
  return { x: Math.floor(id / 250) * 10 + (id % 10), z: Math.floor((id % 250) / 10) }
}
export function address(x: number, z: number) {
  x = wrap(x, columns)
  return Math.floor(x / 10) * 250 + 10 * wrap(z, rows) + (x % 10)
}
export function sanctuary(id: number) {
  const region = Math.floor(id / 250)
  const season = seasons[region]
  let seed = (id + 1) * 457
  const roll = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return {
    id,
    region,
    season,
    ...coordinates(id),
    prayer: season.prayers[(id + Math.floor(id / 10)) % 5],
    question: season.questions[(3 * id + Math.floor(id / 5)) % 5],
    pillars: 6 + 2 * Math.floor(roll() * 6),
    radius: 3 + roll() * 3,
    height: 3.2 + roll() * 6,
    incline: roll() * 0.68,
    spin: roll() * Math.PI * 2,
    detune: roll() * 8 - 4,
    breath: 7 + roll() * 6,
  }
}
export type Sanctuary = ReturnType<typeof sanctuary>
