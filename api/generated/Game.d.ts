declare namespace Game {
    function addWorldToCache(path: string): void;
    function updateWorlds(): void;
    function getWorldsCount(): number;
    function getUsername(): string;
    function enterWorld(worldPath: string): boolean;
    function connectToServer(address: string, port: number, name?: Nullable<string>): boolean;
    function leaveWorld(): boolean;
    function closeDialogs(): void;
}
