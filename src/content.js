// Every word and picture on the page lives here.

export const signature = 'Yours, always'

export const song = {
  file: 'song.mp3', // if public/song.mp3 exists it is used; otherwise the artist's official upload plays
  youtube: 'O3ebzGSVfEI',
  volume: 25, // 0 to 100
  title: 'want u, slowed + reverb',
  artist: 'noevdv',
  link: 'https://open.spotify.com/track/15l1AqZ01eoDfUZhk4QKZ4',
}

export const letter = [
  'A card was supposed to be in your hands today. I couldn’t get one to you, so I made you somewhere to go instead.',
  'Put down whatever you’re doing. I want one slow minute of your Christmas, and then you can have the rest of it back.',
  'I love your face when it’s serious. Chin up, looking at the camera like it owes you money. I love it even more a second later, when you lose the fight and laugh with your eyes shut.',
  'You make a car seat, a gym ceiling and a bathroom mirror look like places worth being. I don’t know how you do that. I just know I’d rather be in any of them with you than anywhere else without you.',
  'So this is my Christmas card. You’re all over it, because every good thing I wanted to say started with you.',
]

// Black and white until the last frame, where the colour arrives.
export const frames = [
  { src: 'g02', line: 'You, trying not to laugh.' },
  { src: 'g08', line: 'You, trying not to laugh.' },
  { src: 'g11', line: 'Almost.' },
  { src: 'g04', line: 'Almost.' },
  { src: 'g13', line: 'There.' },
  { src: 'g03', line: 'There.' },
  { src: '03', line: 'And everything has colour again.' },
]

// Rows of the tree, top to bottom.
export const tree = [
  [['26', 'Look at you looking at me.'], ['10', 'A kiss, and the whole sky in your glasses.']],
  [['12', 'Pink on you should be a public holiday.'], ['22', 'The sun showed up just to be in this one.'], ['05', 'My favourite laugh. No contest.']],
  [['06', 'No smile, no effort, still unfair.'], ['24', 'The side eye. I probably deserved it.'], ['01', 'Whatever’s playing in there, play it for me too.'], ['20', 'Yellow never looked this good on anybody else.']],
  [['18', 'I’m keeping this kiss. You can’t have it back.'], ['28', 'Hand on your cheek, my heart on the floor.'], ['07', 'Those curls. That’s the whole note.'], ['19', 'You knew exactly what you were doing here.'], ['27', 'Sunlight and burgundy. Christmas came early.']],
  [['15', 'Red top, braids all the way down.'], ['09', 'Even your blurry ones are my favourites.'], ['23', 'Yes, there are two of these. I’m keeping both.'], ['14', 'Whatever I did, I’m sorry. Also, I love this face.'], ['25', 'You, on a day you weren’t even trying.'], ['17', 'All black. Of course.']],
]
