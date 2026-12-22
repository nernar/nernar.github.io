declare class BlockSource {
    public isServerSide(): boolean;
    public canSeeSky(x: number, y: number, z: number): boolean;
    public getBiome(x: number, z: number): number;
    public getBiomeTemperatureAt(x: number, y: number, z: number): number;
    public getBiomeDownfallAt(x: number, y: number, z: number): number;
    public getLightLevel(x: number, y: number, z: number): number;
    public getBlockId(x: number, y: number, z: number): number;
    public getBlockID(x: number, y: number, z: number): number;
    public getBlockData(x: number, y: number, z: number): number;
    public getGrassColor(x: number, y: number, z: number): number;
    public getDimension(): number;
    public getRainLevel(): number;
    public setRainLevel(rainlevel: number): void;
    public getLightningLevel(): number;
    public setLightningLevel(rainlevel: number): void;
    public containsMaterial(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, material: number): boolean;
    public getRedstoneSignal(x: number, y: number, z: number): number;
    /**
     * @param delay default `4`
     * @param facing default `-1`
     */
    public setRedstoneSignal(x: number, y: number, z: number, level: number, delay?: number, facing?: number): void;
    public randomTick(x: number, y: number, z: number): void;
    public setBiome(x: number, z: number, id: number): void;
    public isChunkLoaded(chunkX: number, chunkZ: number): boolean;
    public isChunkLoadedAt(x: number, y: number, z: number): boolean;
    public getChunkState(chunkX: number, chunkZ: number): number;
    public getChunkStateAt(x: number, y: number, z: number): number;
    public destroyBlock(x: number, y: number, z: number, drop: boolean, updateType: number, destroyParticles: boolean): void;
    public explode(x: number, y: number, z: number, power: number, fire: boolean): void;
    public spawnDroppedItem(x: number, y: number, z: number, id: number, count: number, data: number, extra: number): number;
    public spawnEntity(x: number, y: number, z: number, type: number): number;
    public spawnNamespacedEntity(x: number, y: number, z: number, namespaceId: string, id: string, extra: string): number;
    public spawnExpOrbs(x: number, y: number, z: number, amount: number): void;
    public getBlockIdDataAndState(x: number, y: number, z: number): number;
    public getExtraBlockIdDataAndState(x: number, y: number, z: number): number;
    public setBlock(x: number, y: number, z: number, id: number, data: number, allowUpdate: boolean, updateType: number): void;
    public setBlockByRuntimeId(x: number, y: number, z: number, runtimeId: number, allowUpdate: boolean, updateType: number): void;
    public setExtraBlock(x: number, y: number, z: number, id: number, data: number, allowUpdate: boolean, updateType: number): void;
    public setExtraBlockByRuntimeId(x: number, y: number, z: number, runtimeId: number, allowUpdate: boolean, updateType: number): void;
    public nativeGetBlockEntity(x: number, y: number, z: number): number;
    public addToTickingQueue(x: number, y: number, z: number, runtimeId: number, delay: number, unknown_int: number): void;
    /**
     * @param volume default `1.0`
     * @param pitch default `1.0`
     */
    public playSound(x: number, y: number, z: number, sound: string, volume?: number, pitch?: number): void;
    public stopSound(sound: string): void;
    public static getDefaultForDimension(dimension: number): BlockSource;
    public static getDefaultForActor(actor: number): BlockSource;
    public static getCurrentWorldGenRegion(): BlockSource;
    public static getCurrentClientRegion(): BlockSource;
    public static getFromCallbackPointer(ptr: number): BlockSource;
    public static getFromServerCallbackPointer(ptr: number): BlockSource;
    public static resetDefaultBlockSources(): void;
    public getScene(): GameObjectManager;
    public setBlockUpdateAllowed(allowed: boolean): void;
    public getBlockUpdateAllowed(): boolean;
    public setBlockUpdateType(type: number): void;
    public getBlockUpdateType(): number;
    public setDestroyParticlesEnabled(enabled: boolean): void;
    public getDestroyParticlesEnabled(): boolean;
    public getBlock(x: number, y: number, z: number): BlockState;
    public getExtraBlock(x: number, y: number, z: number): BlockState;
    public setBlock(x: number, y: number, z: number, id: number, data?: number): void;
    public setBlock(x: number, y: number, z: number, state: BlockState): void;
    public setExtraBlock(x: number, y: number, z: number, id: number, data?: number): void;
    public setExtraBlock(x: number, y: number, z: number, state: BlockState): void;
    public isChunkLoadedAt(x: number, z: number): boolean;
    public getChunkStateAt(x: number, z: number): number;
    public getGrassColor(x: number, z: number): number;
    public addToTickingQueue(x: number, y: number, z: number, block: BlockState, delay: number, unknown?: number): void;
    public addToTickingQueue(x: number, y: number, z: number, delay: number, unknown?: number): void;
    public destroyBlock(x: number, y: number, z: number, drop?: boolean): void;
    public breakBlock(x: number, y: number, z: number, isDropAllowed: boolean, actor: number, item?: ItemInstance | Scriptable): void;
    public breakBlock(x: number, y: number, z: number, isDropAllowed: boolean, item?: ItemInstance | Scriptable): void;
    public breakBlockForResult(x: number, y: number, z: number, actor: number, item?: ItemInstance): BlockBreakResult;
    public breakBlockForResult(x: number, y: number, z: number, item?: ItemInstance): BlockBreakResult;
    public breakBlockForJsResult(x: number, y: number, z: number, actor: number, item?: ScriptableObject): ScriptableObject;
    public breakBlockForJsResult(x: number, y: number, z: number, item?: ScriptableObject): ScriptableObject;
    public clip(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, mode: number, output: number[]): number;
    public fetchEntitiesInAABB(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, backCompEntityType?: number, flag?: boolean): number[];
    public fetchEntitiesOfTypeInAABB(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, namespace: string, type: string): number[];
    public fetchEntitiesOfTypeInAABB(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, fullType: string): number[];
    public listEntitiesInAABB(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, backCompEntityType?: number, flag?: boolean): any[];
    public listEntitiesOfTypeInAABB(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, namespace: string, type: string): any[];
    public listEntitiesOfTypeInAABB(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, fullType: string): any[];
    public spawnEntity(x: number, y: number, z: number, str1: string, str2: string, str3: Nullable<string>): number;
    public spawnEntity(x: number, y: number, z: number, type: string): number;
    public spawnDroppedItem(x: number, y: number, z: number, id: number, count?: number, data?: number, extra?: ItemExtraData): number;
    public playSound(x: number, y: number, z: number, sound: string, volume: number, pitch: number, players: any[]): void;
    public playSoundAtEntity(entity: number, sound: string, volume?: number, pitch?: number, players?: any[]): void;
    public stopSound(sound: string, players: any[]): void;
    public getBlockEntity(x: number, y: number, z: number): NativeTileEntity;
    public getBlockEntityAny(x: number, y: number, z: number): any;
    public getBlockEntityNotNative(x: number, y: number, z: number): any;
    public getOrAddBlockEntity(x: number, y: number, z: number): any;
    public getPointer(): number;
}
