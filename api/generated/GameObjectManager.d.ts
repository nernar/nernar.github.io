declare class GameObjectManager {
    public getDimensionId(): number;
    public isServerSide(): boolean;
    public isDefaultScene(): boolean;
    public create(object: any): GameObjectHandle;
    public runStateUpdates(maxIterations?: number): boolean;
    public runDefaultTick(maxTimeUs: number): void;
    public setScopeLoaded(loaded: boolean): void;
    public isScopeLoaded(): boolean;
    public clearAllObjects(runLifeCycleCallbacks: boolean, isDestroy: boolean): void;
    public markChunkForUpdate(x: number, z: number): void;
    public static getForDimension(dimensionId: number): GameObjectManager;
    public static getGlobalForServer(): GameObjectManager;
    public static getClientSide(): GameObjectManager;
}
