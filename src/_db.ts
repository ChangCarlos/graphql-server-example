let games = [
  { id: "1", title: "The Witcher 3: Wild Hunt", platform: ["PC", "PS4", "Xbox One", "Switch"] },
  { id: "2", title: "Red Dead Redemption 2", platform: ["PC", "PS4", "Xbox One"] },
  { id: "3", title: "The Legend of Zelda: Breath of the Wild", platform: ["Switch", "Wii U"] },
  { id: "4", title: "God of War (2018)", platform: ["PS4", "PC"] },
  { id: "5", title: "Elden Ring", platform: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X"] },
  { id: "6", title: "Grand Theft Auto V", platform: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X"] },
  { id: "7", title: "Minecraft", platform: ["PC", "PS4", "PS5", "Xbox One", "Switch", "Mobile"] },
  { id: "8", title: "Fortnite", platform: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X", "Switch", "Mobile"] },
  { id: "9", title: "Cyberpunk 2077", platform: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X"] },
  { id: "10", title: "FIFA 23", platform: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X", "Switch"] }
];

let authors = [
  { id: "1", name: "Carlos Silva", verified: true },
  { id: "2", name: "Ana Costa", verified: false },
  { id: "3", name: "Bruno Lima", verified: true },
  { id: "4", name: "Mariana Souza", verified: false },
  { id: "5", name: "Lucas Pereira", verified: true },
  { id: "6", name: "Fernanda Alves", verified: false },
  { id: "7", name: "Rafael Martins", verified: true },
  { id: "8", name: "Juliana Rocha", verified: false }
];

let reviews = [
  { id: "1", rating: 5, content: "Masterpiece RPG experience!", author_id: "1", game_id: "1" },
  { id: "2", rating: 5, content: "Incredible open world and story.", author_id: "3", game_id: "2" },
  { id: "3", rating: 5, content: "One of the best games ever made.", author_id: "5", game_id: "3" },
  { id: "4", rating: 4, content: "Amazing combat and emotional story.", author_id: "7", game_id: "4" },
  { id: "5", rating: 5, content: "Challenging but extremely rewarding.", author_id: "1", game_id: "5" },
  { id: "6", rating: 4, content: "Still fun after all these years.", author_id: "2", game_id: "6" },
  { id: "7", rating: 5, content: "Unlimited creativity.", author_id: "6", game_id: "7" },
  { id: "8", rating: 3, content: "Fun with friends but repetitive.", author_id: "4", game_id: "8" },
  { id: "9", rating: 4, content: "Great comeback after launch issues.", author_id: "8", game_id: "9" },
  { id: "10", rating: 3, content: "Solid football game but small improvements.", author_id: "3", game_id: "10" },
  { id: "11", rating: 4, content: "Beautiful soundtrack and atmosphere.", author_id: "5", game_id: "1" },
  { id: "12", rating: 2, content: "Too difficult for casual players.", author_id: "2", game_id: "5" },
  { id: "13", rating: 5, content: "Timeless classic.", author_id: "7", game_id: "6" }
];

export default { games, authors, reviews }