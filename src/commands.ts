export const commands = [
  {
    name: 'latest-match',
    description: 'Get the latest VALORANT match result for a player',
    options: [
      {
        name: 'name',
        description: 'Riot ID Name',
        type: 3, // STRING
        required: true,
      },
      {
        name: 'tag',
        description: 'Riot ID Tag',
        type: 3, // STRING
        required: true,
      },
    ],
  },
];
