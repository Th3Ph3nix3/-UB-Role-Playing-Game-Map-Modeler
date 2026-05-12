// All the types necessary for the proper functioning of several lobbies //

//the type representing the player
export type Player = {
    id: string,
    name: string,
    Game_list?: GameData[]
};

//the type representing the game
export type GameData = {
    id: string,
    id_mj: string,
    carte: string,
    name: string,
    password: string,
    last_connection: string,
}