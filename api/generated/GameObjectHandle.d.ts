declare class GameObjectHandle {
    public getScene(): GameObjectManager;
    public getHandleValue(): number;
    public placeAsGlobal(): GameObjectHandle;
    public placeAtBlockPos(x: number, y: number, z: number): GameObjectHandle;
    public transferToScene(toScene: GameObjectManager): GameObjectHandle;
    public destroyNow(): boolean;
    public updateLoadedStateNow(): boolean;
    public destroyDeferred(): void;
    public isExpired(): boolean;
    public isAlive(): boolean;
    public isLoaded(): boolean;
    public isObjectCreated(): boolean;
    public getBlockPos(): GenericPos3;
    public getObject(): any;
}
