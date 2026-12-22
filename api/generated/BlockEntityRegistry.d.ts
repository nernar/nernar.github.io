declare namespace BlockEntityRegistry {
    function registerType(blockId: number, typeName: string, serializationTypeId: string, netEntityType: NetworkEntityType, factory: (...args: any[]) => any): boolean;
    function addExistingScriptBlockEntityToServerScene(typeName: string, scriptObj: ScriptableObject, dimensionId: number, x: number, y: number, z: number): void;
    function destroyBlockEntityFromScriptCallback(region: Nullable<BlockSource>, handle: GameObjectHandle, fromDestroyBlock: boolean, isDropAllowed: boolean): boolean;
}
