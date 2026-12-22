declare class ItemContainerSlot {
    public id: number;
    public count: number;
    public data: number;
    public extra: Nullable<ItemExtraData>;
    public getName(): string;
    public getContainer(): ItemContainer;
    public asScriptable(): ScriptableObject;
    public isEmpty(): boolean;
    public markDirty(): void;
    public clear(): void;
    public validate(): void;
    public dropAt(blockSource: BlockSource, x: number, y: number, z: number): void;
    public setSlot(id: number, count: number, data: number, extra?: Nullable<ItemExtraData>): void;
    public resetSavingEnabled(): void;
    public setSavingEnabled(savingEnabled: boolean): void;
    public isSavingEnabled(): boolean;
    public getId(): number;
    public getCount(): number;
    public getData(): number;
    public getExtra(): Nullable<ItemExtraData>;
    public set(id: number, count: number, data: number, extra: Nullable<ItemExtraData>): void;
}
