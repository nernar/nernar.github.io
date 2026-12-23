/**
 * @since 3.2.0b129
 */
declare interface GameObjectManager {
    getDimensionId(): number;
    isServerSide(): boolean;
    isDefaultScene(): boolean;
    create(object: any): GameObjectHandle;
    runStateUpdates(maxIterations?: number): boolean;
    runDefaultTick(maxTimeUs: number): void;
    setScopeLoaded(loaded: boolean): void;
    isScopeLoaded(): boolean;
    clearAllObjects(runLifeCycleCallbacks: boolean, isDestroy: boolean): void;
    markChunkForUpdate(x: number, z: number): void;
    // TODO: Should be exported probably...
    /* static*/ getForDimension(dimensionId: number): GameObjectManager;
    /* static*/ getGlobalForServer(): GameObjectManager;
    /* static*/ getClientSide(): GameObjectManager;
}

/**
 * @since 3.2.0b129
 */
declare interface GameObjectHandle {
    getScene(): GameObjectManager;
    getHandleValue(): number;
    placeAsGlobal(): GameObjectHandle;
    placeAtBlockPos(x: number, y: number, z: number): GameObjectHandle;
    transferToScene(toScene: GameObjectManager): GameObjectHandle;
    destroyNow(): boolean;
    updateLoadedStateNow(): boolean;
    destroyDeferred(): void;
    isExpired(): boolean;
    isAlive(): boolean;
    isLoaded(): boolean;
    isObjectCreated(): boolean;
    getBlockPos(): GenericPos3;
    getObject(): any;
}
